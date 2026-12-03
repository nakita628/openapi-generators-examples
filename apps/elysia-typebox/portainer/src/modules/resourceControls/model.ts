import { t, type UnwrapSchema } from 'elysia'

export const ResourceControlsModel = {
  ResourceControlUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  ResourceControlDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type ResourceControlsModel = {
  [k in keyof typeof ResourceControlsModel]: UnwrapSchema<(typeof ResourceControlsModel)[k]>
}
