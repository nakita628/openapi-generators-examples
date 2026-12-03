import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const TranscriptIdSchema = Type.String({
  ref: 'TranscriptId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type TranscriptId = Static<typeof TranscriptIdSchema>

export const ParticipantIdSchema = Type.String({
  ref: 'ParticipantId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type ParticipantId = Static<typeof ParticipantIdSchema>

export const ParticipantRoleSchema = Type.String({
  ref: 'ParticipantRole',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type ParticipantRole = Static<typeof ParticipantRoleSchema>

export const TranscriptContentSchema = Type.String({
  ref: 'TranscriptContent',
  pattern: '.*\\S.*',
  minLength: 1,
})

export type TranscriptContent = Static<typeof TranscriptContentSchema>

export const OffsetMillisSchema = Type.Integer({ ref: 'OffsetMillis', minimum: 0 })

export type OffsetMillis = Static<typeof OffsetMillisSchema>

export const SentimentValueSchema = Type.Union(
  [Type.Literal('POSITIVE'), Type.Literal('NEUTRAL'), Type.Literal('NEGATIVE')],
  { ref: 'SentimentValue' },
)

export type SentimentValue = Static<typeof SentimentValueSchema>

export const CharacterOffsetSchema = Type.Integer({ ref: 'CharacterOffset', minimum: 0 })

export type CharacterOffset = Static<typeof CharacterOffsetSchema>

export const CharacterOffsetsSchema = Type.Object(
  {
    BeginOffsetChar: Type.Intersect([
      CharacterOffsetSchema,
      Type.Any({ description: 'The beginning of the issue.' }),
    ]),
    EndOffsetChar: Type.Intersect([
      CharacterOffsetSchema,
      Type.Any({ description: 'The end of the issue.' }),
    ]),
  },
  {
    ref: 'CharacterOffsets',
    description: 'For characters that were detected as issues, where they occur in the transcript.',
  },
)

export type CharacterOffsets = Static<typeof CharacterOffsetsSchema>

export const IssueDetectedSchema = Type.Object(
  {
    CharacterOffsets: Type.Intersect([
      CharacterOffsetsSchema,
      Type.Any({ description: 'The offset for when the issue was detected in the segment.' }),
    ]),
  },
  {
    ref: 'IssueDetected',
    description:
      'Potential issues that are detected based on an artificial intelligence analysis of each turn in the conversation.',
  },
)

export type IssueDetected = Static<typeof IssueDetectedSchema>

export const IssuesDetectedSchema = Type.Array(IssueDetectedSchema, {
  ref: 'IssuesDetected',
  minItems: 0,
  maxItems: 20,
})

export type IssuesDetected = Static<typeof IssuesDetectedSchema>

export const TranscriptSchema = Type.Object(
  {
    Id: Type.Intersect([
      TranscriptIdSchema,
      Type.Any({ description: 'The identifier of the transcript.' }),
    ]),
    ParticipantId: Type.Intersect([
      ParticipantIdSchema,
      Type.Any({ description: 'The identifier of the participant.' }),
    ]),
    ParticipantRole: Type.Intersect([
      ParticipantRoleSchema,
      Type.Any({
        description: 'The role of participant. For example, is it a customer, agent, or system.',
      }),
    ]),
    Content: Type.Intersect([
      TranscriptContentSchema,
      Type.Any({ description: 'The content of the transcript.' }),
    ]),
    BeginOffsetMillis: Type.Intersect([
      OffsetMillisSchema,
      Type.Any({ description: 'The beginning offset in the contact for this transcript.' }),
    ]),
    EndOffsetMillis: Type.Intersect([
      OffsetMillisSchema,
      Type.Any({ description: 'The end offset in the contact for this transcript.' }),
    ]),
    Sentiment: Type.Intersect([
      SentimentValueSchema,
      Type.Any({ description: 'The sentiment of the detected for this piece of transcript.' }),
    ]),
    IssuesDetected: Type.Optional(
      Type.Intersect([
        IssuesDetectedSchema,
        Type.Any({
          description: 'List of positions where issues were detected on the transcript.',
        }),
      ]),
    ),
  },
  { ref: 'Transcript', description: 'A list of messages in the session.' },
)

export type Transcript = Static<typeof TranscriptSchema>

export const CategoryNameSchema = Type.String({
  ref: 'CategoryName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type CategoryName = Static<typeof CategoryNameSchema>

export const MatchedCategoriesSchema = Type.Array(CategoryNameSchema, {
  ref: 'MatchedCategories',
  minItems: 0,
  maxItems: 150,
})

export type MatchedCategories = Static<typeof MatchedCategoriesSchema>

export const PointOfInterestSchema = Type.Object(
  {
    BeginOffsetMillis: Type.Intersect([
      OffsetMillisSchema,
      Type.Any({
        description: 'The beginning offset in milliseconds where the category rule was detected.',
      }),
    ]),
    EndOffsetMillis: Type.Intersect([
      OffsetMillisSchema,
      Type.Any({
        description: 'The ending offset in milliseconds where the category rule was detected.',
      }),
    ]),
  },
  {
    ref: 'PointOfInterest',
    description: 'The section of the contact audio where that category rule was detected.',
  },
)

export type PointOfInterest = Static<typeof PointOfInterestSchema>

export const PointsOfInterestSchema = Type.Array(PointOfInterestSchema, {
  ref: 'PointsOfInterest',
  minItems: 0,
  maxItems: 20,
})

export type PointsOfInterest = Static<typeof PointsOfInterestSchema>

export const CategoryDetailsSchema = Type.Object(
  {
    PointsOfInterest: Type.Intersect([
      PointsOfInterestSchema,
      Type.Any({ description: 'The section of audio where the category rule was detected.' }),
    ]),
  },
  {
    ref: 'CategoryDetails',
    description: 'Provides information about the category rule that was matched.',
  },
)

export type CategoryDetails = Static<typeof CategoryDetailsSchema>

export const MatchedDetailsSchema = Type.Record(Type.String(), CategoryDetailsSchema, {
  ref: 'MatchedDetails',
  minProperties: 0,
  maxProperties: 150,
})

export type MatchedDetails = Static<typeof MatchedDetailsSchema>

export const CategoriesSchema = Type.Object(
  {
    MatchedCategories: Type.Intersect([
      MatchedCategoriesSchema,
      Type.Any({
        description: 'The category rules that have been matched in the analyzed segment.',
      }),
    ]),
    MatchedDetails: Type.Intersect([
      MatchedDetailsSchema,
      Type.Any({
        description: 'The category rule that was matched and when it occurred in the transcript.',
      }),
    ]),
  },
  {
    ref: 'Categories',
    description:
      'Provides the category rules that are used to automatically categorize contacts based on uttered keywords and phrases.',
  },
)

export type Categories = Static<typeof CategoriesSchema>

export const RealtimeContactAnalysisSegmentSchema = Type.Object(
  {
    Transcript: Type.Optional(
      Type.Intersect([TranscriptSchema, Type.Any({ description: 'The analyzed transcript.' })]),
    ),
    Categories: Type.Optional(
      Type.Intersect([CategoriesSchema, Type.Any({ description: 'The matched category rules.' })]),
    ),
  },
  {
    ref: 'RealtimeContactAnalysisSegment',
    description: 'An analyzed segment for a real-time analysis session.',
  },
)

export type RealtimeContactAnalysisSegment = Static<typeof RealtimeContactAnalysisSegmentSchema>

export const RealtimeContactAnalysisSegmentsSchema = Type.Array(
  RealtimeContactAnalysisSegmentSchema,
  { ref: 'RealtimeContactAnalysisSegments', minItems: 0, maxItems: 100 },
)

export type RealtimeContactAnalysisSegments = Static<typeof RealtimeContactAnalysisSegmentsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 131070,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListRealtimeContactAnalysisSegmentsResponseSchema = Type.Object(
  {
    Segments: Type.Intersect([
      RealtimeContactAnalysisSegmentsSchema,
      Type.Any({ description: 'An analyzed transcript or category.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p>If there are additional results, this is the token for the next set of results. If response includes <code>nextToken</code> there are two possible scenarios:</p> <ul> <li> <p>There are more segments so another call is required to get them.</p> </li> <li> <p>There are no more segments at this time, but more may be available later (real-time analysis is in progress) so the client should call the operation again to get new segments.</p> </li> </ul> <p>If response does not include <code>nextToken</code>, the analysis is completed (successfully or failed) and there are no more segments to retrieve.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListRealtimeContactAnalysisSegmentsResponse' },
)

export type ListRealtimeContactAnalysisSegmentsResponse = Static<
  typeof ListRealtimeContactAnalysisSegmentsResponseSchema
>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ContactIdSchema = Type.String({
  ref: 'ContactId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type ContactId = Static<typeof ContactIdSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListRealtimeContactAnalysisSegmentsRequestSchema = Type.Object(
  {
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({ description: 'The identifier of the Amazon Connect instance.' }),
    ]),
    ContactId: Type.Intersect([
      ContactIdSchema,
      Type.Any({ description: 'The identifier of the contact.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximimum number of results to return per page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRealtimeContactAnalysisSegmentsRequest' },
)

export type ListRealtimeContactAnalysisSegmentsRequest = Static<
  typeof ListRealtimeContactAnalysisSegmentsRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
