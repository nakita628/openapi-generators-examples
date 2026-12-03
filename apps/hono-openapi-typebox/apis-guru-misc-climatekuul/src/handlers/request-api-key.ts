import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  describeRoute({
    deprecated: false,
    operationId: 'requestApiKey',
    responses: { '200': { description: '', headers: {} } },
    servers: [{ url: 'http://api.climatekuul.com:8000/footprint', variables: {} }],
    summary: 'requestApiKey',
    tags: ['Request Api Key'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        apiKey_l1: Type.String({ description: 'Api Key for client', examples: ['qNahlSrEaduQ'] }),
        apiKey_l2: Type.String({
          description: 'Integration Partner Api Key',
          examples: ['eCqMeAfaDBWG'],
        }),
        email: Type.String({ description: 'User email', examples: ['abcd@gmail.com'] }),
        password: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        userFirstName: Type.String({ description: 'User first name', examples: ['usman'] }),
        userLastName: Type.String({ description: 'User last name', examples: ['ch'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
