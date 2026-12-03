import { t, type UnwrapSchema } from 'elysia'

export const EndpointModel = {
  GetEndpointQuery: t.Object({
    thingArn: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    certificateArn: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
  }),
  GetEndpointHeaders: t.Object({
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
