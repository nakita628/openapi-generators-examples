import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotificationsEmailhooksOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsEmailhooksOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsEmailhooksOwnerIdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsEmailhooksOwnerIdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsInfoEvents: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsInfoWebhookformats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsWebhooksOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsWebhooksOwnerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsWebhooksOwnerIdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsWebhooksOwnerIdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownerId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
