import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddContactToSegmentResponseSuccessSchema,
  CreateContactImportResponseSuccessSchema,
  CreateContactOptionsSchema,
  CreateContactResponseSuccessSchema,
  GetContactImportResponseSuccessSchema,
  GetContactResponseSuccessSchema,
  GetContactTopicsResponseSuccessSchema,
  ListContactImportsResponseSuccessSchema,
  ListContactSegmentsResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  RemoveContactFromSegmentResponseSuccessSchema,
  RemoveContactResponseSuccessSchema,
  UpdateContactResponseSuccessSchema,
  UpdateContactTopicsResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListContactsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(CreateContactOptionsSchema)
    .output(CreateContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsImports: t.procedure
    .input(
      type({
        'status?': "'queued' | 'in_progress' | 'completed' | 'failed'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListContactImportsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsImports: t.procedure.output(CreateContactImportResponseSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContactsImportsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GetContactImportResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetContactResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsId: t.procedure
    .input(type({ id: 'string' }))
    .output(RemoveContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsId: t.procedure
    .input(
      type({
        id: 'string',
        'email?': type('string').describe('Email address of the contact.'),
        'first_name?': type('string').describe('First name of the contact.'),
        'last_name?': type('string').describe('Last name of the contact.'),
        'unsubscribed?': type('boolean').describe(
          "The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts.",
        ),
        'properties?': type({ '[string]': 'string | number | boolean | null' }).describe(
          'A map of custom property keys and values to update.',
        ),
      }),
    )
    .output(UpdateContactResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(
      type({
        contact_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListContactSegmentsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSegmentsSegmentId: t.procedure
    .input(type({ contact_id: 'string', segment_id: 'string' }))
    .output(AddContactToSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSegmentsSegmentId: t.procedure
    .input(type({ contact_id: 'string', segment_id: 'string' }))
    .output(RemoveContactFromSegmentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTopics: t.procedure
    .input(
      type({
        contact_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(GetContactTopicsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactsContactIdTopics: t.procedure
    .input(
      type({
        contact_id: 'string',
        topics: type(
          type({
            'id?': type('string').describe('The ID of the topic.'),
            'subscription?': type("'opt_in' | 'opt_out'").describe(
              'The subscription status (opt_in or opt_out).',
            ),
          }),
        ).array(),
      }),
    )
    .output(UpdateContactTopicsResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
