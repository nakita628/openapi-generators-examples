import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const insightImpactGraphHandler = new Hono().post(
  '/InsightImpactGraph',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      InsightId: Type.String({
        pattern:
          '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}',
        description:
          "The insight's unique identifier. Use the GetInsightSummaries action to retrieve an InsightId.",
      }),
      StartTime: Type.String({
        format: 'date-time',
        description:
          "The estimated start time of the insight, in Unix time seconds. The StartTime is inclusive of the value provided and can't be more than 30 days old.",
      }),
      EndTime: Type.String({
        format: 'date-time',
        description:
          "The estimated end time of the insight, in Unix time seconds. The EndTime is exclusive of the value provided. The time range between the start time and end time can't be more than six hours. ",
      }),
      NextToken: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 2000,
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
