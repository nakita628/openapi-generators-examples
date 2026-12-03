import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ObjectTypeEnablementPublicResponseSchema,
  PortalObjectTypeEnablementPublicResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmObjectLibrary202609Enablement: t.procedure
    .output(PortalObjectTypeEnablementPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectLibrary202609EnablementObjectTypeId: t.procedure
    .input(type({ objectTypeId: 'string' }))
    .output(ObjectTypeEnablementPublicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
