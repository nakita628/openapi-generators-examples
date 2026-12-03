import { t, type UnwrapSchema } from 'elysia'

export const SharedItemsAppItemsModel = {
  getSharedItemsAppItemsHeaders: t.Object({ boxapi: t.String() }),
} as const

export type SharedItemsAppItemsModel = {
  [k in keyof typeof SharedItemsAppItemsModel]: UnwrapSchema<(typeof SharedItemsAppItemsModel)[k]>
}
