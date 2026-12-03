import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ComparisonOperatorSchema, StreamNameSchema } from '../components'

export const listStreamsHandler = new Hono().post(
  '/listStreams',
  sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
          v.description(
            'The maximum number of streams to return in the response. The default is 10,000.',
          ),
        ),
        NextToken: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]*/), v.minCodePoints(0), v.maxCodePoints(512)),
          v.description(
            'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
          ),
        ),
        StreamNameCondition: v.pipe(
          v.partial(
            v.object({
              ComparisonOperator: v.intersect([
                ComparisonOperatorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                  ),
                ),
              ]),
              ComparisonValue: v.intersect([
                StreamNameSchema,
                v.pipe(v.any(), v.description('A value to compare.')),
              ]),
            }),
          ),
          v.description(
            'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
