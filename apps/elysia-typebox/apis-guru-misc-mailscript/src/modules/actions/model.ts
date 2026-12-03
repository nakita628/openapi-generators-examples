import { t, type UnwrapSchema } from 'elysia'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
} from '../../components/schemas'

export const ActionsModel = {
  addActionBody: t.Union([
    AddActionCombineRequestSchema,
    AddActionSmsRequestSchema,
    AddActionWebhookRequestSchema,
    AddActionDaemonRequestSchema,
    AddActionSendRequestSchema,
    AddActionForwardRequestSchema,
    AddActionForwardRequestSchema,
    AddActionReplyRequestSchema,
    AddActionReplyAllRequestSchema,
    AddActionAliasRequestSchema,
  ]),
  updateActionParams: t.Object({ action: t.String() }),
  updateActionBody: t.Union([
    AddActionCombineRequestSchema,
    AddActionSmsRequestSchema,
    AddActionWebhookRequestSchema,
    AddActionDaemonRequestSchema,
    AddActionSendRequestSchema,
    AddActionForwardRequestSchema,
    AddActionForwardRequestSchema,
    AddActionReplyRequestSchema,
    AddActionReplyAllRequestSchema,
    AddActionAliasRequestSchema,
  ]),
  deleteActionParams: t.Object({ action: t.String() }),
} as const

export type ActionsModel = {
  [k in keyof typeof ActionsModel]: UnwrapSchema<(typeof ActionsModel)[k]>
}
