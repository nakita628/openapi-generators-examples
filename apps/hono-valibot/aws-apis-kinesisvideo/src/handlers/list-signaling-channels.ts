import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ComparisonOperatorSchema, ChannelNameSchema } from '../components'

export const listSignalingChannelsHandler = new Hono().post(
  '/listSignalingChannels',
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
            'The maximum number of channels to return in the response. The default is 500.',
          ),
        ),
        NextToken: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]*/), v.minCodePoints(0), v.maxCodePoints(512)),
          v.description(
            'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
          ),
        ),
        ChannelNameCondition: v.pipe(
          v.partial(
            v.object({
              ComparisonOperator: v.intersect([
                ComparisonOperatorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                  ),
                ),
              ]),
              ComparisonValue: v.intersect([
                ChannelNameSchema,
                v.pipe(v.any(), v.description('A value to compare.')),
              ]),
            }),
          ),
          v.description(
            'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
