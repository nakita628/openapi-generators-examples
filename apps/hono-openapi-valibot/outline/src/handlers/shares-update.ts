import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      published: v.boolean(),
      title: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          v.description(
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
          ),
        ),
      ),
      iconUrl: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(4096))),
          v.description(
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
          ),
        ),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
