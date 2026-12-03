import { t } from 'elysia'

export const D3IdParamsSchema = t.String()

export const FigureIdParamsSchema = t.String()

export const FullParamsSchema = t.Boolean()

export const IdParamsSchema = t.String({ format: 'uuid' })

export const IncludeOutlineParamsSchema = t.Boolean()

export const IncludeRelationshipsParamsSchema = t.Boolean()

export const NonceParamsSchema = t.String({ format: 'uuid' })

export const ObsoleteIdParamsSchema = t.String({ format: 'uuid' })

export const OoxmlAutomationIdParamsSchema = t.String({ format: 'uuid' })

export const PermissiontypeParamsSchema = t.String()

export const RefreshCacheParamsSchema = t.Boolean()

export const ReplaceExistingParamsSchema = t.Boolean()

export const SchemaVersionParamsSchema = t.String()

export const SessionIdParamsSchema = t.String({ format: 'uuid' })

export const StoryCollaboratorUseridParamsSchema = t.String({ format: 'uuid' })

export const ViewIdParamsSchema = t.String({ format: 'uuid' })
