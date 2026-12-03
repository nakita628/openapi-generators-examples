import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TranscriptIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TranscriptId = typeof TranscriptIdSchema.infer

export const ParticipantIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParticipantId = typeof ParticipantIdSchema.infer

export const ParticipantRoleSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ParticipantRole = typeof ParticipantRoleSchema.infer

export const TranscriptContentSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type TranscriptContent = typeof TranscriptContentSchema.infer

export const OffsetMillisSchema = type('number.integer >= 0')

export type OffsetMillis = typeof OffsetMillisSchema.infer

export const SentimentValueSchema = type("'POSITIVE' | 'NEUTRAL' | 'NEGATIVE'")

export type SentimentValue = typeof SentimentValueSchema.infer

export const CharacterOffsetSchema = type('number.integer >= 0')

export type CharacterOffset = typeof CharacterOffsetSchema.infer

export const CharacterOffsetsSchema = type({
  BeginOffsetChar: type(CharacterOffsetSchema).and(
    type('unknown').describe('The beginning of the issue.'),
  ),
  EndOffsetChar: type(CharacterOffsetSchema).and(type('unknown').describe('The end of the issue.')),
}).describe('For characters that were detected as issues, where they occur in the transcript.')

export type CharacterOffsets = typeof CharacterOffsetsSchema.infer

export const IssueDetectedSchema = type({
  CharacterOffsets: type(CharacterOffsetsSchema).and(
    type('unknown').describe('The offset for when the issue was detected in the segment.'),
  ),
}).describe(
  'Potential issues that are detected based on an artificial intelligence analysis of each turn in the conversation.',
)

export type IssueDetected = typeof IssueDetectedSchema.infer

export const IssuesDetectedSchema = type(type(IssueDetectedSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type IssuesDetected = typeof IssuesDetectedSchema.infer

export const TranscriptSchema = type({
  Id: type(TranscriptIdSchema).and(type('unknown').describe('The identifier of the transcript.')),
  ParticipantId: type(ParticipantIdSchema).and(
    type('unknown').describe('The identifier of the participant.'),
  ),
  ParticipantRole: type(ParticipantRoleSchema).and(
    type('unknown').describe(
      'The role of participant. For example, is it a customer, agent, or system.',
    ),
  ),
  Content: type(TranscriptContentSchema).and(
    type('unknown').describe('The content of the transcript.'),
  ),
  BeginOffsetMillis: type(OffsetMillisSchema).and(
    type('unknown').describe('The beginning offset in the contact for this transcript.'),
  ),
  EndOffsetMillis: type(OffsetMillisSchema).and(
    type('unknown').describe('The end offset in the contact for this transcript.'),
  ),
  Sentiment: type(SentimentValueSchema).and(
    type('unknown').describe('The sentiment of the detected for this piece of transcript.'),
  ),
  'IssuesDetected?': type(IssuesDetectedSchema).and(
    type('unknown').describe('List of positions where issues were detected on the transcript.'),
  ),
}).describe('A list of messages in the session.')

export type Transcript = typeof TranscriptSchema.infer

export const CategoryNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CategoryName = typeof CategoryNameSchema.infer

export const MatchedCategoriesSchema = type(type(CategoryNameSchema).array()).and(
  type('0 <= unknown[] <= 150'),
)

export type MatchedCategories = typeof MatchedCategoriesSchema.infer

export const PointOfInterestSchema = type({
  BeginOffsetMillis: type(OffsetMillisSchema).and(
    type('unknown').describe(
      'The beginning offset in milliseconds where the category rule was detected.',
    ),
  ),
  EndOffsetMillis: type(OffsetMillisSchema).and(
    type('unknown').describe(
      'The ending offset in milliseconds where the category rule was detected.',
    ),
  ),
}).describe('The section of the contact audio where that category rule was detected.')

export type PointOfInterest = typeof PointOfInterestSchema.infer

export const PointsOfInterestSchema = type(type(PointOfInterestSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type PointsOfInterest = typeof PointsOfInterestSchema.infer

export const CategoryDetailsSchema = type({
  PointsOfInterest: type(PointsOfInterestSchema).and(
    type('unknown').describe('The section of audio where the category rule was detected.'),
  ),
}).describe('Provides information about the category rule that was matched.')

export type CategoryDetails = typeof CategoryDetailsSchema.infer

export const MatchedDetailsSchema = type({ '[string]': CategoryDetailsSchema })

export type MatchedDetails = typeof MatchedDetailsSchema.infer

export const CategoriesSchema = type({
  MatchedCategories: type(MatchedCategoriesSchema).and(
    type('unknown').describe('The category rules that have been matched in the analyzed segment.'),
  ),
  MatchedDetails: type(MatchedDetailsSchema).and(
    type('unknown').describe(
      'The category rule that was matched and when it occurred in the transcript.',
    ),
  ),
}).describe(
  'Provides the category rules that are used to automatically categorize contacts based on uttered keywords and phrases.',
)

export type Categories = typeof CategoriesSchema.infer

export const RealtimeContactAnalysisSegmentSchema = type({
  'Transcript?': type(TranscriptSchema).and(type('unknown').describe('The analyzed transcript.')),
  'Categories?': type(CategoriesSchema).and(
    type('unknown').describe('The matched category rules.'),
  ),
}).describe('An analyzed segment for a real-time analysis session.')

export type RealtimeContactAnalysisSegment = typeof RealtimeContactAnalysisSegmentSchema.infer

export const RealtimeContactAnalysisSegmentsSchema = type(
  type(RealtimeContactAnalysisSegmentSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type RealtimeContactAnalysisSegments = typeof RealtimeContactAnalysisSegmentsSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131070 || ctx.mustBe('at most 131070 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListRealtimeContactAnalysisSegmentsResponseSchema = type({
  Segments: type(RealtimeContactAnalysisSegmentsSchema).and(
    type('unknown').describe('An analyzed transcript or category.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p>If there are additional results, this is the token for the next set of results. If response includes <code>nextToken</code> there are two possible scenarios:</p> <ul> <li> <p>There are more segments so another call is required to get them.</p> </li> <li> <p>There are no more segments at this time, but more may be available later (real-time analysis is in progress) so the client should call the operation again to get new segments.</p> </li> </ul> <p>If response does not include <code>nextToken</code>, the analysis is completed (successfully or failed) and there are no more segments to retrieve.</p>',
    ),
  ),
})

export type ListRealtimeContactAnalysisSegmentsResponse =
  typeof ListRealtimeContactAnalysisSegmentsResponseSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ContactIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ContactId = typeof ContactIdSchema.infer

export const InstanceIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type InstanceId = typeof InstanceIdSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListRealtimeContactAnalysisSegmentsRequestSchema = type({
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe('The identifier of the Amazon Connect instance.'),
  ),
  ContactId: type(ContactIdSchema).and(type('unknown').describe('The identifier of the contact.')),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximimum number of results to return per page.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
    ),
  ),
})

export type ListRealtimeContactAnalysisSegmentsRequest =
  typeof ListRealtimeContactAnalysisSegmentsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postRealtimeContactAnalysisAnalysisSegmentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      InstanceId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The identifier of the Amazon Connect instance.'),
      ContactId: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The identifier of the contact.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximimum number of results to return per page.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 131070 || ctx.mustBe('at most 131070 characters'),
        )
        .describe(
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListRealtimeContactAnalysisSegmentsResponseSchema['~standard'] },
})
