import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const swissHandler = new Hono().get(
  '/swiss/:id.trf',
  describeRoute({
    operationId: 'swissTrf',
    summary: 'Export TRF of a Swiss tournament',
    description:
      'Download a tournament in the Tournament Report File format, the FIDE standard.\nDocumentation: <https://www.fide.com/FIDE/handbook/C04Annex2_TRF16.pdf>\nExample: <https://lichess.org/swiss/j8rtJ5GL.trf>\n',
    tags: ['Tournaments (Swiss)'],
    security: [],
    responses: {
      '200': {
        description: 'The TRF representation of a Swiss tournament.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'text/plain': {
            schema: resolver(toStandardSchemaV1(Type.String())),
            examples: { default: { $ref: '#/components/examples/swiss-exportTrfOfSwiss.txt' } },
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
