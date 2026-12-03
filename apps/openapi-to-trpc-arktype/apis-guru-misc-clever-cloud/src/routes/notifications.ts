import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotificationsEmailhooksOwnerId: t.procedure.input(type({ ownerId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNotificationsEmailhooksOwnerId: t.procedure
    .input(type({ ownerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsEmailhooksOwnerIdId: t.procedure
    .input(type({ ownerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsEmailhooksOwnerIdId: t.procedure
    .input(type({ ownerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsInfoEvents: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsInfoWebhookformats: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsWebhooksOwnerId: t.procedure.input(type({ ownerId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNotificationsWebhooksOwnerId: t.procedure.input(type({ ownerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putNotificationsWebhooksOwnerIdId: t.procedure.input(type({ ownerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteNotificationsWebhooksOwnerIdId: t.procedure
    .input(type({ ownerId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
