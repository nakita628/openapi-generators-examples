import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ComparisonOperatorSchema, StreamNameSchema } from '../components'

export const listStreamsHandler = new Hono().post(
  '/listStreams',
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
      MaxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 10000,
          description:
            'The maximum number of streams to return in the response. The default is 10,000.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9+/=]*',
          minLength: 0,
          maxLength: 512,
          description:
            'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
        }),
      ),
      StreamNameCondition: Type.Optional(
        Type.Object(
          {
            ComparisonOperator: Type.Optional(
              Type.Intersect([
                ComparisonOperatorSchema,
                Type.Any({
                  description:
                    'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
                }),
              ]),
            ),
            ComparisonValue: Type.Optional(
              Type.Intersect([StreamNameSchema, Type.Any({ description: 'A value to compare.' })]),
            ),
          },
          {
            description:
              'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
