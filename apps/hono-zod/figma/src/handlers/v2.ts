import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WebhookV2EventSchema, WebhookV2StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/teams/:team_id/folders',
    sValidator('param', z.object({ team_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/folders',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/files',
    sValidator('param', z.object({ folder_id: z.string() })),
    sValidator('query', z.object({ branch_data: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/meta',
    sValidator('param', z.object({ folder_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      z.object({
        context: z.string().exactOptional(),
        context_id: z.string().exactOptional(),
        plan_api_id: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      z.object({
        event_type: WebhookV2EventSchema,
        team_id: z
          .string()
          .meta({
            description:
              "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
            deprecated: true,
          })
          .exactOptional(),
        context: z
          .string()
          .meta({
            description: 'Context to create the webhook for. Must be "team", "project", or "file".',
          }),
        context_id: z
          .string()
          .meta({ description: 'The id of the context you want to receive updates about.' }),
        endpoint: z
          .string()
          .meta({
            description:
              'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
          }),
        passcode: z
          .string()
          .meta({
            description:
              'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
          }),
        status: WebhookV2StatusSchema.meta({
          description: 'State of the webhook, including any error state it may be in',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'User provided description or name for the webhook. Max length 150 characters.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string() })),
    sValidator(
      'json',
      z
        .looseObject({
          event_type: WebhookV2EventSchema,
          endpoint: z
            .string()
            .meta({
              description:
                'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
            }),
          passcode: z
            .string()
            .meta({
              description:
                'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
            }),
          status: WebhookV2StatusSchema.meta({
            description: 'State of the webhook, including any error state it may be in',
          }).exactOptional(),
          description: z
            .string()
            .meta({
              description:
                'User provided description or name for the webhook. Max length 150 characters.',
            })
            .exactOptional(),
        })
        .refine((val) => ['team_id'].every((key) => Object.hasOwn(val, key))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:team_id/webhooks',
    sValidator('param', z.object({ team_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id/requests',
    sValidator('param', z.object({ webhook_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
