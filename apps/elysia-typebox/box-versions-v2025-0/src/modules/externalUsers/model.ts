import { t, type UnwrapSchema } from 'elysia'

export const ExternalUsersModel = {
  postExternalUsersSubmitDeleteJobV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type ExternalUsersModel = {
  [k in keyof typeof ExternalUsersModel]: UnwrapSchema<(typeof ExternalUsersModel)[k]>
}
