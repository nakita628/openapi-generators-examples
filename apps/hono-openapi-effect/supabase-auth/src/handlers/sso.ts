import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GoTrueSecuritySchema, ErrorSchemaSchema, BadRequestResponseResponse } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                }),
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
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        domain: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).annotate({ description: 'Email address domain used to identify the SSO provider.' }),
        ),
        provider_id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'],
          }),
        ),
        redirect_to: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        skip_http_redirect: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
          }),
        ),
        code_challenge: Schema.optionalKey(Schema.String),
        code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
        gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
