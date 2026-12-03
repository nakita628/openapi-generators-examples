import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AssignConversationRequestSchema,
  AttachContactToConversationRequestSchema,
  CloseConversationRequestSchema,
  CreateConversationStreamTokenRequestSchema,
  RateConversationRequestSchema,
  ConvertConversationToTicketRequestSchema,
  CreateConversationRequestSchema,
  CreateConversationAttributeOptionRequestSchema,
  UpdateConversationAttributeOptionRequestSchema,
  CreateConversationAttributeRequestSchema,
  UpdateConversationAttributeRequestSchema,
  DetachContactFromConversationRequestSchema,
  IntercomVersionSchema,
  MergeConversationsRequestSchema,
  OpenConversationRequestSchema,
  RedactConversationRequestSchema,
  ReplyConversationRequestSchema,
  SearchRequestSchema,
  SnoozeConversationRequestSchema,
  UpdateConversationRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/tags',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the tag which is given by Intercom',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .meta({
            description: 'The unique identifier for the admin which is given by Intercom.',
            examples: ['780'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/tags/:tag_id',
    sValidator('param', z.object({ conversation_id: z.string(), tag_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        admin_id: z
          .string()
          .meta({
            description: 'The unique identifier for the admin which is given by Intercom.',
            examples: ['123'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations',
    sValidator(
      'query',
      z.object({
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(150),
          )
          .default(20)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        include_monitors: z.stringbool().default(false).exactOptional(),
        include_scorecards: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        display_as: z.string().exactOptional(),
        include_translations: z.stringbool().exactOptional(),
        include_email_history: z.stringbool().exactOptional(),
        parts_created_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parts_created_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        include_monitors: z.stringbool().default(false).exactOptional(),
        include_scorecards: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ display_as: z.string().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    sValidator(
      'param',
      z.object({
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ retain_metrics: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/search',
    sValidator(
      'query',
      z.object({
        include_monitors: z.stringbool().default(false).exactOptional(),
        include_scorecards: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/reply',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ReplyConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/parts',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.xor([
        CloseConversationRequestSchema,
        SnoozeConversationRequestSchema,
        OpenConversationRequestSchema,
        AssignConversationRequestSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/customers',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', AttachContactToConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/customers/:contact_id',
    sValidator('param', z.object({ conversation_id: z.string(), contact_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', DetachContactFromConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:id/handling_events',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:id/hitl_events',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:id/side_conversations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(50),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/rating',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', RateConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/redact',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', RedactConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:id/merge',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', MergeConversationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/convert',
    sValidator(
      'param',
      z.object({
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ConvertConversationToTicketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/deleted',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(60),
          )
          .default(20)
          .exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/stream/token',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateConversationStreamTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/stream/token',
    sValidator('query', z.object({ external_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/attributes',
    sValidator('query', z.object({ include_archived: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/attributes',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateConversationAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/attributes/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/attributes/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateConversationAttributeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/attributes/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/attributes/:id/options',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateConversationAttributeOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/attributes/:id/options/:option_id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        option_id: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateConversationAttributeOptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/attributes/:id/options/:option_id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        option_id: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
