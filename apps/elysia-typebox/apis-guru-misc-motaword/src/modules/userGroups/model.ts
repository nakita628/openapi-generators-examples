import { t, type UnwrapSchema } from 'elysia'

export const UserGroupsModel = {
  getThisUserGroupsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateUserGroupParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type UserGroupsModel = {
  [k in keyof typeof UserGroupsModel]: UnwrapSchema<(typeof UserGroupsModel)[k]>
}
