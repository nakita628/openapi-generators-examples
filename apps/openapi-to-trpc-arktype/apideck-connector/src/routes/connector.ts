import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApisFilterSchema,
  ConnectorsFilterSchema,
  GetApiResourceCoverageResponseSchema,
  GetApiResourceResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetConnectorResourceResponseSchema,
  GetConnectorResponseSchema,
  GetConnectorsResponseSchema,
  UnifiedApiIdSchema,
} from '../components'

const t = initTRPC.create()

export const connectorRouter = t.router({
  getConnectorApis: t.procedure
    .input(
      type({
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': ApisFilterSchema,
      }),
    )
    .output(GetApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceId: t.procedure
    .input(type({ id: 'string', resource_id: 'string' }))
    .output(GetApiResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceIdCoverage: t.procedure
    .input(type({ id: 'string', resource_id: 'string' }))
    .output(GetApiResourceCoverageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectors: t.procedure
    .input(
      type({
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': ConnectorsFilterSchema,
      }),
    )
    .output(GetConnectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdDocsDocId: t.procedure
    .input(type({ id: 'string', doc_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdResourcesResourceId: t.procedure
    .input(type({ id: 'string', resource_id: 'string', 'unified_api?': UnifiedApiIdSchema }))
    .output(GetConnectorResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
