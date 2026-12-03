import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiKeyResponseSchema } from '../components'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  describeRoute({
    operationId: 'dev-fetch-api-key',
    summary: 'Fetch an API key (development only)',
    tags: ['authentication'],
    description:
      'For easy testing of mobile apps and other clients and against Zulip\ndevelopment servers, we support fetching a Zulip API key for any user\non the development server without authentication (so that they can\nimplement analogues of the one-click login process available for Zulip\ndevelopment servers on the web).\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
    security: [],
    responses: {
      '200': {
        description: 'Success.',
        content: { 'application/json': { schema: resolver(ApiKeyResponseSchema) } },
      },
    },
  }),
  validator(
    'form',
    v.object({
      username: v.pipe(
        v.string(),
        v.description('The email address for the user that owns the API key.\n'),
        v.metadata({ examples: ['iago@zulip.com'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
