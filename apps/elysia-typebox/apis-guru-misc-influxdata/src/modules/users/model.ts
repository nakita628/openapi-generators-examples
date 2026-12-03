import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  GetUsersQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    after: t.Optional(t.String()),
    name: t.Optional(t.String()),
    id: t.Optional(t.String()),
  }),
  GetUsersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostUsersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetUsersIDParams: t.Object({ userID: t.String() }),
  GetUsersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteUsersIDParams: t.Object({ userID: t.String() }),
  DeleteUsersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchUsersIDParams: t.Object({ userID: t.String() }),
  PatchUsersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostUsersIDPasswordParams: t.Object({ userID: t.String() }),
  PostUsersIDPasswordHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
