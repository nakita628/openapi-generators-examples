import { t, type UnwrapSchema } from 'elysia'

export const ObjectStorageModel = {
  getPushAccessHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
} as const

export type ObjectStorageModel = {
  [k in keyof typeof ObjectStorageModel]: UnwrapSchema<(typeof ObjectStorageModel)[k]>
}
