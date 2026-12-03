import { t, type UnwrapSchema } from 'elysia'

export const SdktypesModel = {
  GetSdkTypeParams: t.Object({ sdktype_id: t.String() }),
  GetSdkTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSdkTypesQuery: t.Object({
    position: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetSdkTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SdktypesModel = {
  [k in keyof typeof SdktypesModel]: UnwrapSchema<(typeof SdktypesModel)[k]>
}
