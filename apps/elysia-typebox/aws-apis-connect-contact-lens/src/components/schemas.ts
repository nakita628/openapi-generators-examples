import { t } from 'elysia'

export const TranscriptIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const ParticipantIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const ParticipantRoleSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const TranscriptContentSchema = t.String({ pattern: '.*\\S.*', minLength: 1 })

export const OffsetMillisSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SentimentValueSchema = t.UnionEnum(['POSITIVE', 'NEUTRAL', 'NEGATIVE'], {
  default: undefined,
})

export const CharacterOffsetSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CharacterOffsetsSchema = t.Object(
  {
    BeginOffsetChar: t.Intersect([CharacterOffsetSchema, t.Unknown()]),
    EndOffsetChar: t.Intersect([CharacterOffsetSchema, t.Unknown()]),
  },
  {
    description: 'For characters that were detected as issues, where they occur in the transcript.',
  },
)

export const IssueDetectedSchema = t.Object(
  { CharacterOffsets: t.Intersect([CharacterOffsetsSchema, t.Unknown()]) },
  {
    description:
      'Potential issues that are detected based on an artificial intelligence analysis of each turn in the conversation.',
  },
)

export const IssuesDetectedSchema = t.Array(IssueDetectedSchema, { minItems: 0, maxItems: 20 })

export const TranscriptSchema = t.Object(
  {
    Id: t.Intersect([TranscriptIdSchema, t.Unknown()]),
    ParticipantId: t.Intersect([ParticipantIdSchema, t.Unknown()]),
    ParticipantRole: t.Intersect([ParticipantRoleSchema, t.Unknown()]),
    Content: t.Intersect([TranscriptContentSchema, t.Unknown()]),
    BeginOffsetMillis: t.Intersect([OffsetMillisSchema, t.Unknown()]),
    EndOffsetMillis: t.Intersect([OffsetMillisSchema, t.Unknown()]),
    Sentiment: t.Intersect([SentimentValueSchema, t.Unknown()]),
    IssuesDetected: t.Optional(t.Intersect([IssuesDetectedSchema, t.Unknown()])),
  },
  { description: 'A list of messages in the session.' },
)

export const CategoryNameSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const MatchedCategoriesSchema = t.Array(CategoryNameSchema, { minItems: 0, maxItems: 150 })

export const PointOfInterestSchema = t.Object(
  {
    BeginOffsetMillis: t.Intersect([OffsetMillisSchema, t.Unknown()]),
    EndOffsetMillis: t.Intersect([OffsetMillisSchema, t.Unknown()]),
  },
  { description: 'The section of the contact audio where that category rule was detected.' },
)

export const PointsOfInterestSchema = t.Array(PointOfInterestSchema, { minItems: 0, maxItems: 20 })

export const CategoryDetailsSchema = t.Object(
  { PointsOfInterest: t.Intersect([PointsOfInterestSchema, t.Unknown()]) },
  { description: 'Provides information about the category rule that was matched.' },
)

export const MatchedDetailsSchema = t.Record(t.String(), CategoryDetailsSchema, {
  minProperties: 0,
  maxProperties: 150,
})

export const CategoriesSchema = t.Object(
  {
    MatchedCategories: t.Intersect([MatchedCategoriesSchema, t.Unknown()]),
    MatchedDetails: t.Intersect([MatchedDetailsSchema, t.Unknown()]),
  },
  {
    description:
      'Provides the category rules that are used to automatically categorize contacts based on uttered keywords and phrases.',
  },
)

export const RealtimeContactAnalysisSegmentSchema = t.Object(
  {
    Transcript: t.Optional(t.Intersect([TranscriptSchema, t.Unknown()])),
    Categories: t.Optional(t.Intersect([CategoriesSchema, t.Unknown()])),
  },
  { description: 'An analyzed segment for a real-time analysis session.' },
)

export const RealtimeContactAnalysisSegmentsSchema = t.Array(RealtimeContactAnalysisSegmentSchema, {
  minItems: 0,
  maxItems: 100,
})

export const NextTokenSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 131070 })

export const ListRealtimeContactAnalysisSegmentsResponseSchema = t.Object({
  Segments: t.Intersect([RealtimeContactAnalysisSegmentsSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const InvalidRequestExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ContactIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const InstanceIdSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 256 })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListRealtimeContactAnalysisSegmentsRequestSchema = t.Object(
  {
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
    ContactId: t.Intersect([ContactIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListRealtimeContactAnalysisSegmentsRequest' },
)
