import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAlexaforbusinessDeleteroomModel = {
  DeleteRoomHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AlexaForBusiness.DeleteRoom'),
  }),
} as const

export type XAmzTargetAlexaforbusinessDeleteroomModel = {
  [k in keyof typeof XAmzTargetAlexaforbusinessDeleteroomModel]: UnwrapSchema<
    (typeof XAmzTargetAlexaforbusinessDeleteroomModel)[k]
  >
}
