import { t, type UnwrapSchema } from 'elysia'
import { StreamHealthSchema } from '../../components/schemas'

export const ListstreamsModel = {
  ListStreamsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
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
    filterBy: t.Optional(
      t.Object(
        { health: t.Optional(t.Intersect([StreamHealthSchema, t.Unknown()])) },
        { description: 'Object specifying the stream attribute on which to filter.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of streams to return. Default: 100.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9+/=_-]*$',
        minLength: 0,
        maxLength: 1024,
        description:
          'The first stream to retrieve. This is used for pagination; see the <code>nextToken</code> response field.',
      }),
    ),
  }),
} as const

export type ListstreamsModel = {
  [k in keyof typeof ListstreamsModel]: UnwrapSchema<(typeof ListstreamsModel)[k]>
}
