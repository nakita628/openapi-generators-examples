import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
  UpdateContactPropertyResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const contactPropertiesRouter = t.router({
  getContactProperties: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListContactPropertiesResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactProperties: t.procedure
    .input(CreateContactPropertyOptionsSchema)
    .output(CreateContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactPropertiesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetContactPropertyResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactPropertiesId: t.procedure
    .input(type({ id: 'string' }))
    .output(RemoveContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactPropertiesId: t.procedure
    .input(
      type({
        id: 'string',
        'fallback_value?': type('string | number').describe(
          'The default value to use when the property is not set for a contact. Must match the type of the property.',
        ),
      }),
    )
    .output(UpdateContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
