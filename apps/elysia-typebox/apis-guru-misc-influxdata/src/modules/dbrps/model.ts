import { t, type UnwrapSchema } from 'elysia'

export const DbrpsModel = {
  GetDBRPsQuery: t.Object({
    orgID: t.String(),
    id: t.Optional(t.String()),
    bucketID: t.Optional(t.String()),
    default: t.Optional(t.Boolean()),
    db: t.Optional(t.String()),
    rp: t.Optional(t.String()),
  }),
  GetDBRPsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDBRPHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDBRPsIDParams: t.Object({ dbrpID: t.String() }),
  GetDBRPsIDQuery: t.Object({ orgID: t.String() }),
  GetDBRPsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDBRPIDParams: t.Object({ dbrpID: t.String() }),
  DeleteDBRPIDQuery: t.Object({ orgID: t.String() }),
  DeleteDBRPIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchDBRPIDParams: t.Object({ dbrpID: t.String() }),
  PatchDBRPIDQuery: t.Object({ orgID: t.String() }),
  PatchDBRPIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type DbrpsModel = { [k in keyof typeof DbrpsModel]: UnwrapSchema<(typeof DbrpsModel)[k]> }
