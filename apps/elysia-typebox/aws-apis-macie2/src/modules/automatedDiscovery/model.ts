import { t, type UnwrapSchema } from 'elysia'

export const AutomatedDiscoveryModel = {
  GetAutomatedDiscoveryConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAutomatedDiscoveryConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAutomatedDiscoveryConfigurationBody: t.Object({
    status: t.UnionEnum(['ENABLED', 'DISABLED'], {
      description:
        'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
      default: undefined,
    }),
  }),
} as const

export type AutomatedDiscoveryModel = {
  [k in keyof typeof AutomatedDiscoveryModel]: UnwrapSchema<(typeof AutomatedDiscoveryModel)[k]>
}
