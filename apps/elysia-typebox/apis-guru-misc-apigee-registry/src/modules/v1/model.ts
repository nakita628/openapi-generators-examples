import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  Registry_ListApisParams: t.Object({ project: t.String(), location: t.String() }),
  Registry_ListApisQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageToken: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  Registry_CreateApiParams: t.Object({ project: t.String(), location: t.String() }),
  Registry_CreateApiQuery: t.Object({ apiId: t.Optional(t.String()) }),
  Registry_GetApiParams: t.Object({ project: t.String(), location: t.String(), api: t.String() }),
  Registry_DeleteApiParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
  }),
  Registry_DeleteApiQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  Registry_UpdateApiParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
  }),
  Registry_UpdateApiQuery: t.Object({
    updateMask: t.Optional(t.String()),
    allowMissing: t.Optional(t.Boolean()),
  }),
  Registry_ListApiDeploymentsParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
  }),
  Registry_ListApiDeploymentsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageToken: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  Registry_CreateApiDeploymentParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
  }),
  Registry_CreateApiDeploymentQuery: t.Object({ apiDeploymentId: t.Optional(t.String()) }),
  Registry_GetApiDeploymentParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    deployment: t.String(),
  }),
  Registry_DeleteApiDeploymentParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    deployment: t.String(),
  }),
  Registry_DeleteApiDeploymentQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  Registry_UpdateApiDeploymentParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    deployment: t.String(),
  }),
  Registry_UpdateApiDeploymentQuery: t.Object({
    updateMask: t.Optional(t.String()),
    allowMissing: t.Optional(t.Boolean()),
  }),
  Registry_ListApiVersionsParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
  }),
  Registry_ListApiVersionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageToken: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  Registry_CreateApiVersionParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
  }),
  Registry_CreateApiVersionQuery: t.Object({ apiVersionId: t.Optional(t.String()) }),
  Registry_GetApiVersionParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
  }),
  Registry_DeleteApiVersionParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
  }),
  Registry_DeleteApiVersionQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  Registry_UpdateApiVersionParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
  }),
  Registry_UpdateApiVersionQuery: t.Object({
    updateMask: t.Optional(t.String()),
    allowMissing: t.Optional(t.Boolean()),
  }),
  Registry_ListApiSpecsParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
  }),
  Registry_ListApiSpecsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageToken: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  Registry_CreateApiSpecParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
  }),
  Registry_CreateApiSpecQuery: t.Object({ apiSpecId: t.Optional(t.String()) }),
  Registry_GetApiSpecParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
    spec: t.String(),
  }),
  Registry_DeleteApiSpecParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
    spec: t.String(),
  }),
  Registry_DeleteApiSpecQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  Registry_UpdateApiSpecParams: t.Object({
    project: t.String(),
    location: t.String(),
    api: t.String(),
    version: t.String(),
    spec: t.String(),
  }),
  Registry_UpdateApiSpecQuery: t.Object({
    updateMask: t.Optional(t.String()),
    allowMissing: t.Optional(t.Boolean()),
  }),
  Registry_ListArtifactsParams: t.Object({ project: t.String(), location: t.String() }),
  Registry_ListArtifactsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageToken: t.Optional(t.String()),
    filter: t.Optional(t.String()),
  }),
  Registry_CreateArtifactParams: t.Object({ project: t.String(), location: t.String() }),
  Registry_CreateArtifactQuery: t.Object({ artifactId: t.Optional(t.String()) }),
  Registry_GetArtifactParams: t.Object({
    project: t.String(),
    location: t.String(),
    artifact: t.String(),
  }),
  Registry_ReplaceArtifactParams: t.Object({
    project: t.String(),
    location: t.String(),
    artifact: t.String(),
  }),
  Registry_DeleteArtifactParams: t.Object({
    project: t.String(),
    location: t.String(),
    artifact: t.String(),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
