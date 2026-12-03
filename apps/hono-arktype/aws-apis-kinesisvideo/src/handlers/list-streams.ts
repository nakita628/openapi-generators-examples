import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ComparisonOperatorSchema, StreamNameSchema } from '../components'

export const listStreamsHandler = new Hono().post(
  '/listStreams',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      'MaxResults?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'The maximum number of streams to return in the response. The default is 10,000.',
      ),
      'NextToken?': type('string')
        .and(/[a-zA-Z0-9+\/=]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
        ),
      'StreamNameCondition?': type({
        'ComparisonOperator?': type(ComparisonOperatorSchema).and(
          type('unknown').describe(
            'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
          ),
        ),
        'ComparisonValue?': type(StreamNameSchema).and(
          type('unknown').describe('A value to compare.'),
        ),
      }).describe(
        'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
