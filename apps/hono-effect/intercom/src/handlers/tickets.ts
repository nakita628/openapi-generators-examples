import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AdminReplyTicketRequestSchema,
  ChangeTicketTypeRequestSchema,
  ContactReplyTicketRequestSchema,
  CreateTicketRequestSchema,
  IntercomVersionSchema,
  SearchRequestSchema,
  UpdateTicketRequestSchema,
} from '../components'

export const ticketsHandler = new Hono()
  .post(
    '/tickets/:ticket_id/reply',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String.annotate({
            description:
              'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
            jsonSchemaExamples: ['123'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([ContactReplyTicketRequestSchema, AdminReplyTicketRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier for the tag which is given by Intercom',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['780'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/tags/:tag_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String, tag_id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['123'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/linked_conversations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
            jsonSchemaExamples: ['204'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id/linked_conversations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String, id: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/enqueue',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tickets/:ticket_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tickets/:ticket_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTicketRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tickets/:ticket_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/:ticket_id/change_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChangeTicketTypeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tickets/search',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
