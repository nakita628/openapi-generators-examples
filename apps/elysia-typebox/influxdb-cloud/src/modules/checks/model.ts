import { t, type UnwrapSchema } from 'elysia'

export const ChecksModel = {
  GetChecksQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    orgID: t.String(),
  }),
  GetChecksHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetChecksIDParams: t.Object({ checkID: t.String() }),
  GetChecksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutChecksIDParams: t.Object({ checkID: t.String() }),
  PutChecksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteChecksIDParams: t.Object({ checkID: t.String() }),
  DeleteChecksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchChecksIDParams: t.Object({ checkID: t.String() }),
  PatchChecksIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetChecksIDLabelsParams: t.Object({ checkID: t.String() }),
  GetChecksIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostChecksIDLabelsParams: t.Object({ checkID: t.String() }),
  PostChecksIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteChecksIDLabelsIDParams: t.Object({ checkID: t.String(), labelID: t.String() }),
  DeleteChecksIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetChecksIDQueryParams: t.Object({ checkID: t.String() }),
  GetChecksIDQueryHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type ChecksModel = { [k in keyof typeof ChecksModel]: UnwrapSchema<(typeof ChecksModel)[k]> }
