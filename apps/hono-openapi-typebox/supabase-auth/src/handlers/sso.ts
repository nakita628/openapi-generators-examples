import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GoTrueSecuritySchema, ErrorSchemaSchema, BadRequestResponseResponse } from '../components'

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

export const ssoHandler = new Hono().post(
  '/sso',
  describeRoute({
    summary: 'Initiate a Single-Sign On flow.',
    tags: ['sso'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description:
          'Returned only when `skip_http_redirect` is `true` and the SSO provider could be identified from the `provider_id` or `domain`. Client libraries should use the returned URL to redirect or open a browser.\n',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({ url: Type.Optional(Type.String({ format: 'uri' })) }),
              ),
            ),
          },
        },
      },
      '303': {
        description:
          'Returned only when `skip_http_redirect` is `false` or not present and the SSO provider could be identified from the `provider_id` or `domain`. Client libraries should follow the redirect. 303 is used instead of 302 because the request should be executed with a `GET` verb.\n',
        headers: { Location: { schema: { type: 'string', format: 'uri' } } },
      },
      '400': BadRequestResponseResponse,
      '404': {
        description: 'Returned when the SSO provider could not be identified.\n',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchemaSchema)) },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        domain: Type.Optional(
          Type.String({ description: 'Email address domain used to identify the SSO provider.' }),
        ),
        provider_id: Type.Optional(
          Type.String({ format: 'uuid', examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] }),
        ),
        redirect_to: Type.Optional(Type.String({ format: 'uri' })),
        skip_http_redirect: Type.Optional(
          Type.Boolean({
            description:
              'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
          }),
        ),
        code_challenge: Type.Optional(Type.String()),
        code_challenge_method: Type.Optional(
          Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
        ),
        gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
