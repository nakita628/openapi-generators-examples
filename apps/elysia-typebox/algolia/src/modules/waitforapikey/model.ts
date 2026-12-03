import { t, type UnwrapSchema } from 'elysia'
import { ApiKeySchema } from '../../components/schemas'

export const WaitforapikeyModel = {
  waitForApiKeyQuery: t.Object({
    key: t.String(),
    operation: t.UnionEnum(['add', 'delete', 'update'], { default: undefined }),
    apiKey: t.Optional(ApiKeySchema),
  }),
} as const

export type WaitforapikeyModel = {
  [k in keyof typeof WaitforapikeyModel]: UnwrapSchema<(typeof WaitforapikeyModel)[k]>
}
