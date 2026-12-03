import { t, type UnwrapSchema } from 'elysia'

export const SyncModel = {
  SyncResourceParams: t.Object({
    resourceType: t.UnionEnum(['CFN_STACK', 'RESOURCE_TAG_VALUE'], { default: undefined }),
    resource: t.String({ pattern: '\\S+', minLength: 1, maxLength: 256 }),
  }),
  SyncResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }
