import { t, type UnwrapSchema } from 'elysia'
import { ListedSandboxSchema, TemplateSchema } from '../../components/schemas'

export const V2Model = {
  getV2SandboxesQuery: t.Object({
    metadata: t.Optional(t.String()),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['running', 'paused'], {
          description: 'State of the sandbox',
          default: undefined,
        }),
      ),
    ),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Sort direction', default: 'desc' }),
    ),
    startedAfter: t.Optional(t.Date()),
    template: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
  }),
  getV2SandboxesResponse200: t.Array(ListedSandboxSchema),
  postV2SandboxesHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
    ),
  }),
  getV2SandboxesBySandboxIDLogsParams: t.Object({ sandboxID: t.String() }),
  getV2SandboxesBySandboxIDLogsQuery: t.Object({
    cursor: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 1000, default: 1000 })),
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
    search: t.Optional(t.String({ maxLength: 256 })),
  }),
  postV2SandboxesBySandboxIDConnectParams: t.Object({ sandboxID: t.String() }),
  getV2TemplatesQuery: t.Object({
    teamID: t.Optional(
      t.String({
        description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
      }),
    ),
    nextToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
  }),
  getV2TemplatesResponse200: t.Array(TemplateSchema),
  postV2TemplatesByTemplateIDBuildsByBuildIDParams: t.Object({
    templateID: t.String(),
    buildID: t.String(),
  }),
  postV2TemplatesByTemplateIDBuildsByBuildIDHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
    ),
  }),
  getV2TemplatesByTemplateIDParams: t.Object({ templateID: t.String() }),
  patchV2TemplatesByTemplateIDParams: t.Object({ templateID: t.String() }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
