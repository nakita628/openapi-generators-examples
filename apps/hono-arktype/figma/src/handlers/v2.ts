import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WebhookV2EventSchema, WebhookV2StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/teams/:team_id/folders', sValidator('param', type({ team_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/folders/:folder_id/folders',
    sValidator('param', type({ folder_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/files',
    sValidator('param', type({ folder_id: 'string' })),
    sValidator(
      'query',
      type({
        'branch_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/folders/:folder_id/meta', sValidator('param', type({ folder_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      type({
        'context?': 'string',
        'context_id?': 'string',
        'plan_api_id?': 'string',
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      type({
        event_type: WebhookV2EventSchema,
        'team_id?': type('string').describe(
          "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
        ),
        context: type('string').describe(
          'Context to create the webhook for. Must be "team", "project", or "file".',
        ),
        context_id: type('string').describe(
          'The id of the context you want to receive updates about.',
        ),
        endpoint: type('string').describe(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
        passcode: type('string').describe(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
        'status?': WebhookV2StatusSchema.describe(
          'State of the webhook, including any error state it may be in',
        ),
        'description?': type('string').describe(
          'User provided description or name for the webhook. Max length 150 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks/:webhook_id', sValidator('param', type({ webhook_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: 'string' })),
    sValidator(
      'json',
      type({
        event_type: WebhookV2EventSchema,
        endpoint: type('string').describe(
          'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        ),
        passcode: type('string').describe(
          'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        ),
        'status?': WebhookV2StatusSchema.describe(
          'State of the webhook, including any error state it may be in',
        ),
        'description?': type('string').describe(
          'User provided description or name for the webhook. Max length 150 characters.',
        ),
        team_id: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/teams/:team_id/webhooks', sValidator('param', type({ team_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhooks/:webhook_id/requests',
    sValidator('param', type({ webhook_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
