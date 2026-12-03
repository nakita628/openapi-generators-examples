import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
} from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryImagesByPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          package_type: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedImageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryImagesByVulnerability: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vulnerability_id: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          affected_package: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(
            Schema.Literals(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
          ),
          vendor_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedVulnerableImageListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryVulnerabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Array(Schema.String),
          affected_package: Schema.optionalKey(Schema.String),
          affected_package_version: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          namespace: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedVulnerabilityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
