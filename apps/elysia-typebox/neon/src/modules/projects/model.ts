import { t, type UnwrapSchema } from 'elysia'
import {
  AnnotationCreateValueRequestSchema,
  AnnotationResponseSchema,
  AnnotationsMapResponseSchema,
  BranchCreateRequestSchema,
  BranchResponseSchema,
  BranchesCountResponseSchema,
  BranchesResponseSchema,
  ConnectionURIsOptionalResponseSchema,
  ConnectionURIsResponseSchema,
  CursorPaginationResponseSchema,
  DatabasesResponseSchema,
  EndpointsResponseSchema,
  OperationsResponseSchema,
  PaginationResponseSchema,
  ProjectResponseSchema,
  ProjectsApplicationsMapResponseSchema,
  ProjectsIntegrationsMapResponseSchema,
  ProjectsResponseSchema,
  RolesResponseSchema,
} from '../../components/schemas'

export const ProjectsModel = {
  getProjectOperationParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    operation_id: t.String({ format: 'uuid' }),
  }),
  listProjectsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 400, default: 10 })),
    search: t.Optional(t.String()),
    org_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listProjectsResponse200: t.Intersect([
    ProjectsResponseSchema,
    PaginationResponseSchema,
    ProjectsApplicationsMapResponseSchema,
    ProjectsIntegrationsMapResponseSchema,
  ]),
  createProjectResponse201: t.Intersect([
    ProjectResponseSchema,
    ConnectionURIsResponseSchema,
    RolesResponseSchema,
    DatabasesResponseSchema,
    OperationsResponseSchema,
    BranchResponseSchema,
    EndpointsResponseSchema,
  ]),
  listSharedProjectsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 400, default: 10 })),
    search: t.Optional(t.String()),
  }),
  listSharedProjectsResponse200: t.Intersect([ProjectsResponseSchema, PaginationResponseSchema]),
  getProjectParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  deleteProjectParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  updateProjectParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  updateProjectResponse200: t.Intersect([ProjectResponseSchema, OperationsResponseSchema]),
  listProjectOperationsParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  listProjectOperationsQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
  }),
  listProjectOperationsResponse200: t.Intersect([
    OperationsResponseSchema,
    PaginationResponseSchema,
  ]),
  listProjectPermissionsParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  grantPermissionToProjectParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  revokePermissionFromProjectParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    permission_id: t.String(),
  }),
  getProjectJWKSParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  addProjectJWKSParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  deleteProjectJWKSParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    jwks_id: t.String(),
  }),
  getConnectionURIParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  getConnectionURIQuery: t.Object({
    branch_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
    endpoint_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
    database_name: t.String(),
    role_name: t.String(),
    pooled: t.Optional(t.Boolean()),
  }),
  listProjectBranchesParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  listProjectBranchesQuery: t.Object({
    search: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['name', 'created_at', 'updated_at'], { default: 'updated_at' }),
    ),
    cursor: t.Optional(t.String()),
    sort_order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  }),
  listProjectBranchesResponse200: t.Intersect([
    BranchesResponseSchema,
    AnnotationsMapResponseSchema,
    CursorPaginationResponseSchema,
  ]),
  createProjectBranchParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  createProjectBranchBody: t.Intersect([
    BranchCreateRequestSchema,
    AnnotationCreateValueRequestSchema,
  ]),
  createProjectBranchResponse201: t.Intersect([
    BranchResponseSchema,
    EndpointsResponseSchema,
    OperationsResponseSchema,
    RolesResponseSchema,
    DatabasesResponseSchema,
    ConnectionURIsOptionalResponseSchema,
  ]),
  countProjectBranchesParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  countProjectBranchesQuery: t.Object({ search: t.Optional(t.String()) }),
  countProjectBranchesResponse200: BranchesCountResponseSchema,
  getProjectBranchParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  getProjectBranchResponse200: t.Intersect([BranchResponseSchema, AnnotationResponseSchema]),
  deleteProjectBranchParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  updateProjectBranchParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  restoreProjectBranchParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  getProjectBranchSchemaParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  getProjectBranchSchemaQuery: t.Object({
    db_name: t.String(),
    lsn: t.Optional(t.String()),
    timestamp: t.Optional(t.Date({ example: '2022-11-30T20:09:48Z' })),
  }),
  getProjectBranchSchemaComparisonParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  getProjectBranchSchemaComparisonQuery: t.Object({
    base_branch_id: t.Optional(t.String({ pattern: '^[a-z0-9-]{1,60}$' })),
    db_name: t.String(),
    lsn: t.Optional(t.String()),
    timestamp: t.Optional(t.Date({ example: '2022-11-30T20:09:48Z' })),
    base_lsn: t.Optional(t.String()),
    base_timestamp: t.Optional(t.Date({ example: '2022-11-30T20:09:48Z' })),
  }),
  setDefaultProjectBranchParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  listProjectBranchEndpointsParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  listProjectBranchDatabasesParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  createProjectBranchDatabaseParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  getProjectBranchDatabaseParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    database_name: t.String(),
  }),
  deleteProjectBranchDatabaseParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    database_name: t.String(),
  }),
  updateProjectBranchDatabaseParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    database_name: t.String(),
  }),
  listProjectBranchRolesParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  createProjectBranchRoleParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  getProjectBranchRoleParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    role_name: t.String(),
  }),
  deleteProjectBranchRoleParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    role_name: t.String(),
  }),
  getProjectBranchRolePasswordParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    role_name: t.String(),
  }),
  resetProjectBranchRolePasswordParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    branch_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    role_name: t.String(),
  }),
  listProjectVPCEndpointsParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  assignProjectVPCEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    vpc_endpoint_id: t.String(),
  }),
  deleteProjectVPCEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    vpc_endpoint_id: t.String(),
  }),
  listProjectEndpointsParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  createProjectEndpointParams: t.Object({ project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }) }),
  getProjectEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    endpoint_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  deleteProjectEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    endpoint_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  updateProjectEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    endpoint_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  startProjectEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    endpoint_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  suspendProjectEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    endpoint_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
  restartProjectEndpointParams: t.Object({
    project_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
    endpoint_id: t.String({ pattern: '^[a-z0-9-]{1,60}$' }),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
