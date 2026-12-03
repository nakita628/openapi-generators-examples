import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateInboxOptionsSchema,
  UpdateInboxOptionsSchema,
  UpdateInboxAgentOptionsSchema,
  CreateInboxLabelOptionsSchema,
  UpdateInboxLabelOptionsSchema,
  UpdateInboxThreadOptionsSchema,
  AddInboxThreadLabelsOptionsSchema,
  SetInboxThreadLabelsOptionsSchema,
  ReplyInboxThreadEmailOptionsSchema,
  ForwardInboxThreadEmailOptionsSchema,
  CreateInboxDraftOptionsSchema,
  UpdateInboxDraftOptionsSchema,
  SendInboxDraftOptionsSchema,
} from '../components'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    tbValidator(
      'query',
      Type.Object({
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/inboxes', tbValidator('json', CreateInboxOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/inboxes/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('json', UpdateInboxOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/agent',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/agent',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('json', UpdateInboxAgentOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/labels',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/labels',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator('json', CreateInboxLabelOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/labels/:label_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), label_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/labels/:label_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), label_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', UpdateInboxLabelOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        folders: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('inbox'),
              Type.Literal('archive'),
              Type.Literal('spam'),
              Type.Literal('sent'),
              Type.Literal('trash'),
            ]),
          ),
        ),
        labels: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { maxItems: 50 })),
        read: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/search',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ maxLength: 256 })),
        from: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
        to: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
        cc: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
        bcc: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
        has_attachment: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        folders: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('inbox'),
              Type.Literal('archive'),
              Type.Literal('spam'),
              Type.Literal('sent'),
              Type.Literal('trash'),
            ]),
          ),
        ),
        labels: Type.Optional(Type.Array(Type.String({ format: 'uuid' }), { maxItems: 50 })),
        read: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), thread_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), thread_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/threads/:thread_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), thread_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', UpdateInboxThreadOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), thread_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', SetInboxThreadLabelsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), thread_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', AddInboxThreadLabelsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id/labels/:label_id',
    tbValidator(
      'param',
      Type.Object({
        inbox_id: Type.String(),
        thread_id: Type.String({ format: 'uuid' }),
        label_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), thread_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id',
    tbValidator(
      'param',
      Type.Object({
        inbox_id: Type.String(),
        thread_id: Type.String({ format: 'uuid' }),
        email_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/reply',
    tbValidator(
      'param',
      Type.Object({
        inbox_id: Type.String(),
        thread_id: Type.String({ format: 'uuid' }),
        email_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
      }),
    ),
    tbValidator('json', ReplyInboxThreadEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/forward',
    tbValidator(
      'param',
      Type.Object({
        inbox_id: Type.String(),
        thread_id: Type.String({ format: 'uuid' }),
        email_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
      }),
    ),
    tbValidator('json', ForwardInboxThreadEmailOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts',
    tbValidator('param', Type.Object({ inbox_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
      }),
    ),
    tbValidator('json', CreateInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts/:draft_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), draft_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/drafts/:draft_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), draft_id: Type.String({ format: 'uuid' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/drafts/:draft_id',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), draft_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator('json', UpdateInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts/:draft_id/send',
    tbValidator(
      'param',
      Type.Object({ inbox_id: Type.String(), draft_id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
      }),
    ),
    tbValidator('json', SendInboxDraftOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
