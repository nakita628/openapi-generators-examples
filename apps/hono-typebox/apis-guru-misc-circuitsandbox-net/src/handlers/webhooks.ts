import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const webhooksHandler = new Hono()
  .get('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks',
    tbValidator(
      'form',
      Type.Object({
        filter: Type.Array(
          Type.Union([
            Type.Literal('CONVERSATION.CREATE'),
            Type.Literal('CONVERSATION.UPDATE'),
            Type.Literal('CONVERSATION.ADD_ITEM'),
            Type.Literal('CONVERSATION.UPDATE_ITEM'),
            Type.Literal('USER.INCOMING_CALL'),
            Type.Literal('USER.USER_UPDATED'),
            Type.Literal('USER.USER_SETTING_UPDATED'),
            Type.Literal('USER.SUBMIT_FORM_DATA'),
          ]),
          {
            description:
              'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
          },
        ),
        url: Type.String({ maxLength: 2048, description: 'WebHook callback URL' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/webhooks/incoming/create/:conversationId',
    tbValidator('param', Type.Object({ conversationId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 2048 })),
        userId: Type.Optional(Type.String({ maxLength: 2048 })),
        description: Type.Optional(Type.String({ maxLength: 2048 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/incoming/user/:userId',
    tbValidator('param', Type.Object({ userId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'query',
      Type.Object({
        pagesize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '25',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        searchpointer: Type.Optional(Type.String({ maxLength: 2048 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/incoming/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        fileURL: Type.Optional(Type.String({ description: 'missing documentation' })),
        filename: Type.Optional(Type.String({ description: 'missing documentation' })),
        markdown: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        subject: Type.Optional(Type.String({ description: 'missing documentation' })),
        text: Type.Optional(
          Type.String({
            description:
              'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/incoming/:webhookId',
    tbValidator('param', Type.Object({ webhookId: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/presence',
    tbValidator(
      'form',
      Type.Object({
        url: Type.String({ maxLength: 2048, description: 'WebHook callback URL' }),
        userIds: Type.Array(Type.String({ maxLength: 6500 }), {
          description: 'The IDs of the users to subscribe for their presence',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/presence/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        url: Type.Optional(Type.String({ maxLength: 2048, description: 'WebHook callback URL' })),
        userIds: Type.Optional(
          Type.Array(Type.String({ maxLength: 6500 }), {
            description: 'The IDs of the users to subscribe for their presence',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    tbValidator(
      'form',
      Type.Object({
        filter: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('CONVERSATION.CREATE'),
              Type.Literal('CONVERSATION.UPDATE'),
              Type.Literal('CONVERSATION.ADD_ITEM'),
              Type.Literal('CONVERSATION.UPDATE_ITEM'),
              Type.Literal('USER.INCOMING_CALL'),
              Type.Literal('USER.USER_UPDATED'),
              Type.Literal('USER.USER_SETTING_UPDATED'),
              Type.Literal('USER.SUBMIT_FORM_DATA'),
            ]),
            {
              description:
                'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
            },
          ),
        ),
        url: Type.Optional(Type.String({ maxLength: 2048, description: 'WebHook callback URL' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ maxLength: 2048 }) })),
    (c) => { throw new Error('Not implemented') },
  )
