import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getV1VerificationResultQuery: t.Object({
    tran_id: t.String(),
    key: t.String(),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    otp: t.String(),
  }),
  postV1VerificationSendQuery: t.Object({
    country_code: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    tel: t.String(),
    key: t.String(),
    mesg: t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
