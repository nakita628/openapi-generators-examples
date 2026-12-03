import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getEndpointsResponse200: t.Object({}),
  getUserParams: t.Object({ userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  updateUserParams: t.Object({ userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
