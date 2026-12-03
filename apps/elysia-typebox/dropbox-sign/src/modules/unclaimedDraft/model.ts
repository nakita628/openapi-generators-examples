import { t, type UnwrapSchema } from 'elysia'

export const UnclaimedDraftModel = {
  unclaimedDraftEditAndResendParams: t.Object({ signature_request_id: t.String() }),
} as const

export type UnclaimedDraftModel = {
  [k in keyof typeof UnclaimedDraftModel]: UnwrapSchema<(typeof UnclaimedDraftModel)[k]>
}
