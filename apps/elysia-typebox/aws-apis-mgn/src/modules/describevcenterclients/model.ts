import { t, type UnwrapSchema } from 'elysia'

export const DescribevcenterclientsModel = {
  DescribeVcenterClientsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String({ minLength: 0, maxLength: 2048 })),
  }),
  DescribeVcenterClientsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DescribevcenterclientsModel = {
  [k in keyof typeof DescribevcenterclientsModel]: UnwrapSchema<
    (typeof DescribevcenterclientsModel)[k]
  >
}
