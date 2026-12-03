import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrolModel = {
  CreateHomeRegionControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSMigrationHubMultiAccountService.CreateHomeRegionControl'),
  }),
} as const

export type XAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrolModel = {
  [
    k in keyof typeof XAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrolModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwsmigrationhubmultiaccountserviceCreatehomeregioncontrolModel)[k]
  >
}
