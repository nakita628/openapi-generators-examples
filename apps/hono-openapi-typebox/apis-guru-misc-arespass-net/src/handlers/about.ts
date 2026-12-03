import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AboutSchema } from '../components'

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

export const aboutHandler = new Hono().get(
  '/about',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AboutSchema)) },
          'application/x-yaml': { schema: resolver(toStandardSchemaV1(AboutSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(AboutSchema)) },
        },
        description:
          '**The metadata about this API&#58; version number, release date and available languages.**\n',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**                \n' },
    },
    summary:
      'Metadata about this API&#58; version number, release date and available languages.\n\nMetadata requests are NOT billed.\n',
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ outputFormat: Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
