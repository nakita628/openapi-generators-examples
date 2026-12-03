import { t, type UnwrapSchema } from 'elysia'

export const AddonsModel = {
  DescribeAddonConfigurationQuery: t.Object({ addonName: t.String(), addonVersion: t.String() }),
  DescribeAddonConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAddonVersionsQuery: t.Object({
    kubernetesVersion: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String()),
    addonName: t.Optional(t.String()),
    types: t.Optional(t.Array(t.String())),
    publishers: t.Optional(t.Array(t.String())),
    owners: t.Optional(t.Array(t.String())),
  }),
  DescribeAddonVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AddonsModel = { [k in keyof typeof AddonsModel]: UnwrapSchema<(typeof AddonsModel)[k]> }
