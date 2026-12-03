import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  webProfileCreateHeaders: t.Object({ 'paypal-request-id': t.String() }),
  webProfileGetParams: t.Object({ id: t.String() }),
  webProfileUpdateParams: t.Object({ id: t.String() }),
  webProfileDeleteParams: t.Object({ id: t.String() }),
  webProfilePartialUpdateParams: t.Object({ id: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
