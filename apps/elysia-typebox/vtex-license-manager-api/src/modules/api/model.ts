import { t, type UnwrapSchema } from 'elysia'
import { GetappkeysfromaccountSchema, StoreItemsSchema } from '../../components/schemas'

export const ApiModel = {
  GetListUsersQuery: t.Object({
    numItems: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    sort: t.Optional(t.String({ default: 'name' })),
    sortType: t.Optional(t.String({ default: 'ASC' })),
  }),
  GetListUsersHeaders: t.Object({ 'content-type': t.String({ default: 'application/json' }) }),
  GetListRolesQuery: t.Object({
    numItems: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    sort: t.Optional(t.String({ default: 'id' })),
    sortType: t.Optional(t.String({ default: 'ASC' })),
  }),
  GetListRolesHeaders: t.Object({ 'content-type': t.String({ default: 'application/json' }) }),
  CreateUserResponse200: t.Object({
    email: t.Optional(t.String({ description: 'Email of user' })),
    id: t.Optional(t.String({ description: 'ID of user' })),
    name: t.Optional(t.String({ description: 'Name of user' })),
  }),
  CreateUserResponse400: t.Object({ Message: t.Optional(t.String()) }),
  GetUserParams: t.Object({ userId: t.String() }),
  GetUserHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  GetUserResponse200: t.Object({
    email: t.Optional(t.String({ description: 'Email of user' })),
    id: t.Optional(t.String({ description: 'ID of user' })),
    name: t.Optional(t.String({ description: 'Name of user' })),
  }),
  GetUserResponse400: t.Object({ Message: t.Optional(t.String({ description: 'Error message' })) }),
  GetRolesbyUserParams: t.Object({ userId: t.String() }),
  GetRolesbyUserHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
  GetRolesbyUserResponse200: t.Array(
    t.Object({
      id: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'ID of role',
        }),
      ),
      name: t.Optional(t.String({ description: 'Name of role' })),
    }),
    { description: 'Array of role objects' },
  ),
  PutRolesinUserParams: t.Object({ userId: t.String() }),
  PutRolesinUserBody: t.Array(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    { description: 'Array containing IDs of the roles' },
  ),
  PutRolesinUserResponse400: t.Object({
    Message: t.Optional(t.String({ description: 'Error message' })),
  }),
  PutRolesinUserResponse500: t.Object({ Message: t.Optional(t.String()) }),
  RemoveRolefromUserParams: t.Object({ userId: t.String(), roleId: t.String() }),
  RemoveRolefromUserHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
  }),
  RemoveRolefromUserResponse400: t.Object({ Message: t.Optional(t.String()) }),
  GetByAccountResponse200: t.Array(StoreItemsSchema, { description: 'Array of store objects' }),
  GetappkeysfromaccountHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
  }),
  GetappkeysfromaccountResponse200: t.Array(GetappkeysfromaccountSchema, {
    description: 'Array of AppKeys object',
  }),
  UpdateappkeyParams: t.Object({ id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
