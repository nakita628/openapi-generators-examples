import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            schema: resolver(v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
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
        content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
      },
    },
  }),
  validator(
    'json',
    v.partial(
      v.object({
        domain: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
          v.description('Email address domain used to identify the SSO provider.'),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] }),
        ),
        redirect_to: v.pipe(v.string(), v.url()),
        skip_http_redirect: v.pipe(
          v.boolean(),
          v.description(
            'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
          ),
        ),
        code_challenge: v.string(),
        code_challenge_method: v.picklist(['plain', 's256']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
