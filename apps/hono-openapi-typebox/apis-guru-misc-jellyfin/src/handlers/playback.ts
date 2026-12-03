import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemDetailsSchema } from '../components'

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

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        content: {
          'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
        description: 'Test buffer returned.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)) },
          'application/json; profile="CamelCase"': {
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/json; profile="PascalCase"': {
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
          'application/octet-stream': {
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Size has to be a numer between 0 and 10,000,000.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Tests the network with a request with the size of the bitrate.',
    tags: ['MediaInfo'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '102400' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
