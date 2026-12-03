import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkmailserviceCreateavailabilityconfigurationModel = {
  CreateAvailabilityConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkMailService.CreateAvailabilityConfiguration'),
  }),
} as const

export type XAmzTargetWorkmailserviceCreateavailabilityconfigurationModel = {
  [k in keyof typeof XAmzTargetWorkmailserviceCreateavailabilityconfigurationModel]: UnwrapSchema<
    (typeof XAmzTargetWorkmailserviceCreateavailabilityconfigurationModel)[k]
  >
}
