import { t, type UnwrapSchema } from 'elysia'
import { ForumPostSearchResponseSchema } from '../../components/schemas'

export const CommunitycontentModel = {
  CommunityContentGetCommunityContentParams: t.Object({
    mediaFilter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort: t.Integer({ format: 'byte', maximum: 9007199254740991 }),
  }),
  CommunityContentGetCommunityContentResponse200: t.Object({
    Response: t.Optional(ForumPostSearchResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type CommunitycontentModel = {
  [k in keyof typeof CommunitycontentModel]: UnwrapSchema<(typeof CommunitycontentModel)[k]>
}
