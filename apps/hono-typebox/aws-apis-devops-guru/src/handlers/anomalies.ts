import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TimestampSchema, ServiceCollectionSchema } from '../components'

export const anomaliesHandler = new Hono()
  .get(
    '/anomalies/:Id',
    tbValidator(
      'param',
      Type.Object({ Id: Type.String({ pattern: '^[\\w~.-]*$', minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        AccountId: Type.Optional(
          Type.String({ pattern: '^\\d{12}$', minLength: 12, maxLength: 12 }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anomalies/insight/:InsightId',
    tbValidator(
      'param',
      Type.Object({
        InsightId: Type.String({ pattern: '^[\\w-]*$', minLength: 1, maxLength: 100 }),
      }),
    ),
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
        StartTimeRange: Type.Optional(
          Type.Object(
            {
              FromTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({ description: ' The start time of the time range. ' }),
                ]),
              ),
              ToTime: Type.Optional(
                Type.Intersect([
                  TimestampSchema,
                  Type.Any({ description: ' The end time of the time range. ' }),
                ]),
              ),
            },
            {
              description:
                ' A time range used to specify when the behavior of an insight or anomaly started. ',
            },
          ),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 500,
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
        AccountId: Type.Optional(
          Type.String({
            pattern: '^\\d{12}$',
            minLength: 12,
            maxLength: 12,
            description: 'The ID of the Amazon Web Services account. ',
          }),
        ),
        Filters: Type.Optional(
          Type.Object(
            { ServiceCollection: Type.Optional(ServiceCollectionSchema) },
            {
              description: ' Specifies one or more service names that are used to list anomalies. ',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
