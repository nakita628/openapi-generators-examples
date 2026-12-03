import { t, type UnwrapSchema } from 'elysia'

export const PushProvidersModel = {
  DeletePushProviderParams: t.Object({
    type: t.UnionEnum(['apn', 'firebase', 'huawei', 'xiaomi'], {
      writeOnly: true,
      default: undefined,
    }),
    name: t.String({ minLength: 1, maxLength: 36, writeOnly: true }),
  }),
} as const

export type PushProvidersModel = {
  [k in keyof typeof PushProvidersModel]: UnwrapSchema<(typeof PushProvidersModel)[k]>
}
