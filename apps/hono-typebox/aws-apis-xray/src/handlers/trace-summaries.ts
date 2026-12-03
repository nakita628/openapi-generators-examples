import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SamplingStrategyNameSchema, NullableDoubleSchema } from '../components'

export const traceSummariesHandler = new Hono().post(
  '/TraceSummaries',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
      StartTime: Type.String({
        format: 'date-time',
        description: 'The start of the time frame for which to retrieve traces.',
      }),
      EndTime: Type.String({
        format: 'date-time',
        description: 'The end of the time frame for which to retrieve traces.',
      }),
      TimeRangeType: Type.Optional(
        Type.Union([Type.Literal('TraceId'), Type.Literal('Event')], {
          description:
            'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
        }),
      ),
      Sampling: Type.Optional(
        Type.Boolean({
          description:
            'Set to <code>true</code> to get summaries for only a subset of available traces.',
        }),
      ),
      SamplingStrategy: Type.Optional(
        Type.Object(
          {
            Name: Type.Optional(
              Type.Intersect([
                SamplingStrategyNameSchema,
                Type.Any({ description: 'The name of a sampling rule.' }),
              ]),
            ),
            Value: Type.Optional(
              Type.Intersect([
                NullableDoubleSchema,
                Type.Any({ description: 'The value of a sampling rule.' }),
              ]),
            ),
          },
          { description: 'The name and value of a sampling rule to apply to a trace summary.' },
        ),
      ),
      FilterExpression: Type.Optional(
        Type.String({
          description:
            'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          description:
            'Specify the pagination token returned by a previous request to retrieve the next page of results.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
