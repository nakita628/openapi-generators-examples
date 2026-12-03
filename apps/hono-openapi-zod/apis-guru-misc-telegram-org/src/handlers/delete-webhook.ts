import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const deleteWebhookHandler = new Hono().post(
  '/deleteWebhook',
  describeRoute({
    description:
      'Use this method to remove webhook integration if you decide to switch back to [getUpdates](https://core.telegram.org/bots/api/#getupdates). Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#deletewebhook' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    z.object({
      drop_pending_updates: z
        .boolean()
        .meta({ description: 'Pass *True* to drop all pending updates' })
        .exactOptional(),
    }),
  ),
  validator(
    'form',
    z.object({
      drop_pending_updates: z
        .stringbool()
        .meta({ description: 'Pass *True* to drop all pending updates' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
