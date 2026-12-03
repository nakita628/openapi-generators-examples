import { t } from 'elysia'
import { BuildStatusSchema, TemplateBuildStatusSchema } from './schemas'

export const ClusterIDParamsSchema = t.String({ format: 'uuid' })

export const RigIDParamsSchema = t.String()

export const TemplateIDParamsSchema = t.String()

export const BuildIDParamsSchema = t.String()

export const SandboxIDParamsSchema = t.String()

export const TeamIDParamsSchema = t.String()

export const NodeIDParamsSchema = t.String()

export const ApiKeyIDParamsSchema = t.String()

export const AliasIDParamsSchema = t.String({ format: 'uuid' })

export const SnapshotIDParamsSchema = t.String({
  description: 'Identifier of the snapshot (template ID)',
})

export const TagParamsSchema = t.String({ description: 'Tag name' })

export const TagQueryParamsSchema = t.String({ minLength: 1 })

export const TagAssignmentLimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 25,
  default: 6,
})

export const TagGroupsLimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 25,
})

export const TagGroupsCursorParamsSchema = t.String()

export const TagGroupsSearchParamsSchema = t.String({ pattern: '^[a-z0-9._-]*$', maxLength: 64 })

export const TagGroupsSortParamsSchema = t.UnionEnum(
  ['latest_desc', 'latest_asc', 'name_asc', 'name_desc'],
  { default: 'latest_desc' },
)

export const TagAssignmentsLimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 50,
})

export const TagAssignmentsCursorParamsSchema = t.String()

export const PaginationLimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 100,
})

export const PaginationNextTokenParamsSchema = t.String()

export const TemplatesSearchParamsSchema = t.String({ maxLength: 256 })

export const TemplatesSortParamsSchema = t.UnionEnum(
  ['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'],
  { default: 'created_at_desc' },
)

export const TemplatesPublicParamsSchema = t.Boolean()

export const TemplatesCursorParamsSchema = t.String()

export const TemplatesLimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 50,
})

export const BuildIDOrTemplateParamsSchema = t.String()

export const BuildStatusesParamsSchema = t.Array(BuildStatusSchema)

export const TemplateBuildStatusesParamsSchema = t.Array(TemplateBuildStatusSchema, {
  uniqueItems: true,
})

export const TemplateBuildTagsParamsSchema = t.Array(t.String(), { maxItems: 100 })

export const BuildsCursorParamsSchema = t.String()

export const BuildsLimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 50,
})

export const BuildIDsParamsSchema = t.Array(t.String({ format: 'uuid' }), { maxItems: 100 })

export const VolumeIDParamsSchema = t.String()

export const SecretIDParamsSchema = t.String({
  description: 'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
})

export const WebhookIDParamsSchema = t.String({ format: 'uuid' })

export const IdempotencyKeyParamsSchema = t.String({
  pattern: '^[a-z0-9-]+$',
  minLength: 1,
  maxLength: 255,
})
