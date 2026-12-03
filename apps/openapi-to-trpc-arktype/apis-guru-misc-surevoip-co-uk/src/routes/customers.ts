import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const customersRouter = t.router({
  getCustomers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCustomersAccount: t.procedure
    .input(type({ account: 'number.integer' }))
    .output(
      type({
        'address?': 'string',
        'balance?': 'number.integer',
        'city?': 'string',
        'company_name?': 'string',
        'company_website?': 'string',
        'country?': 'string',
        'creditlimit?': 'string',
        'email?': 'string',
        'fax?': 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        'phone?': 'string',
        'postcode?': 'string',
        'state?': 'string',
        'username?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncements: t.procedure
    .input(type({ account: 'number.integer' }))
    .output(
      type({
        'list?': type(Paths1announcementsPostResponses201ContentApplication1jsonSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomersAccountAnnouncementsAnnouncementId: t.procedure
    .input(type({ announcement_id: 'string' }))
    .output(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomersAccountAnnouncementsAnnouncementId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
