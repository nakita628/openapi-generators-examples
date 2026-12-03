import { t, type UnwrapSchema } from 'elysia'
import {
  TemplateSchema,
  TemplateBuildWithTagsSchema,
  TemplateTagSchema,
} from '../../components/schemas'

export const TemplatesModel = {
  getTemplatesByTemplateIDFilesByHashParams: t.Object({
    templateID: t.String(),
    hash: t.String({
      pattern: '^[0-9a-f]{64}$',
      description: 'Hash of the files (lowercase hex SHA-256)',
    }),
  }),
  getTemplatesQuery: t.Object({
    teamID: t.Optional(
      t.String({
        description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
      }),
    ),
  }),
  getTemplatesResponse200: t.Array(TemplateSchema),
  getTemplatesByTemplateIDParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDQuery: t.Object({
    nextToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
  }),
  deleteTemplatesByTemplateIDParams: t.Object({ templateID: t.String() }),
  patchTemplatesByTemplateIDParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDBuildsParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDBuildsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
    statuses: t.Optional(
      t.Array(
        t.UnionEnum(['building', 'waiting', 'ready', 'error'], {
          description: 'Status of the template build',
          default: undefined,
        }),
        { uniqueItems: true },
      ),
    ),
    tags: t.Optional(t.Array(t.String(), { maxItems: 100 })),
  }),
  getTemplatesByTemplateIDBuildsResponse200: t.Array(TemplateBuildWithTagsSchema),
  getTemplatesByTemplateIDBuildsByBuildIDStatusParams: t.Object({
    templateID: t.String(),
    buildID: t.String(),
  }),
  getTemplatesByTemplateIDBuildsByBuildIDStatusQuery: t.Object({
    logsOffset: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100, default: 100 })),
    level: t.Optional(
      t.UnionEnum(['debug', 'info', 'warn', 'error'], {
        description: 'State of the sandbox',
        default: undefined,
      }),
    ),
  }),
  getTemplatesByTemplateIDBuildsByBuildIDLogsParams: t.Object({
    templateID: t.String(),
    buildID: t.String(),
  }),
  getTemplatesByTemplateIDBuildsByBuildIDLogsQuery: t.Object({
    cursor: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100, default: 100 })),
    direction: t.Optional(
      t.UnionEnum(['forward', 'backward'], {
        description: 'Direction of the logs that should be returned',
        default: undefined,
      }),
    ),
    level: t.Optional(
      t.UnionEnum(['debug', 'info', 'warn', 'error'], {
        description: 'State of the sandbox',
        default: undefined,
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['temporary', 'persistent'], {
        description: 'Source of the logs that should be returned',
        default: undefined,
      }),
    ),
  }),
  postTemplatesTagsHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
    ),
  }),
  getTemplatesByTemplateIDTagsParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDTagsResponse200: t.Array(TemplateTagSchema),
  getTemplatesByTemplateIDTagsGroupsParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDTagsGroupsQuery: t.Object({
    assignmentLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 25, default: 6 }),
    ),
    tagsLimit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    tagsCursor: t.Optional(t.String()),
    search: t.Optional(t.String({ pattern: '^[a-z0-9._-]*$', maxLength: 64 })),
    sort: t.Optional(
      t.UnionEnum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'], {
        default: 'latest_desc',
      }),
    ),
  }),
  getTemplatesByTemplateIDTagsCountParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDTagsExistsParams: t.Object({ templateID: t.String() }),
  getTemplatesByTemplateIDTagsExistsQuery: t.Object({ tag: t.String({ minLength: 1 }) }),
  getTemplatesByTemplateIDTagsByTagAssignmentsParams: t.Object({
    templateID: t.String(),
    tag: t.String({ description: 'Tag name' }),
  }),
  getTemplatesByTemplateIDTagsByTagAssignmentsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 })),
  }),
  getTemplatesAliasesByAliasParams: t.Object({
    alias: t.String({ description: 'Template alias' }),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
