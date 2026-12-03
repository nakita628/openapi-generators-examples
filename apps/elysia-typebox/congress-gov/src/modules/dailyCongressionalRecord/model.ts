import { t, type UnwrapSchema } from 'elysia'

export const DailyCongressionalRecordModel = {
  getDailyCongressionalRecordsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getDailyCongressionalRecordsByVolumeNumberParams: t.Object({
    volumeNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getDailyCongressionalRecordsByVolumeNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getDailyCongressionalRecordIssueParams: t.Object({
    volumeNumber: t.Integer({ maximum: 9007199254740991 }),
    issueNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getDailyCongressionalRecordIssueQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getDailyCongressionalRecordIssueArticlesParams: t.Object({
    volumeNumber: t.Integer({ maximum: 9007199254740991 }),
    issueNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getDailyCongressionalRecordIssueArticlesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type DailyCongressionalRecordModel = {
  [k in keyof typeof DailyCongressionalRecordModel]: UnwrapSchema<
    (typeof DailyCongressionalRecordModel)[k]
  >
}
