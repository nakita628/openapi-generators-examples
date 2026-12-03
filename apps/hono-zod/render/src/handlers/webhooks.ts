import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator(
      'json',
      z.object({
        ownerId: z
          .string()
          .meta({
            description:
              'The ID of the owner (team or personal user) whose resources should be returned',
          }),
        url: z.string(),
        name: z.string(),
        enabled: z.boolean(),
        eventFilter: z
          .array(
            z.lazy(
              () => Paths1events1EventIdGetResponses200ContentApplication1jsonSchemaPropertiesType,
            ),
          )
          .meta({
            description:
              'The event types that will trigger the webhook. An empty list means all event types will trigger the webhook.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      z.object({
        webhookId: z
          .string()
          .regex(/^whk-[0-9a-z]{20}$/)
          .meta({ examples: ['whk-d04m9b1r0fns73ckp94f'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        url: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
        eventFilter: z
          .lazy(
            () => Paths1webhooksPostRequestBodyContentApplication1jsonSchemaPropertiesEventFilter,
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId/events',
    sValidator(
      'query',
      z.object({
        sentBefore: z.iso.datetime({ offset: true }).exactOptional(),
        sentAfter: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
