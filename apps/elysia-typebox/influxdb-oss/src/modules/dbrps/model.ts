import { t, type UnwrapSchema } from 'elysia'

export const DbrpsModel = {
  GetDBRPsQuery: t.Object({
    orgID: t.Optional(t.String()),
    org: t.Optional(t.String()),
    id: t.Optional(t.String()),
    bucketID: t.Optional(t.String()),
    default: t.Optional(t.Boolean()),
    db: t.Optional(t.String()),
    rp: t.Optional(t.String()),
  }),
  GetDBRPsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDBRPsResponse401: t.Object({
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
  PostDBRPHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDBRPResponse401: t.Object({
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
  GetDBRPsIDParams: t.Object({ dbrpID: t.String() }),
  GetDBRPsIDQuery: t.Object({ orgID: t.Optional(t.String()), org: t.Optional(t.String()) }),
  GetDBRPsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDBRPsIDResponse401: t.Object({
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
  DeleteDBRPIDParams: t.Object({ dbrpID: t.String() }),
  DeleteDBRPIDQuery: t.Object({ orgID: t.Optional(t.String()), org: t.Optional(t.String()) }),
  DeleteDBRPIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDBRPIDResponse401: t.Object({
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
  PatchDBRPIDParams: t.Object({ dbrpID: t.String() }),
  PatchDBRPIDQuery: t.Object({ orgID: t.Optional(t.String()), org: t.Optional(t.String()) }),
  PatchDBRPIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchDBRPIDResponse401: t.Object({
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

export type DbrpsModel = { [k in keyof typeof DbrpsModel]: UnwrapSchema<(typeof DbrpsModel)[k]> }
