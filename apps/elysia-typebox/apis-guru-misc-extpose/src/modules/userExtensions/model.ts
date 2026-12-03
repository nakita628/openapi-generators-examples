import { t, type UnwrapSchema } from 'elysia'
import { ExtensionSchema } from '../../components/schemas'

export const UserExtensionsModel = {
  getUserExtensionsResponse200: t.Array(ExtensionSchema),
} as const

export type UserExtensionsModel = {
  [k in keyof typeof UserExtensionsModel]: UnwrapSchema<(typeof UserExtensionsModel)[k]>
}
