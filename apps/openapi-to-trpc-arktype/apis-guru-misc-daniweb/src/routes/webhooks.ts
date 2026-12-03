import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointDeleteWebhooksIDSchema,
  EndpointGetWebhooksSchema,
  EndpointPostWebhooksSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure.output(EndpointGetWebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooks: t.procedure.output(EndpointPostWebhooksSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhooksID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointDeleteWebhooksIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
