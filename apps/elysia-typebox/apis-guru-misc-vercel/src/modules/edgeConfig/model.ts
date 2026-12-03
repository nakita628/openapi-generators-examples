import { t, type UnwrapSchema } from 'elysia'

export const EdgeConfigModel = {
  getEdgeConfigsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getEdgeConfigsResponse200: t.Object(
    {
      createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
      creator: t.Optional(t.String()),
      domain: t.Optional(t.String()),
      id: t.Optional(t.String()),
      itemCount: t.Number(),
      name: t.Optional(t.String()),
      recordType: t.Optional(
        t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
          default: undefined,
        }),
      ),
      sizeInBytes: t.Number(),
      ttl: t.Optional(t.Number()),
      type: t.Optional(t.UnionEnum(['record', 'record-sys'], { default: undefined })),
      value: t.Optional(t.String()),
    },
    { description: 'List of all edge configs.' },
  ),
  createEdgeConfigQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createEdgeConfigBody: t.Object({
    items: t.Optional(
      t.Record(
        t.String(),
        t.Union([
          t.Union([t.String(), t.Number(), t.Boolean(), t.Null(), t.Object({})]),
          t.Array(t.Union([t.String(), t.Number(), t.Boolean(), t.Null(), t.Object({})])),
        ]),
      ),
    ),
    slug: t.String({ pattern: '^[\\\\w-]+$', maxLength: 32 }),
  }),
  createEdgeConfigResponse201: t.Object(
    {
      blocking: t.Optional(t.Boolean()),
      completedAt: t.Optional(t.Number()),
      conclusion: t.Optional(
        t.UnionEnum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'], {
          default: undefined,
        }),
      ),
      createdAt: t.Optional(t.Number()),
      deploymentId: t.Optional(t.String()),
      detailsUrl: t.Optional(t.String()),
      externalId: t.Optional(t.String()),
      id: t.Optional(t.String()),
      integrationId: t.Optional(t.String()),
      itemCount: t.Number(),
      name: t.Optional(t.String()),
      output: t.Optional(
        t.Object({
          metrics: t.Optional(
            t.Object({
              CLS: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              FCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              LCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              TBT: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              virtualExperienceScore: t.Optional(
                t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
              ),
            }),
          ),
        }),
      ),
      path: t.Optional(t.String()),
      rerequestable: t.Optional(t.Boolean()),
      sizeInBytes: t.Number(),
      startedAt: t.Optional(t.Number()),
      status: t.Optional(
        t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
      ),
      updatedAt: t.Optional(t.Number()),
    },
    { description: 'An Edge Config' },
  ),
  getEdgeConfigParams: t.Object({ edgeConfigId: t.String() }),
  getEdgeConfigQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getEdgeConfigResponse200: t.Object(
    {
      createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
      creator: t.Optional(t.String()),
      domain: t.Optional(t.String()),
      id: t.Optional(t.String()),
      itemCount: t.Number(),
      name: t.Optional(t.String()),
      recordType: t.Optional(
        t.UnionEnum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'], {
          default: undefined,
        }),
      ),
      sizeInBytes: t.Number(),
      ttl: t.Optional(t.Number()),
      type: t.Optional(t.UnionEnum(['record', 'record-sys'], { default: undefined })),
      value: t.Optional(t.String()),
    },
    { description: 'The EdgeConfig.' },
  ),
  updateEdgeConfigParams: t.Object({ edgeConfigId: t.String() }),
  updateEdgeConfigQuery: t.Object({ teamId: t.Optional(t.String()) }),
  updateEdgeConfigBody: t.Object({ slug: t.String({ pattern: '^[\\\\w-]+$', maxLength: 32 }) }),
  updateEdgeConfigResponse200: t.Object(
    {
      blocking: t.Optional(t.Boolean()),
      completedAt: t.Optional(t.Number()),
      conclusion: t.Optional(
        t.UnionEnum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'], {
          default: undefined,
        }),
      ),
      createdAt: t.Optional(t.Number()),
      deploymentId: t.Optional(t.String()),
      detailsUrl: t.Optional(t.String()),
      externalId: t.Optional(t.String()),
      id: t.Optional(t.String()),
      integrationId: t.Optional(t.String()),
      itemCount: t.Number(),
      name: t.Optional(t.String()),
      output: t.Optional(
        t.Object({
          metrics: t.Optional(
            t.Object({
              CLS: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              FCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              LCP: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              TBT: t.Object({
                previousValue: t.Optional(t.Number()),
                source: t.Literal('web-vitals'),
                value: t.Union([t.Number(), t.Null()]),
              }),
              virtualExperienceScore: t.Optional(
                t.Object({
                  previousValue: t.Optional(t.Number()),
                  source: t.Literal('web-vitals'),
                  value: t.Union([t.Number(), t.Null()]),
                }),
              ),
            }),
          ),
        }),
      ),
      path: t.Optional(t.String()),
      rerequestable: t.Optional(t.Boolean()),
      sizeInBytes: t.Number(),
      startedAt: t.Optional(t.Number()),
      status: t.Optional(
        t.UnionEnum(['registered', 'running', 'completed'], { default: undefined }),
      ),
      updatedAt: t.Optional(t.Number()),
    },
    { description: 'An Edge Config' },
  ),
  deleteEdgeConfigParams: t.Object({ edgeConfigId: t.String() }),
  deleteEdgeConfigQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getEdgeConfigItemParams: t.Object({ edgeConfigId: t.String(), edgeConfigItemKey: t.String() }),
  getEdgeConfigItemQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getEdgeConfigItemsParams: t.Object({ edgeConfigId: t.String() }),
  getEdgeConfigItemsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  patchtEdgeConfigItemsParams: t.Object({ edgeConfigId: t.String() }),
  patchtEdgeConfigItemsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  patchtEdgeConfigItemsBody: t.Object(
    {
      items: t.Array(
        t.Union([
          t.Object({
            key: t.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }),
            operation: t.Union([t.Literal('create'), t.Literal('update'), t.Literal('upsert')]),
            value: t.Union([
              t.Union([t.String(), t.Number(), t.Boolean(), t.Null(), t.Object({})]),
              t.Array(t.Union([t.String(), t.Number(), t.Boolean(), t.Null(), t.Object({})])),
            ]),
          }),
          t.Object({
            key: t.String({ pattern: '^[\\\\w-]+$', maxLength: 256 }),
            operation: t.Literal('delete'),
          }),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  patchtEdgeConfigItemsResponse200: t.Object({ status: t.String() }),
  createEdgeConfigTokenParams: t.Object({ edgeConfigId: t.String() }),
  createEdgeConfigTokenQuery: t.Object({ teamId: t.Optional(t.String()) }),
  createEdgeConfigTokenBody: t.Object(
    { label: t.String({ maxLength: 52 }) },
    { additionalProperties: false },
  ),
  createEdgeConfigTokenResponse201: t.Object({ id: t.String(), token: t.String() }),
  getEdgeConfigTokenParams: t.Object({ edgeConfigId: t.String(), token: t.String() }),
  getEdgeConfigTokenQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getEdgeConfigTokensParams: t.Object({ edgeConfigId: t.String() }),
  getEdgeConfigTokensQuery: t.Object({ teamId: t.Optional(t.String()) }),
  deleteEdgeConfigTokensParams: t.Object({ edgeConfigId: t.String() }),
  deleteEdgeConfigTokensQuery: t.Object({ teamId: t.Optional(t.String()) }),
  deleteEdgeConfigTokensBody: t.Object(
    { tokens: t.Array(t.String()) },
    { additionalProperties: false },
  ),
} as const

export type EdgeConfigModel = {
  [k in keyof typeof EdgeConfigModel]: UnwrapSchema<(typeof EdgeConfigModel)[k]>
}
