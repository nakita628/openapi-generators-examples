import { t, type UnwrapSchema } from 'elysia'
import {
  UserSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
} from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getUsersResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(UserSchema, { description: 'User objects' })),
  }),
  getUsersResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postUsersBody: t.Object({
    email: UserEmailSchema,
    is_admin: t.Optional(UserIsAdminSchema),
    name: UserNameSchema,
    title: t.Optional(UserTitleSchema),
  }),
  getUsersByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getUsersByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getUsersByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  putUsersByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  putUsersByIdBody: t.Object({
    email: UserEmailSchema,
    is_admin: t.Optional(UserIsAdminSchema),
    name: UserNameSchema,
    title: t.Optional(UserTitleSchema),
  }),
  putUsersByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  putUsersByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  putUsersByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  putUsersByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  deleteUsersByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteUsersByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteUsersByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteUsersByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
  patchUsersByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  patchUsersByIdBody: t.Object({
    email: UserEmailSchema,
    is_admin: t.Optional(UserIsAdminSchema),
    name: UserNameSchema,
    title: t.Optional(UserTitleSchema),
  }),
  patchUsersByIdResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  patchUsersByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  patchUsersByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  patchUsersByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
