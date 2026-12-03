import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  InsightIdSchema,
  EventTimeRangeSchema,
  EventClassSchema,
  EventSourceSchema,
  EventDataSourceSchema,
  ResourceCollectionSchema,
} from '../components'

export const eventsHandler = new Hono().post(
  '/events',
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
      Filters: Type.Object(
        {
          InsightId: Type.Optional(
            Type.Intersect([
              InsightIdSchema,
              Type.Any({
                description:
                  ' An ID of an insight that is related to the events you want to filter for. ',
              }),
            ]),
          ),
          EventTimeRange: Type.Optional(
            Type.Intersect([
              EventTimeRangeSchema,
              Type.Any({
                description:
                  ' A time range during which you want the filtered events to have occurred. ',
              }),
            ]),
          ),
          EventClass: Type.Optional(
            Type.Intersect([
              EventClassSchema,
              Type.Any({
                description:
                  ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
              }),
            ]),
          ),
          EventSource: Type.Optional(
            Type.Intersect([
              EventSourceSchema,
              Type.Any({
                description:
                  ' The Amazon Web Services source that emitted the events you want to filter for. ',
              }),
            ]),
          ),
          DataSource: Type.Optional(
            Type.Intersect([
              EventDataSourceSchema,
              Type.Any({
                description:
                  ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
              }),
            ]),
          ),
          ResourceCollection: Type.Optional(ResourceCollectionSchema),
        },
        {
          description:
            ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        },
      ),
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 200,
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
