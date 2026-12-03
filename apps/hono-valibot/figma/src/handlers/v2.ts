import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WebhookV2EventSchema, WebhookV2StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/teams/:team_id/folders',
    sValidator('param', v.object({ team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/folders',
    sValidator('param', v.object({ folder_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/files',
    sValidator('param', v.object({ folder_id: v.string() })),
    sValidator(
      'query',
      v.object({
        branch_data: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/meta',
    sValidator('param', v.object({ folder_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          context: v.string(),
          context_id: v.string(),
          plan_api_id: v.string(),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'json',
      v.object({
        event_type: WebhookV2EventSchema,
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        context: v.pipe(
          v.string(),
          v.description('Context to create the webhook for. Must be "team", "project", or "file".'),
        ),
        context_id: v.pipe(
          v.string(),
          v.description('The id of the context you want to receive updates about.'),
        ),
        endpoint: v.pipe(
          v.string(),
          v.description(
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
          ),
        ),
        passcode: v.pipe(
          v.string(),
          v.description(
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
          ),
        ),
        status: v.optional(
          v.pipe(
            WebhookV2StatusSchema,
            v.description('State of the webhook, including any error state it may be in'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User provided description or name for the webhook. Max length 150 characters.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
          event_type: WebhookV2EventSchema,
          endpoint: v.pipe(
            v.string(),
            v.description(
              'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
            ),
          ),
          passcode: v.pipe(
            v.string(),
            v.description(
              'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
            ),
          ),
          status: v.optional(
            v.pipe(
              WebhookV2StatusSchema,
              v.description('State of the webhook, including any error state it may be in'),
            ),
          ),
          description: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'User provided description or name for the webhook. Max length 150 characters.',
              ),
            ),
          ),
        }),
        v.check((input) => ['team_id'].every((key) => Object.hasOwn(input, key))),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:team_id/webhooks',
    sValidator('param', v.object({ team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id/requests',
    sValidator('param', v.object({ webhook_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
