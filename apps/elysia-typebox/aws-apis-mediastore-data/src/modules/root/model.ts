import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  GetObjectParams: t.Object({
    Path: t.String({
      pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
      minLength: 1,
      maxLength: 900,
    }),
  }),
  GetObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    range: t.Optional(t.String({ pattern: '^bytes=(?:\\d+\\-\\d*|\\d*\\-\\d+)$' })),
  }),
  PutObjectParams: t.Object({
    Path: t.String({
      pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
      minLength: 1,
      maxLength: 900,
    }),
  }),
  PutObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'content-type': t.Optional(t.String({ pattern: '^[\\w\\-\\/\\.\\+]{1,255}$' })),
    'cache-control': t.Optional(t.String()),
    'x-amz-storage-class': t.Optional(t.Literal('TEMPORAL')),
    'x-amz-upload-availability': t.Optional(
      t.UnionEnum(['STANDARD', 'STREAMING'], { default: undefined }),
    ),
  }),
  PutObjectBody: t.Object({ Body: t.String({ description: 'The bytes to be stored. ' }) }),
  DeleteObjectParams: t.Object({
    Path: t.String({
      pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
      minLength: 1,
      maxLength: 900,
    }),
  }),
  DeleteObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeObjectParams: t.Object({
    Path: t.String({
      pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
      minLength: 1,
      maxLength: 900,
    }),
  }),
  DescribeObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListItemsQuery: t.Object({
    Path: t.Optional(
      t.String({
        pattern: '/?(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}(?:[A-Za-z0-9_\\.\\-\\~]+)?/?',
        minLength: 0,
        maxLength: 900,
      }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
  }),
  ListItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
