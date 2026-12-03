import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
              }),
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
    v.partial(
      v.object({
        drop_pending_updates: v.pipe(
          v.boolean(),
          v.description('Pass *True* to drop all pending updates'),
        ),
      }),
    ),
  ),
  validator(
    'form',
    v.partial(
      v.object({
        drop_pending_updates: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass *True* to drop all pending updates'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
