import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WebhookV2EventSchema, WebhookV2StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/teams/:team_id/folders',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/folders',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/files',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        branch_data: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/folders/:folder_id/meta',
    tbValidator('param', Type.Object({ folder_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    tbValidator(
      'query',
      Type.Object({
        context: Type.Optional(Type.String()),
        context_id: Type.Optional(Type.String()),
        plan_api_id: Type.Optional(Type.String()),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    tbValidator(
      'json',
      Type.Object({
        event_type: WebhookV2EventSchema,
        team_id: Type.Optional(
          Type.String({
            description:
              "Team id to receive updates about. This is deprecated, use 'context' and 'context_id' instead.",
            deprecated: true,
          }),
        ),
        context: Type.String({
          description: 'Context to create the webhook for. Must be "team", "project", or "file".',
        }),
        context_id: Type.String({
          description: 'The id of the context you want to receive updates about.',
        }),
        endpoint: Type.String({
          description:
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        }),
        passcode: Type.String({
          description:
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        }),
        status: Type.Optional(WebhookV2StatusSchema),
        description: Type.Optional(
          Type.String({
            description:
              'User provided description or name for the webhook. Max length 150 characters.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        event_type: WebhookV2EventSchema,
        endpoint: Type.String({
          description:
            'The HTTP endpoint that will receive a POST request when the event triggers. Max length 2048 characters.',
        }),
        passcode: Type.String({
          description:
            'String that will be passed back to your webhook endpoint to verify that it is being called by Figma. Max length 100 characters.',
        }),
        status: Type.Optional(WebhookV2StatusSchema),
        description: Type.Optional(
          Type.String({
            description:
              'User provided description or name for the webhook. Max length 150 characters.',
          }),
        ),
        team_id: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/teams/:team_id/webhooks',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhook_id/requests',
    tbValidator('param', Type.Object({ webhook_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
