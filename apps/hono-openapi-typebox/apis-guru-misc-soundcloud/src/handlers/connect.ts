import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FoundHtmlResponse, UnauthorizedResponse } from '../components'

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

export const connectHandler = new Hono().get(
  '/connect',
  describeRoute({
    description:
      '<h3>Security Advice</h3>\n* Using the [implicit OAuth authorization flow](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-2.1.2) (`response_type=token`)  is **not recommended**. It can suffer from access token leakage and access token replay attacks. Use `response_type=code` instead.\n* Use the `state` parameter for [CSRF protection](https://tools.ietf.org/html/draft-ietf-oauth-security-topics-16#section-4.7). Pass a sufficient  random nonce here and verify this nonce again after retrieving the token.\n',
    responses: { '302': FoundHtmlResponse, '401': UnauthorizedResponse },
    security: [{ AuthHeader: [], ClientId: [] }],
    summary:
      'The OAuth2 authorization endpoint. Your app redirects a user to this endpoint, allowing them to delegate access to their account.',
    tags: ['oauth'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        client_id: Type.String(),
        redirect_uri: Type.String(),
        response_type: Type.Union([
          Type.Literal('code'),
          Type.Literal('token'),
          Type.Literal('code_and_token'),
        ]),
        scope: Type.String(),
        state: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
