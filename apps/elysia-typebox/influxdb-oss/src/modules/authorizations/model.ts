import { t, type UnwrapSchema } from 'elysia'

export const AuthorizationsModel = {
  GetAuthorizationsQuery: t.Object({
    userID: t.Optional(t.String()),
    user: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    org: t.Optional(t.String()),
    token: t.Optional(t.String()),
  }),
  GetAuthorizationsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetAuthorizationsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PostAuthorizationsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostAuthorizationsResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  GetAuthorizationsIDParams: t.Object({ authID: t.String() }),
  GetAuthorizationsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetAuthorizationsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  DeleteAuthorizationsIDParams: t.Object({ authID: t.String() }),
  DeleteAuthorizationsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteAuthorizationsIDResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
  PatchAuthorizationsIDParams: t.Object({ authID: t.String() }),
  PatchAuthorizationsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type AuthorizationsModel = {
  [k in keyof typeof AuthorizationsModel]: UnwrapSchema<(typeof AuthorizationsModel)[k]>
}
