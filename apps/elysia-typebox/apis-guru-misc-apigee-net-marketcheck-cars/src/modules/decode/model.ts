import { t, type UnwrapSchema } from 'elysia'

export const DecodeModel = {
  decodeViaEPIParams: t.Object({ vin: t.String({ minLength: 10 }) }),
  decodeViaEPIQuery: t.Object({ api_key: t.Optional(t.String()) }),
  decodeViaNeoVINParams: t.Object({ vin: t.String({ minLength: 10 }) }),
  decodeViaNeoVINQuery: t.Object({
    api_key: t.Optional(t.String()),
    include_generic: t.Optional(t.Boolean({ default: false })),
    force_decode: t.Optional(t.Boolean({ default: false })),
  }),
  decodeParams: t.Object({ vin: t.String({ minLength: 17 }) }),
  decodeQuery: t.Object({ api_key: t.Optional(t.String()) }),
} as const

export type DecodeModel = { [k in keyof typeof DecodeModel]: UnwrapSchema<(typeof DecodeModel)[k]> }
