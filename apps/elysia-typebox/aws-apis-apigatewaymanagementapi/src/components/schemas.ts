import { t } from 'elysia'

export const GoneExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ForbiddenExceptionSchema = t.Unknown()

export const TimestampIso8601Schema = t.Date()

export const StringSchema = t.String()

export const IdentitySchema = t.Object({
  SourceIp: t.Intersect([StringSchema, t.Unknown()]),
  UserAgent: t.Intersect([StringSchema, t.Unknown()]),
})

export const GetConnectionResponseSchema = t.Object({
  ConnectedAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
  Identity: t.Optional(t.Intersect([IdentitySchema, t.Unknown()])),
  LastActiveAt: t.Optional(t.Intersect([TimestampIso8601Schema, t.Unknown()])),
})

export const PayloadTooLargeExceptionSchema = t.Unknown()

export const DataSchema = t.String({
  maxLength: 131072,
  description: 'The data to be sent to the client specified by its connection id.',
})

export const DeleteConnectionRequestSchema = t.Object({}, { title: 'DeleteConnectionRequest' })

export const GetConnectionRequestSchema = t.Object({}, { title: 'GetConnectionRequest' })

export const PostToConnectionRequestSchema = t.Object(
  { Data: t.Intersect([DataSchema, t.Unknown()]) },
  { title: 'PostToConnectionRequest' },
)
