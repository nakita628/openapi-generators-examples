import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getById_6Params: t.Object({ userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  update_3Params: t.Object({ userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getCustomFields_4Params: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCustomFields_2Params: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomField_1Params: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    customFieldKey: t.String(),
  }),
  updateCustomField_1Params: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    customFieldKey: t.String(),
  }),
  changePasswordParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  changePasswordBody: t.Object({
    newPassword: t.Optional(t.String({ description: 'new password' })),
    oldPassword: t.Optional(t.String({ description: 'old password' })),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
