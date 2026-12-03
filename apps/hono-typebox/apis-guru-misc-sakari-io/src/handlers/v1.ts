import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CampaignRequestSchema,
  ContactRequestSchema,
  SendMessagesRequestSchema,
  TemplateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/campaigns',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    tbValidator('param', Type.Object({ accountId: Type.String(), campaignId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    tbValidator('param', Type.Object({ accountId: Type.String(), campaignId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    tbValidator('param', Type.Object({ accountId: Type.String(), campaignId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        firstName: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String()),
        mobile: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        tags: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/contacts',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        mergeStrategy: Type.Optional(
          Type.Union([Type.Literal('append'), Type.Literal('core'), Type.Literal('remove')]),
        ),
      }),
    ),
    tbValidator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    tbValidator('param', Type.Object({ accountId: Type.String(), contactId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    tbValidator('param', Type.Object({ accountId: Type.String(), contactId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    tbValidator('param', Type.Object({ accountId: Type.String(), contactId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations/:conversationId',
    tbValidator('param', Type.Object({ accountId: Type.String(), conversationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    tbValidator('param', Type.Object({ accountId: Type.String(), conversationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        contactId: Type.Optional(Type.String()),
        conversationId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/messages',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', SendMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    tbValidator('param', Type.Object({ accountId: Type.String(), messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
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
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', TemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/webhooks',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/webhooks',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        eventTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contact-created'),
              Type.Literal('contact-updated'),
              Type.Literal('contact-removed'),
              Type.Literal('message-received'),
              Type.Literal('message-sent'),
              Type.Literal('message-status'),
              Type.Literal('conversation-started'),
              Type.Literal('contact-opt-out'),
              Type.Literal('contact-opt-in'),
              Type.Literal('list-opt-out'),
              Type.Literal('list-opt-in'),
            ]),
          ),
        ),
        url: Type.Optional(
          Type.String({ format: 'uri', examples: ['https://myserver.com/send/callback/here'] }),
        ),
        callbackUrl: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/webhooks/:url',
    tbValidator('param', Type.Object({ accountId: Type.String(), url: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tools/sharefile',
    tbValidator('form', Type.Object({ media: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
