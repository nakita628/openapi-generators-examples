import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationRecordLimitResponseSchema,
  CalculatedPropertyLimitResponseSchema,
  CollectionResponseAssociationLabelLimitResponseNoPagingSchema,
  CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema,
  CustomObjectLimitResponseSchema,
  CustomPropertyLimitResponseSchema,
  PipelineLimitResponseSchema,
  RecordLimitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmLimits202609AssociationsLabels: t.procedure
    .input(type({ 'fromObjectTypeId?': 'string', 'toObjectTypeId?': 'string' }))
    .output(CollectionResponseAssociationLabelLimitResponseNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFrom: t.procedure
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdTo: t.procedure
    .input(type({ fromObjectTypeId: 'string' }))
    .output(CollectionResponseObjectTypeNearOrAtAssociationLimitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeId: t.procedure
    .input(type({ fromObjectTypeId: 'string', toObjectTypeId: 'string' }))
    .output(AssociationRecordLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CalculatedProperties: t.procedure
    .output(CalculatedPropertyLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CustomObjectTypes: t.procedure
    .output(CustomObjectLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609CustomProperties: t.procedure
    .output(CustomPropertyLimitResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmLimits202609Pipelines: t.procedure.output(PipelineLimitResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCrmLimits202609Records: t.procedure.output(RecordLimitResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
