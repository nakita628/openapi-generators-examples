import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersBySelected_userParams: t.Object({ selected_user: t.String() }),
  getPipelineVariablesForUserParams: t.Object({ selected_user: t.String() }),
  createPipelineVariableForUserParams: t.Object({ selected_user: t.String() }),
  getPipelineVariableForUserParams: t.Object({
    selected_user: t.String(),
    variable_uuid: t.String(),
  }),
  updatePipelineVariableForUserParams: t.Object({
    selected_user: t.String(),
    variable_uuid: t.String(),
  }),
  deletePipelineVariableForUserParams: t.Object({
    selected_user: t.String(),
    variable_uuid: t.String(),
  }),
  retrieveUserHostedPropertyValueParams: t.Object({
    selected_user: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  updateUserHostedPropertyValueParams: t.Object({
    selected_user: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  deleteUserHostedPropertyValueParams: t.Object({
    selected_user: t.String(),
    app_key: t.String(),
    property_name: t.String(),
  }),
  searchAccountParams: t.Object({ selected_user: t.String() }),
  searchAccountQuery: t.Object({
    search_query: t.String(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pagelen: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getUsersBySelected_userSshKeysParams: t.Object({ selected_user: t.String() }),
  postUsersBySelected_userSshKeysParams: t.Object({ selected_user: t.String() }),
  getUsersBySelected_userSshKeysByKey_idParams: t.Object({
    key_id: t.String(),
    selected_user: t.String(),
  }),
  putUsersBySelected_userSshKeysByKey_idParams: t.Object({
    key_id: t.String(),
    selected_user: t.String(),
  }),
  deleteUsersBySelected_userSshKeysByKey_idParams: t.Object({
    key_id: t.String(),
    selected_user: t.String(),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
