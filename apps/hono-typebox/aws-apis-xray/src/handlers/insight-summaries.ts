import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InsightStateSchema } from '../components'

export const insightSummariesHandler = new Hono().post(
  '/InsightSummaries',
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
      States: Type.Optional(
        Type.Array(InsightStateSchema, {
          minItems: 0,
          maxItems: 1,
          description: 'The list of insight states. ',
        }),
      ),
      GroupARN: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 400,
          description:
            "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
        }),
      ),
      GroupName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 32,
          description: "The name of the group. Required if the GroupARN isn't provided.",
        }),
      ),
      StartTime: Type.String({
        format: 'date-time',
        description:
          "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
      }),
      EndTime: Type.String({
        format: 'date-time',
        description:
          "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
      }),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description: 'The maximum number of results to display.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({ minLength: 1, maxLength: 2000, description: 'Pagination token.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
