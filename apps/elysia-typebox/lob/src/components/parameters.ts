import { t } from 'elysia'
import {
  CampaignIdSchema,
  DateFilterSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from './schemas'

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })

export const BeforeAfterParamsSchema = t.Intersect([
  t.Object({
    before: t.Optional(
      t.String({
        description:
          'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
      }),
    ),
    after: t.Optional(
      t.String({
        description:
          'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
      }),
    ),
  }),
  t.Union([t.Unknown(), t.Unknown()]),
])

export const IncludeParamsSchema = t.Array(t.String())

export const DateCreatedParamsSchema = DateFilterSchema

export const MetadataParamsSchema = MetadataSchema

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const DateModifiedParamsSchema = DateFilterSchema

export const SendDateParamsSchema = SendDateSchema

export const MailTypeParamsSchema = MailTypeSchema

export const SortByParamsSchema = t.Intersect([
  t.Object({
    date_created: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    send_date: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  t.Union([t.Unknown(), t.Unknown()]),
])

export const CampaignIdParamsSchema = CampaignIdSchema

export const StatusParamsSchema = StatusSchema

export const IdemHeaderParamsSchema = t.String({
  maxLength: 256,
  example: '026e7634-24d7-486c-a0bb-4a17fd0eebc5',
})

export const IdemQueryParamsSchema = t.String({
  maxLength: 256,
  example: '026e7634-24d7-486c-a0bb-4a17fd0eebc5',
})

export const LangSpecParamsSchema = t.UnionEnum(['native', 'match'], { default: undefined })

export const ScheduledParamsSchema = t.Boolean()

export const LobVersionParamsSchema = t.String({
  pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$',
  example: '2024-01-01',
})
