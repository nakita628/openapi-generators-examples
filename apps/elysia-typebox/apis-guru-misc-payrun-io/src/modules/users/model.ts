import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  GetUsersHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostUserHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllUsersWithTagParams: t.Object({ TagId: t.String() }),
  GetAllUsersWithTagHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  GetAllUserTagsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
