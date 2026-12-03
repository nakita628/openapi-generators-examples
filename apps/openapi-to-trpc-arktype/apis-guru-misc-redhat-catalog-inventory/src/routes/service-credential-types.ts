import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServiceCredentialTypeSchema, ServiceCredentialTypesCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceCredentialTypesRouter = t.router({
  getServiceCredentialTypes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServiceCredentialTypesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceCredentialTypesId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServiceCredentialTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
