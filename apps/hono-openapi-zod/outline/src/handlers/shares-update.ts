import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: ShareSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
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
    z.object({
      id: z.uuid(),
      published: z.boolean(),
      title: z
        .string()
        .max(255)
        .nullable()
        .meta({
          description:
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        })
        .exactOptional(),
      iconUrl: z
        .url()
        .max(4096)
        .nullable()
        .meta({
          description:
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
