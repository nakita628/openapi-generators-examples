import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactdbCustomFieldWithIdSchema,
  ContactdbListSchema,
  ContactdbRecipientCountSchema,
  ContactdbRecipientResponseSchema,
  ContactdbRecipientSchema,
  ContactdbSegmentsConditionsSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsWithIdSchema,
  GlobalErrorResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const contactdbRouter = t.router({
  getContactdbCustomFields: t.procedure
    .output(type({ custom_fields: type(ContactdbCustomFieldWithIdSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbCustomFields: t.procedure
    .input(type({ 'name?': 'string', 'type?': 'string' }))
    .output(ContactdbCustomFieldWithIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbCustomFieldsCustomFieldId: t.procedure
    .input(type({ custom_field_id: 'number.integer' }))
    .output(ContactdbCustomFieldWithIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbCustomFieldsCustomFieldId: t.procedure
    .input(type({ custom_field_id: 'number.integer' }))
    .output(GlobalErrorResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbLists: t.procedure
    .output(type({ lists: type(ContactdbListSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbLists: t.procedure
    .input(type({ name: 'string' }))
    .output(ContactdbListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbLists: t.procedure
    .input(type('number.integer[]'))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListId: t.procedure
    .input(type({ list_id: 'number.integer' }))
    .output(ContactdbListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListId: t.procedure
    .input(type({ list_id: 'string', 'delete_contacts?': 'true | false', body: 'unknown | null' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbListsListId: t.procedure
    .input(
      type({
        list_id: 'number.integer',
        name: type('string').describe('The new name for your list. '),
      }),
    )
    .output(
      type({
        'id?': type('number.integer').describe('The ID of the list'),
        'name?': type('string').describe('The new name for the list'),
        'recipient_count?': type('number.integer').describe('The number of recipients on the list'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbListsListIdRecipients: t.procedure
    .input(
      type({
        list_id: 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(type({ 'recipients?': type(ContactdbRecipientSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipients: t.procedure
    .input(type({ list_id: 'number.integer', body: 'number.integer[]' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(type({ list_id: 'number.integer', recipient_id: 'string' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbListsListIdRecipientsRecipientId: t.procedure
    .input(
      type({ list_id: 'number.integer', recipient_id: 'number.integer', body: 'unknown | null' }),
    )
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipients: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(type({ recipients: type(type({})).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipients: t.procedure
    .input(
      type(
        type({
          'age?': 'number.integer',
          email: type('string.email').describe('The email address of the recipient.'),
          'first_name?': type('string').describe('The first name of the recipient.'),
          'last_name?': type('string').describe('The last name of the recipient.'),
        }),
      ).array(),
    )
    .output(ContactdbRecipientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipients: t.procedure
    .input(type('string[]'))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbRecipients: t.procedure
    .input(
      type(
        type({
          email: 'string.email',
          'first_name?': type('string').describe(
            'The first name of the recipient. This is one of the default custom fields.',
          ),
          'last_name?': type('string').describe(
            'The last name of the recipient. This is one of the default custom fields.',
          ),
        }),
      ).array(),
    )
    .output(ContactdbRecipientResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsBillableCount: t.procedure
    .output(ContactdbRecipientCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsCount: t.procedure.output(ContactdbRecipientCountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContactdbRecipientsSearch: t.procedure
    .input(type({ '{field_name}?': 'string' }))
    .output(type({ 'recipients?': type(ContactdbRecipientSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbRecipientsSearch: t.procedure
    .input(
      type({
        conditions: 'unknown[]',
        list_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(
      type({
        'recipient_count?': 'number.integer',
        'recipients?': type(
          type({
            'created_at?': 'number.integer',
            'custom_fields?': type(
              type({
                'id?': 'number.integer',
                'name?': 'string',
                'type?': 'string',
                'value?': 'number.integer | string',
              }),
            ).array(),
            'email?': 'string',
            'first_name?': 'string',
            'id?': 'string',
            'last_clicked?': 'number.integer',
            'last_emailed?': 'number.integer',
            'last_opened?': 'number.integer',
            'updated_at?': 'number.integer',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientId: t.procedure
    .input(type({ recipient_id: 'string' }))
    .output(ContactdbRecipientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbRecipientsRecipientId: t.procedure
    .input(type({ recipient_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbRecipientsRecipientIdLists: t.procedure
    .input(type({ recipient_id: 'string' }))
    .output(type({ 'lists?': type(ContactdbListSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbReservedFields: t.procedure
    .output(
      type({ 'reserved_fields?': type(type({ 'name?': 'string', 'type?': 'string' })).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegments: t.procedure
    .output(type({ segments: type(ContactdbSegmentsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactdbSegments: t.procedure
    .input(ContactdbSegmentsSchema)
    .output(ContactdbSegmentsWithIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentId: t.procedure
    .input(type({ segment_id: 'number.integer' }))
    .output(ContactdbSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactdbSegmentsSegmentId: t.procedure
    .input(type({ segment_id: 'string', 'delete_contacts?': 'boolean', body: 'unknown | null' }))
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactdbSegmentsSegmentId: t.procedure
    .input(
      type({
        segment_id: 'string',
        'conditions?': type(ContactdbSegmentsConditionsSchema)
          .array()
          .describe('The conditions by which this segment should be created.'),
        'list_id?': type('number').describe(
          'The list ID you would like this segment to be built from.',
        ),
        name: 'string',
      }),
    )
    .output(ContactdbSegmentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbSegmentsSegmentIdRecipients: t.procedure
    .input(
      type({
        segment_id: 'number.integer',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
      }),
    )
    .output(type({ recipients: type(ContactdbRecipientSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactdbStatus: t.procedure
    .output(
      type({
        'status?': type(
          type({
            '?': 'string',
            'id?': type('string').describe(
              'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
            ),
            'value?': type('string').describe(
              'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
