import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ComparisonOperatorSchema, ChannelNameSchema } from '../components'

export const listSignalingChannelsHandler = new Hono().post(
  '/listSignalingChannels',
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
            'The maximum number of channels to return in the response. The default is 500.',
        }),
      ),
      NextToken: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9+/=]*',
          minLength: 0,
          maxLength: 512,
          description:
            'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
        }),
      ),
      ChannelNameCondition: Type.Optional(
        Type.Object(
          {
            ComparisonOperator: Type.Optional(
              Type.Intersect([
                ComparisonOperatorSchema,
                Type.Any({
                  description:
                    'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
                }),
              ]),
            ),
            ComparisonValue: Type.Optional(
              Type.Intersect([ChannelNameSchema, Type.Any({ description: 'A value to compare.' })]),
            ),
          },
          {
            description:
              'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
