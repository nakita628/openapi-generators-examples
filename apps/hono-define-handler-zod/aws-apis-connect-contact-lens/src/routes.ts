import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TranscriptIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type TranscriptId = z.infer<typeof TranscriptIdSchema>

export const ParticipantIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type ParticipantId = z.infer<typeof ParticipantIdSchema>

export const ParticipantRoleSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type ParticipantRole = z.infer<typeof ParticipantRoleSchema>

export const TranscriptContentSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)

export type TranscriptContent = z.infer<typeof TranscriptContentSchema>

export const OffsetMillisSchema = z.int().min(0)

export type OffsetMillis = z.infer<typeof OffsetMillisSchema>

export const SentimentValueSchema = z.enum(['POSITIVE', 'NEUTRAL', 'NEGATIVE'])

export type SentimentValue = z.infer<typeof SentimentValueSchema>

export const CharacterOffsetSchema = z.int().min(0)

export type CharacterOffset = z.infer<typeof CharacterOffsetSchema>

export const CharacterOffsetsSchema = z
  .object({
    BeginOffsetChar: z.intersection(
      CharacterOffsetSchema,
      z.any().meta({ description: 'The beginning of the issue.' }),
    ),
    EndOffsetChar: z.intersection(
      CharacterOffsetSchema,
      z.any().meta({ description: 'The end of the issue.' }),
    ),
  })
  .meta({
    description: 'For characters that were detected as issues, where they occur in the transcript.',
  })

export type CharacterOffsets = z.infer<typeof CharacterOffsetsSchema>

export const IssueDetectedSchema = z
  .object({
    CharacterOffsets: z.intersection(
      CharacterOffsetsSchema,
      z.any().meta({ description: 'The offset for when the issue was detected in the segment.' }),
    ),
  })
  .meta({
    description:
      'Potential issues that are detected based on an artificial intelligence analysis of each turn in the conversation.',
  })

export type IssueDetected = z.infer<typeof IssueDetectedSchema>

export const IssuesDetectedSchema = z.array(IssueDetectedSchema).min(0).max(20)

export type IssuesDetected = z.infer<typeof IssuesDetectedSchema>

export const TranscriptSchema = z
  .object({
    Id: z.intersection(
      TranscriptIdSchema,
      z.any().meta({ description: 'The identifier of the transcript.' }),
    ),
    ParticipantId: z.intersection(
      ParticipantIdSchema,
      z.any().meta({ description: 'The identifier of the participant.' }),
    ),
    ParticipantRole: z.intersection(
      ParticipantRoleSchema,
      z
        .any()
        .meta({
          description: 'The role of participant. For example, is it a customer, agent, or system.',
        }),
    ),
    Content: z.intersection(
      TranscriptContentSchema,
      z.any().meta({ description: 'The content of the transcript.' }),
    ),
    BeginOffsetMillis: z.intersection(
      OffsetMillisSchema,
      z.any().meta({ description: 'The beginning offset in the contact for this transcript.' }),
    ),
    EndOffsetMillis: z.intersection(
      OffsetMillisSchema,
      z.any().meta({ description: 'The end offset in the contact for this transcript.' }),
    ),
    Sentiment: z.intersection(
      SentimentValueSchema,
      z.any().meta({ description: 'The sentiment of the detected for this piece of transcript.' }),
    ),
    IssuesDetected: z
      .intersection(
        IssuesDetectedSchema,
        z
          .any()
          .meta({ description: 'List of positions where issues were detected on the transcript.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of messages in the session.' })

export type Transcript = z.infer<typeof TranscriptSchema>

export const CategoryNameSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type CategoryName = z.infer<typeof CategoryNameSchema>

export const MatchedCategoriesSchema = z.array(CategoryNameSchema).min(0).max(150)

export type MatchedCategories = z.infer<typeof MatchedCategoriesSchema>

export const PointOfInterestSchema = z
  .object({
    BeginOffsetMillis: z.intersection(
      OffsetMillisSchema,
      z
        .any()
        .meta({
          description: 'The beginning offset in milliseconds where the category rule was detected.',
        }),
    ),
    EndOffsetMillis: z.intersection(
      OffsetMillisSchema,
      z
        .any()
        .meta({
          description: 'The ending offset in milliseconds where the category rule was detected.',
        }),
    ),
  })
  .meta({ description: 'The section of the contact audio where that category rule was detected.' })

export type PointOfInterest = z.infer<typeof PointOfInterestSchema>

export const PointsOfInterestSchema = z.array(PointOfInterestSchema).min(0).max(20)

export type PointsOfInterest = z.infer<typeof PointsOfInterestSchema>

export const CategoryDetailsSchema = z
  .object({
    PointsOfInterest: z.intersection(
      PointsOfInterestSchema,
      z.any().meta({ description: 'The section of audio where the category rule was detected.' }),
    ),
  })
  .meta({ description: 'Provides information about the category rule that was matched.' })

export type CategoryDetails = z.infer<typeof CategoryDetailsSchema>

export const MatchedDetailsSchema = z.record(z.string(), CategoryDetailsSchema)

export type MatchedDetails = z.infer<typeof MatchedDetailsSchema>

export const CategoriesSchema = z
  .object({
    MatchedCategories: z.intersection(
      MatchedCategoriesSchema,
      z
        .any()
        .meta({
          description: 'The category rules that have been matched in the analyzed segment.',
        }),
    ),
    MatchedDetails: z.intersection(
      MatchedDetailsSchema,
      z
        .any()
        .meta({
          description: 'The category rule that was matched and when it occurred in the transcript.',
        }),
    ),
  })
  .meta({
    description:
      'Provides the category rules that are used to automatically categorize contacts based on uttered keywords and phrases.',
  })

export type Categories = z.infer<typeof CategoriesSchema>

export const RealtimeContactAnalysisSegmentSchema = z
  .object({
    Transcript: z
      .intersection(TranscriptSchema, z.any().meta({ description: 'The analyzed transcript.' }))
      .exactOptional(),
    Categories: z
      .intersection(CategoriesSchema, z.any().meta({ description: 'The matched category rules.' }))
      .exactOptional(),
  })
  .meta({ description: 'An analyzed segment for a real-time analysis session.' })

export type RealtimeContactAnalysisSegment = z.infer<typeof RealtimeContactAnalysisSegmentSchema>

export const RealtimeContactAnalysisSegmentsSchema = z
  .array(RealtimeContactAnalysisSegmentSchema)
  .min(0)
  .max(100)

export type RealtimeContactAnalysisSegments = z.infer<typeof RealtimeContactAnalysisSegmentsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(131070)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListRealtimeContactAnalysisSegmentsResponseSchema = z.object({
  Segments: z.intersection(
    RealtimeContactAnalysisSegmentsSchema,
    z.any().meta({ description: 'An analyzed transcript or category.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If there are additional results, this is the token for the next set of results. If response includes <code>nextToken</code> there are two possible scenarios:</p> <ul> <li> <p>There are more segments so another call is required to get them.</p> </li> <li> <p>There are no more segments at this time, but more may be available later (real-time analysis is in progress) so the client should call the operation again to get new segments.</p> </li> </ul> <p>If response does not include <code>nextToken</code>, the analysis is completed (successfully or failed) and there are no more segments to retrieve.</p>',
        }),
    )
    .exactOptional(),
})

export type ListRealtimeContactAnalysisSegmentsResponse = z.infer<
  typeof ListRealtimeContactAnalysisSegmentsResponseSchema
>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ContactIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type ContactId = z.infer<typeof ContactIdSchema>

export const InstanceIdSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListRealtimeContactAnalysisSegmentsRequestSchema = z.object({
  InstanceId: z.intersection(
    InstanceIdSchema,
    z.any().meta({ description: 'The identifier of the Amazon Connect instance.' }),
  ),
  ContactId: z.intersection(
    ContactIdSchema,
    z.any().meta({ description: 'The identifier of the contact.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximimum number of results to return per page.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListRealtimeContactAnalysisSegmentsRequest = z.infer<
  typeof ListRealtimeContactAnalysisSegmentsRequestSchema
>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postRealtimeContactAnalysisAnalysisSegmentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    InstanceId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(256)
      .meta({ description: 'The identifier of the Amazon Connect instance.' }),
    ContactId: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(256)
      .meta({ description: 'The identifier of the contact.' }),
    MaxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximimum number of results to return per page.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(131070)
      .meta({
        description:
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
      })
      .exactOptional(),
  }),
  response: ListRealtimeContactAnalysisSegmentsResponseSchema,
})
