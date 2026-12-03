import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  GetLabelsQuery: t.Object({ orgID: t.Optional(t.String()) }),
  GetLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetLabelsIDParams: t.Object({ labelID: t.String() }),
  GetLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteLabelsIDParams: t.Object({ labelID: t.String() }),
  DeleteLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteLabelsIDResponse401: t.Object({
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
  PatchLabelsIDParams: t.Object({ labelID: t.String() }),
  PatchLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchLabelsIDResponse401: t.Object({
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
} as const

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }
