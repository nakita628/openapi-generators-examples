import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasIntegrationSchema,
  DbaasServiceNameSchema,
  EnumIntegrationTypesSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasIntegrationRouter = t.router({
  getDbaasIntegrationId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DbaasIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasIntegrationId: t.procedure
    .input(type({ id: 'string.uuid', settings: type({}).describe('Integration settings') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasIntegrationId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasIntegration: t.procedure
    .input(
      type({
        'integration-type': EnumIntegrationTypesSchema.describe('Integration type'),
        'source-service': DbaasServiceNameSchema.describe('A source service'),
        'dest-service': DbaasServiceNameSchema.describe('A destination service'),
        'settings?': type({}).describe('Integration settings'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
