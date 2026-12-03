import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionResponseSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
  GetAllActionsResponseSchema,
  KeySchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActions: t.procedure.output(GetAllActionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postActions: t.procedure
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                      AddActionWebhookRequestSchema,
                    ),
                  ).or(AddActionDaemonRequestSchema),
                ).or(AddActionSendRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionReplyRequestSchema),
        ).or(AddActionReplyAllRequestSchema),
      ).or(AddActionAliasRequestSchema),
    )
    .output(AddActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsAction: t.procedure
    .input(
      type({
        action: 'string',
        body: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                        AddActionWebhookRequestSchema,
                      ),
                    ).or(AddActionDaemonRequestSchema),
                  ).or(AddActionSendRequestSchema),
                ).or(AddActionForwardRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionReplyRequestSchema),
          ).or(AddActionReplyAllRequestSchema),
        ).or(AddActionAliasRequestSchema),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsAction: t.procedure.input(type({ action: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
