import { t, type UnwrapSchema } from 'elysia'

export const EndpointModel = {
  DescribeEndpointQuery: t.Object({
    endpointType: t.Optional(t.String({ pattern: '[\\s\\S]*', maxLength: 128 })),
  }),
  DescribeEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type EndpointModel = {
  [k in keyof typeof EndpointModel]: UnwrapSchema<(typeof EndpointModel)[k]>
}
