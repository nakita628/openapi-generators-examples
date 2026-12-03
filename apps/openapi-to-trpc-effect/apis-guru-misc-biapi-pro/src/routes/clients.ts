import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClientSchema, FileSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClients: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clients: Schema.Array(ClientSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClients: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientsIdClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_client: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClientsIdClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_client: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_client: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientsIdClientLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_client: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientsIdClientLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_client: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
