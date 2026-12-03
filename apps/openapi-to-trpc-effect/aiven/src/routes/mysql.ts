import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MySQLServiceDatabaseMetadataQueryResponseSchema,
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceMetadataValidateResponseSchema,
  MySQLServiceQueryValidateRequestBodySchema,
  MySQLServiceQueryValidateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mysqlRouter = t.router({
  getMysqlDatabaseMetadataQuery: t.procedure
    .output(Schema.toStandardSchemaV1(MySQLServiceDatabaseMetadataQueryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqlQueryMetadataValidate: t.procedure
    .input(Schema.toStandardSchemaV1(MySQLServiceMetadataValidateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(MySQLServiceMetadataValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqlQueryValidate: t.procedure
    .input(Schema.toStandardSchemaV1(MySQLServiceQueryValidateRequestBodySchema))
    .output(Schema.toStandardSchemaV1(MySQLServiceQueryValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
