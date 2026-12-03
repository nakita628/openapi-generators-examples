import { t } from 'elysia'

export const AppIdParamsSchema = t.String({ default: '{{appId}}' })

export const AppIdUrlParamsSchema = t.String({ default: '{{appId}}' })

export const QueryIdParamsSchema = t.String()

export const RowIdParamsSchema = t.String()

export const TableIdParamsSchema = t.String()

export const UserIdParamsSchema = t.String()

export const ViewIdParamsSchema = t.String()

export const WorkspaceIdParamsSchema = t.String({ default: '{{workspaceId}}' })
