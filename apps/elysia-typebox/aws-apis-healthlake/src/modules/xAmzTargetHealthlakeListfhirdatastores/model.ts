import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetHealthlakeListfhirdatastoresModel = {
  ListFHIRDatastoresQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListFHIRDatastoresHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('HealthLake.ListFHIRDatastores'),
  }),
} as const

export type XAmzTargetHealthlakeListfhirdatastoresModel = {
  [k in keyof typeof XAmzTargetHealthlakeListfhirdatastoresModel]: UnwrapSchema<
    (typeof XAmzTargetHealthlakeListfhirdatastoresModel)[k]
  >
}
