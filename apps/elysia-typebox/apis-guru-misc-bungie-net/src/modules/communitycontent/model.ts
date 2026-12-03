import { t, type UnwrapSchema } from 'elysia'

export const CommunitycontentModel = {
  CommunityContentGetCommunityContentParams: t.Object({
    mediaFilter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  }),
} as const

export type CommunitycontentModel = {
  [k in keyof typeof CommunitycontentModel]: UnwrapSchema<(typeof CommunitycontentModel)[k]>
}
