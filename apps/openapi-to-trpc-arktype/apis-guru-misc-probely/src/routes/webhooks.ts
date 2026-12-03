import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangedBySchema,
  ChangedSchema,
  IdSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookSchema,
  WebhookURLSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(WebhookSchema).array().describe('Webhook objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(WebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(type({ id: IdSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksId: t.procedure
    .input(
      type({
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksId: t.procedure
    .input(
      type({
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
