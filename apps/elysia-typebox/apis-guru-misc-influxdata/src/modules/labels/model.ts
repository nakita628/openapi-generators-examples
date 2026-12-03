import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  GetLabelsQuery: t.Object({ orgID: t.Optional(t.String()) }),
  GetLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetLabelsIDParams: t.Object({ labelID: t.String() }),
  GetLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteLabelsIDParams: t.Object({ labelID: t.String() }),
  DeleteLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchLabelsIDParams: t.Object({ labelID: t.String() }),
  PatchLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }
