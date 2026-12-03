import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ComparisonOperatorSchema, StreamNameSchema } from '../components'

export const listStreamsHandler = new Hono().post(
  '/listStreams',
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
            'The maximum number of streams to return in the response. The default is 10,000.',
        })
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/[a-zA-Z0-9+\/=]*/)
        .min(0)
        .max(512)
        .meta({
          description:
            'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
        })
        .exactOptional(),
      StreamNameCondition: z
        .object({
          ComparisonOperator: z
            .intersection(
              ComparisonOperatorSchema,
              z
                .any()
                .meta({
                  description:
                    'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                }),
            )
            .exactOptional(),
          ComparisonValue: z
            .intersection(StreamNameSchema, z.any().meta({ description: 'A value to compare.' }))
            .exactOptional(),
        })
        .meta({
          description:
            'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
