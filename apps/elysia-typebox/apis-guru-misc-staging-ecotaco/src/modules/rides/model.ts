import { t, type UnwrapSchema } from 'elysia'

export const RidesModel = {
  GetARideParams: t.Object({ id: t.Number() }),
  GetARideHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  CancelARideParams: t.Object({ id: t.Number() }),
  CancelARideHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  CancelFeeOfARideParams: t.Object({ id: t.Number() }),
  CancelFeeOfARideHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  EstimateARideParams: t.Object({ id: t.Number() }),
  EstimateARideHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  ReserveARideParams: t.Object({ id: t.Number() }),
  ReserveARideHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
} as const

export type RidesModel = { [k in keyof typeof RidesModel]: UnwrapSchema<(typeof RidesModel)[k]> }
