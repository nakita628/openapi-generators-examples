import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ShareSchema,
  PolicySchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const sharesUpdateHandler = new Hono().post(
  '/shares.update',
  describeRoute({
    tags: ['Shares'],
    summary: 'Update a share',
    description:
      "Allows changing an existing share's published status, which removes authentication and makes it available to anyone with the link.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'sharesUpdate',
  }),
  validator(
    'json',
    type({
      id: 'string.uuid',
      published: 'boolean',
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        ),
      'iconUrl?': type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      )
        .or('null')
        .describe(
          'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        ),
      'expiresAt?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
