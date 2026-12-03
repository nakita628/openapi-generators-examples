import { t, type UnwrapSchema } from 'elysia'

export const ServiceEndpointModel = {
  GetServiceEndpointQuery: t.Object({
    serviceType: t.Optional(t.UnionEnum(['CUPS', 'LNS'], { default: undefined })),
  }),
  GetServiceEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ServiceEndpointModel = {
  [k in keyof typeof ServiceEndpointModel]: UnwrapSchema<(typeof ServiceEndpointModel)[k]>
}
