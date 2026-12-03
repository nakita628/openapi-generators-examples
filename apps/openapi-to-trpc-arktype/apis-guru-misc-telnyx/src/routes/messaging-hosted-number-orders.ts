import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  MessagingHostedNumberOrderSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const messagingHostedNumberOrdersRouter = t.router({
  getMessagingHostedNumberOrders: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'data?': type(MessagingHostedNumberOrderSchema).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingHostedNumberOrders: t.procedure
    .input(CreateMessagingHostedNumberOrderRequestSchema)
    .output(type({ 'data?': MessagingHostedNumberOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingHostedNumberOrdersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': MessagingHostedNumberOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingHostedNumberOrdersIdActionsFileUpload: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': MessagingHostedNumberOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
