import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Clips: t.procedure
    .input(
      type({
        'filter?': type({}),
        'page?': type({}),
        'sort?':
          "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Clips: t.procedure
    .input(
      type({
        data: type({
          attributes: type({
            end_time: 'number',
            media_id: 'string',
            name: 'string',
            start_time: 'number',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ClipsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1ClipsId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({
          attributes: type({ 'end_time?': 'number', 'name?': 'string', 'start_time?': 'number' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ClipsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1DirectUploads: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Medias: t.procedure
    .input(
      type({
        'filter?': type({}),
        'page?': type({}),
        'sort?':
          "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Medias: t.procedure
    .input(
      type({
        data: type({
          attributes: type({
            'description?': 'string',
            'name?': 'string',
            'source_url?': 'string',
            'upload_id?': 'string',
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediasId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1MediasId: t.procedure
    .input(
      type({
        id: 'string',
        data: type({ attributes: type({ 'description?': 'string', 'name?': 'string' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MediasId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WebhookSubscriptions: t.procedure
    .input(
      type({
        'filter?': type({}),
        'sort?':
          "'created_at' | '-created_at' | 'original_created_at' | '-original_created_at' | 'name' | '-name'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WebhookSubscriptions: t.procedure
    .input(
      type({
        data: type({ attributes: type({ 'subscribed_events?': 'unknown[]', url: 'string' }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WebhookSubscriptionsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1WebhookSubscriptionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
