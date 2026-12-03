import { initTRPC, TRPCError } from '@trpc/server'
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
    .output(MySQLServiceDatabaseMetadataQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqlQueryMetadataValidate: t.procedure
    .input(MySQLServiceMetadataValidateRequestBodySchema)
    .output(MySQLServiceMetadataValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqlQueryValidate: t.procedure
    .input(MySQLServiceQueryValidateRequestBodySchema)
    .output(MySQLServiceQueryValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
