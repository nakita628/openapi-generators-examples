import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const insightEventsHandler = new Hono().post(
  '/InsightEvents',
  tbValidator(
    'query',
    Type.Object({
      MaxResults: Type.Optional(Type.String()),
      NextToken: Type.Optional(Type.String()),
    }),
  ),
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
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 50,
          description: 'Used to retrieve at most the specified value of events.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 2000,
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of events. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
