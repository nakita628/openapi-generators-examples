import { t, type UnwrapSchema } from 'elysia'

export const ApiRegistryModel = {
  getAPIRegistryParams: t.Object({ uuid: t.String() }),
  getAPIRegistryResponse200: t.Object({}),
} as const

export type ApiRegistryModel = {
  [k in keyof typeof ApiRegistryModel]: UnwrapSchema<(typeof ApiRegistryModel)[k]>
}
