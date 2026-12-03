import { t, type UnwrapSchema } from 'elysia'

export const TelegrafsModel = {
  GetTelegrafsQuery: t.Object({ orgID: t.Optional(t.String()) }),
  GetTelegrafsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTelegrafsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTelegrafsIDParams: t.Object({ telegrafID: t.String() }),
  GetTelegrafsIDHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    accept: t.Optional(
      t.UnionEnum(['application/toml', 'application/json', 'application/octet-stream'], {
        default: 'application/toml',
      }),
    ),
  }),
  PutTelegrafsIDParams: t.Object({ telegrafID: t.String() }),
  PutTelegrafsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTelegrafsIDParams: t.Object({ telegrafID: t.String() }),
  DeleteTelegrafsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTelegrafsIDLabelsParams: t.Object({ telegrafID: t.String() }),
  GetTelegrafsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTelegrafsIDLabelsParams: t.Object({ telegrafID: t.String() }),
  PostTelegrafsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTelegrafsIDLabelsIDParams: t.Object({ telegrafID: t.String(), labelID: t.String() }),
  DeleteTelegrafsIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTelegrafsIDMembersParams: t.Object({ telegrafID: t.String() }),
  GetTelegrafsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTelegrafsIDMembersParams: t.Object({ telegrafID: t.String() }),
  PostTelegrafsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTelegrafsIDMembersIDParams: t.Object({ userID: t.String(), telegrafID: t.String() }),
  DeleteTelegrafsIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetTelegrafsIDOwnersParams: t.Object({ telegrafID: t.String() }),
  GetTelegrafsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostTelegrafsIDOwnersParams: t.Object({ telegrafID: t.String() }),
  PostTelegrafsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteTelegrafsIDOwnersIDParams: t.Object({ userID: t.String(), telegrafID: t.String() }),
  DeleteTelegrafsIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type TelegrafsModel = {
  [k in keyof typeof TelegrafsModel]: UnwrapSchema<(typeof TelegrafsModel)[k]>
}
