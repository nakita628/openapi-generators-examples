import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConnectionModelGetSchema,
  ConnectionModelPostSchema,
  RoutingAtomSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ConnectionModelGetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectionModelPostSchema))
    .output(Schema.toStandardSchemaV1(ConnectionModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConnectionModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connection_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConnectionsConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.String,
          event: Schema.Literals([
            'document_predict',
            'document_evaluate',
            'document_text',
            'document_split',
            'document_delete',
          ]).annotate({ jsonSchemaExamples: ['document_predict'] }),
          integration: Schema.String.check(
            Schema.isPattern(/[A-z0-9]/),
            Schema.makeFilter((input) => [...input].length === 24, {
              expected: 'a string of 24 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
          routing: Schema.optionalKey(Schema.Array(RoutingAtomSchema)),
          scope: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-z0-9]/),
              Schema.makeFilter((input) => [...input].length === 24, {
                expected: 'a string of 24 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['abcdef123456789abcdef123'] }),
          ),
          what: Schema.Literals(['original', 'reply_to', 'ready', 'submit']).annotate({
            jsonSchemaExamples: ['original'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
