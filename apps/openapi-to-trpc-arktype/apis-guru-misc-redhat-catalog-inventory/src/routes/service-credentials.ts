import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceCredentialSchema, ServiceCredentialsCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceCredentialsRouter = t.router({
  getServiceCredentials: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServiceCredentialsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceCredentialsId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServiceCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
