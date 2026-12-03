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

export const authorizeHandler = new Hono().get(
  '/authorize',
  describeRoute({
    operationId: 'get_authorize',
    summary: 'Authorize user',
    description:
      "Authorize a user by sending them through the [Box](https://box.com)\nwebsite and request their permission to act on their behalf.\n\nThis is the first step when authenticating a user using\nOAuth 2.0. To request a user's authorization to use the Box APIs\non their behalf you will need to send a user to the URL with this\nformat.",
    responses: {
      '200': {
        description: 'Does not return any data, but rather should be used in the browser.',
        content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
      default: {
        description: 'Does not return any data, but rather should be used in the browser.',
        content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
    },
    security: [],
    servers: [
      {
        url: 'https://account.box.com/api/oauth2',
        description: 'Server for client-side authentication.',
      },
    ],
    tags: ['Authorization'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        response_type: Type.Literal('code'),
        client_id: Type.String(),
        redirect_uri: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        scope: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
