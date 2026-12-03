import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pgRouter = t.router({
  getPgDatabaseMetadataQuery: t.procedure
    .output(Schema.toStandardSchemaV1(PGServiceDatabaseMetadataQueryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPgQueryMetadataValidate: t.procedure
    .input(Schema.toStandardSchemaV1(PGServiceMetadataValidateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PGServiceMetadataValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPgQueryValidate: t.procedure
    .input(Schema.toStandardSchemaV1(PGServiceQueryValidateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(PGServiceQueryValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
