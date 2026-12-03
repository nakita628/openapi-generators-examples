import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ComparisonOperatorSchema, ChannelNameSchema } from '../components'

export const listSignalingChannelsHandler = new Hono().post(
  '/listSignalingChannels',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      MaxResults: z
        .int()
        .min(1)
        .max(10000)
        .meta({
          description:
            'The maximum number of channels to return in the response. The default is 500.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/[a-zA-Z0-9+\/=]*/)
        .min(0)
        .max(512)
        .meta({
          description:
            'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
        })
        .exactOptional(),
      ChannelNameCondition: z
        .object({
          ComparisonOperator: z
            .intersection(
              ComparisonOperatorSchema,
              z
                .any()
                .meta({
                  description:
                    'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                }),
            )
            .exactOptional(),
          ComparisonValue: z
            .intersection(ChannelNameSchema, z.any().meta({ description: 'A value to compare.' }))
            .exactOptional(),
        })
        .meta({
          description:
            'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
