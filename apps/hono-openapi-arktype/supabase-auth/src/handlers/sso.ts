import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(type({ 'url?': 'string.url' })) } },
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
    type({
      'domain?': type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('Email address domain used to identify the SSO provider.'),
      'provider_id?': 'string.uuid',
      'redirect_to?': 'string.url',
      'skip_http_redirect?': type('boolean').describe(
        'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
      ),
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
