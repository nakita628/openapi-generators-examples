import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(ApisFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetApisResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetApiResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, resource_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetApiResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorApisIdResourcesResourceIdCoverage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, resource_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GetApiResourceCoverageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(ConnectorsFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetConnectorResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdDocsDocId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, doc_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorsIdResourcesResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          resource_id: Schema.String,
          unified_api: Schema.optionalKey(UnifiedApiIdSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConnectorResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
