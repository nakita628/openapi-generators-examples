import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  GetUserParams: t.Object({ UserId: t.String() }),
  GetUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutUserParams: t.Object({ UserId: t.String() }),
  PutUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteUserParams: t.Object({ UserId: t.String() }),
  DeleteUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PatchUserParams: t.Object({ UserId: t.String() }),
  PatchUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetUserPermissionsParams: t.Object({ UserId: t.String() }),
  GetUserPermissionsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagFromUserParams: t.Object({ UserId: t.String(), TagId: t.String() }),
  GetTagFromUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutUserTagParams: t.Object({ UserId: t.String(), TagId: t.String() }),
  PutUserTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteUserTagParams: t.Object({ UserId: t.String(), TagId: t.String() }),
  DeleteUserTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetTagsFromUserParams: t.Object({ UserId: t.String() }),
  GetTagsFromUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
