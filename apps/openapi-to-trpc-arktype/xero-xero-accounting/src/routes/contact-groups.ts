import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContactGroupSchema,
  ContactGroupsSchema,
  ContactSchema,
  ContactsSchema,
  PaginationSchema,
  ValidationErrorSchema,
} from '../components'

const t = initTRPC.create()

export const ContactGroupsRouter = t.router({
  getContactGroups: t.procedure
    .input(type({ 'where?': 'string', 'order?': 'string' }))
    .output(ContactGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactGroups: t.procedure
    .input(ContactGroupsSchema)
    .output(ContactGroupsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactGroupsContactGroupID: t.procedure
    .input(type({ ContactGroupID: 'string.uuid' }))
    .output(ContactGroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactGroupsContactGroupID: t.procedure
    .input(
      type({ ContactGroupID: 'string.uuid', 'ContactGroups?': type(ContactGroupSchema).array() }),
    )
    .output(ContactGroupsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactGroupsContactGroupIDContacts: t.procedure
    .input(
      type({
        ContactGroupID: 'string.uuid',
        'pagination?': PaginationSchema,
        'Warnings?': type(ValidationErrorSchema)
          .array()
          .describe('Displays array of warning messages from the API'),
        'Contacts?': type(ContactSchema).array(),
      }),
    )
    .output(ContactsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactGroupsContactGroupIDContacts: t.procedure
    .input(type({ ContactGroupID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactGroupsContactGroupIDContactsContactID: t.procedure
    .input(type({ ContactGroupID: 'string.uuid', ContactID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
