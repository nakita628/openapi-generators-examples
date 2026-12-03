import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': { schema: resolver(z.object({ url: z.url().exactOptional() })) },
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
    z.object({
      domain: z
        .hostname()
        .meta({ description: 'Email address domain used to identify the SSO provider.' })
        .exactOptional(),
      provider_id: z
        .uuid()
        .meta({ examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] })
        .exactOptional(),
      redirect_to: z.url().exactOptional(),
      skip_http_redirect: z
        .boolean()
        .meta({
          description:
            'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
        })
        .exactOptional(),
      code_challenge: z.string().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
