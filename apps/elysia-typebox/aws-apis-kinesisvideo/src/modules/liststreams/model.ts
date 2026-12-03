import { t, type UnwrapSchema } from 'elysia'
import { ComparisonOperatorSchema, StreamNameSchema } from '../../components/schemas'

export const ListstreamsModel = {
  ListStreamsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListStreamsBody: t.Object({
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description:
          'The maximum number of streams to return in the response. The default is 10,000.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9+/=]*',
        minLength: 0,
        maxLength: 512,
        description:
          'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
      }),
    ),
    StreamNameCondition: t.Optional(
      t.Object(
        {
          ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
          ComparisonValue: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
        },
      ),
    ),
  }),
} as const

export type ListstreamsModel = {
  [k in keyof typeof ListstreamsModel]: UnwrapSchema<(typeof ListstreamsModel)[k]>
}
