import { Elysia, t } from 'elysia'
import {
  AddProjectJWKSRequestSchema,
  AllowedIpsSchema,
  AnnotationCreateValueRequestSchema,
  AnnotationDataSchema,
  AnnotationObjectDataSchema,
  AnnotationResponseSchema,
  AnnotationValueDataSchema,
  AnnotationsMapResponseSchema,
  BillingSubscriptionTypeSchema,
  BranchSchema,
  BranchCreateRequestSchema,
  BranchCreateRequestEndpointOptionsSchema,
  BranchOperationsSchema,
  BranchResponseSchema,
  BranchRestoreRequestSchema,
  BranchSchemaCompareResponseSchema,
  BranchSchemaResponseSchema,
  BranchStateSchema,
  BranchUpdateRequestSchema,
  BranchesCountResponseSchema,
  BranchesResponseSchema,
  ComputeUnitSchema,
  ConnectionDetailsSchema,
  ConnectionParametersSchema,
  ConnectionURIResponseSchema,
  ConnectionURIsOptionalResponseSchema,
  ConnectionURIsResponseSchema,
  CursorPaginationSchema,
  CursorPaginationResponseSchema,
  DatabaseSchema,
  DatabaseCreateRequestSchema,
  DatabaseOperationsSchema,
  DatabaseResponseSchema,
  DatabaseUpdateRequestSchema,
  DatabasesResponseSchema,
  DefaultEndpointSettingsSchema,
  EndpointSchema,
  EndpointCreateRequestSchema,
  EndpointOperationsSchema,
  EndpointPoolerModeSchema,
  EndpointResponseSchema,
  EndpointSettingsDataSchema,
  EndpointStateSchema,
  EndpointTypeSchema,
  EndpointUpdateRequestSchema,
  EndpointsResponseSchema,
  ErrorCodeSchema,
  GeneralErrorSchema,
  GrantPermissionToProjectRequestSchema,
  JWKSSchema,
  JWKSCreationOperationSchema,
  JWKSResponseSchema,
  MaintenanceWindowSchema,
  OperationSchema,
  OperationActionSchema,
  OperationResponseSchema,
  OperationStatusSchema,
  OperationsResponseSchema,
  PaginationSchema,
  PaginationResponseSchema,
  PgSettingsDataSchema,
  PgVersionSchema,
  PgbouncerSettingsDataSchema,
  ProjectSchema,
  ProjectCreateRequestSchema,
  ProjectJWKSResponseSchema,
  ProjectListItemSchema,
  ProjectOwnerDataSchema,
  ProjectPermissionSchema,
  ProjectPermissionsSchema,
  ProjectQuotaSchema,
  ProjectResponseSchema,
  ProjectSettingsDataSchema,
  ProjectUpdateRequestSchema,
  ProjectsApplicationsMapResponseSchema,
  ProjectsIntegrationsMapResponseSchema,
  ProjectsResponseSchema,
  ProvisionerSchema,
  RoleSchema,
  RoleCreateRequestSchema,
  RoleOperationsSchema,
  RolePasswordResponseSchema,
  RoleResponseSchema,
  RolesResponseSchema,
  SuspendTimeoutSecondsSchema,
  VPCEndpointSchema,
  VPCEndpointAssignmentSchema,
  VPCEndpointsResponseSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    AddProjectJWKSRequest: AddProjectJWKSRequestSchema,
    AllowedIps: AllowedIpsSchema,
    AnnotationCreateValueRequest: AnnotationCreateValueRequestSchema,
    AnnotationData: AnnotationDataSchema,
    AnnotationObjectData: AnnotationObjectDataSchema,
    AnnotationResponse: AnnotationResponseSchema,
    AnnotationValueData: AnnotationValueDataSchema,
    AnnotationsMapResponse: AnnotationsMapResponseSchema,
    BillingSubscriptionType: BillingSubscriptionTypeSchema,
    Branch: BranchSchema,
    BranchCreateRequest: BranchCreateRequestSchema,
    BranchCreateRequestEndpointOptions: BranchCreateRequestEndpointOptionsSchema,
    BranchOperations: BranchOperationsSchema,
    BranchResponse: BranchResponseSchema,
    BranchRestoreRequest: BranchRestoreRequestSchema,
    BranchSchemaCompareResponse: BranchSchemaCompareResponseSchema,
    BranchSchemaResponse: BranchSchemaResponseSchema,
    BranchState: BranchStateSchema,
    BranchUpdateRequest: BranchUpdateRequestSchema,
    BranchesCountResponse: BranchesCountResponseSchema,
    BranchesResponse: BranchesResponseSchema,
    ComputeUnit: ComputeUnitSchema,
    ConnectionDetails: ConnectionDetailsSchema,
    ConnectionParameters: ConnectionParametersSchema,
    ConnectionURIResponse: ConnectionURIResponseSchema,
    ConnectionURIsOptionalResponse: ConnectionURIsOptionalResponseSchema,
    ConnectionURIsResponse: ConnectionURIsResponseSchema,
    CursorPagination: CursorPaginationSchema,
    CursorPaginationResponse: CursorPaginationResponseSchema,
    Database: DatabaseSchema,
    DatabaseCreateRequest: DatabaseCreateRequestSchema,
    DatabaseOperations: DatabaseOperationsSchema,
    DatabaseResponse: DatabaseResponseSchema,
    DatabaseUpdateRequest: DatabaseUpdateRequestSchema,
    DatabasesResponse: DatabasesResponseSchema,
    DefaultEndpointSettings: DefaultEndpointSettingsSchema,
    Endpoint: EndpointSchema,
    EndpointCreateRequest: EndpointCreateRequestSchema,
    EndpointOperations: EndpointOperationsSchema,
    EndpointPoolerMode: EndpointPoolerModeSchema,
    EndpointResponse: EndpointResponseSchema,
    EndpointSettingsData: EndpointSettingsDataSchema,
    EndpointState: EndpointStateSchema,
    EndpointType: EndpointTypeSchema,
    EndpointUpdateRequest: EndpointUpdateRequestSchema,
    EndpointsResponse: EndpointsResponseSchema,
    ErrorCode: ErrorCodeSchema,
    GeneralError: GeneralErrorSchema,
    GrantPermissionToProjectRequest: GrantPermissionToProjectRequestSchema,
    JWKS: JWKSSchema,
    JWKSCreationOperation: JWKSCreationOperationSchema,
    JWKSResponse: JWKSResponseSchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    Operation: OperationSchema,
    OperationAction: OperationActionSchema,
    OperationResponse: OperationResponseSchema,
    OperationStatus: OperationStatusSchema,
    OperationsResponse: OperationsResponseSchema,
    Pagination: PaginationSchema,
    PaginationResponse: PaginationResponseSchema,
    PgSettingsData: PgSettingsDataSchema,
    PgVersion: PgVersionSchema,
    PgbouncerSettingsData: PgbouncerSettingsDataSchema,
    Project: ProjectSchema,
    ProjectCreateRequest: ProjectCreateRequestSchema,
    ProjectJWKSResponse: ProjectJWKSResponseSchema,
    ProjectListItem: ProjectListItemSchema,
    ProjectOwnerData: ProjectOwnerDataSchema,
    ProjectPermission: ProjectPermissionSchema,
    ProjectPermissions: ProjectPermissionsSchema,
    ProjectQuota: ProjectQuotaSchema,
    ProjectResponse: ProjectResponseSchema,
    ProjectSettingsData: ProjectSettingsDataSchema,
    ProjectUpdateRequest: ProjectUpdateRequestSchema,
    ProjectsApplicationsMapResponse: ProjectsApplicationsMapResponseSchema,
    ProjectsIntegrationsMapResponse: ProjectsIntegrationsMapResponseSchema,
    ProjectsResponse: ProjectsResponseSchema,
    Provisioner: ProvisionerSchema,
    Role: RoleSchema,
    RoleCreateRequest: RoleCreateRequestSchema,
    RoleOperations: RoleOperationsSchema,
    RolePasswordResponse: RolePasswordResponseSchema,
    RoleResponse: RoleResponseSchema,
    RolesResponse: RolesResponseSchema,
    SuspendTimeoutSeconds: SuspendTimeoutSecondsSchema,
    VPCEndpoint: VPCEndpointSchema,
    VPCEndpointAssignment: VPCEndpointAssignmentSchema,
    VPCEndpointsResponse: VPCEndpointsResponseSchema,
  })
  .get('/projects/:project_id/operations/:operation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectOperationParams,
    response: { 200: 'OperationResponse', default: 'GeneralError' },
    detail: {
      tags: ['Operation'],
      summary: 'Get operation details',
      description:
        'Retrieves details for the specified operation.\nAn operation is an action performed on a Neon project resource.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `operation_id` by listing operations for the project.\n',
      operationId: 'getProjectOperation',
    },
  })
  .get('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.listProjectsQuery,
    response: { 200: ProjectsModel.listProjectsResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Get a list of projects',
      description:
        'Retrieves a list of projects for the Neon account.\nA project is the top-level object in the Neon object hierarchy.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n',
      operationId: 'listProjects',
    },
  })
  .post('/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectCreateRequest',
    response: { 201: ProjectsModel.createProjectResponse201, default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Create a project',
      description:
        'Creates a Neon project.\nA project is the top-level object in the Neon object hierarchy.\nPlan limits define how many projects you can create.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n\nYou can specify a region and Postgres version in the request body.\nNeon currently supports PostgreSQL 14, 15, 16, and 17.\nFor supported regions and `region_id` values, see [Regions](https://neon.tech/docs/introduction/regions/).\n',
      operationId: 'createProject',
    },
  })
  .get('/projects/shared', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.listSharedProjectsQuery,
    response: { 200: ProjectsModel.listSharedProjectsResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Get a list of shared projects',
      description:
        'Retrieves a list of shared projects for the Neon account.\nA project is the top-level object in the Neon object hierarchy.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n',
      operationId: 'listSharedProjects',
    },
  })
  .get('/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectParams,
    response: { 200: 'ProjectResponse', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Get project details',
      description:
        'Retrieves information about the specified project.\nA project is the top-level object in the Neon object hierarchy.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n',
      operationId: 'getProject',
    },
  })
  .delete('/projects/:project_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectParams,
    response: { 200: 'ProjectResponse', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Delete a project',
      description:
        'Deletes the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nDeleting a project is a permanent action.\nDeleting a project also deletes endpoints, branches, databases, and users that belong to the project.\n',
      operationId: 'deleteProject',
    },
  })
  .patch('/projects/:project_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectParams,
    body: 'ProjectUpdateRequest',
    response: { 200: ProjectsModel.updateProjectResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Update a project',
      description:
        'Updates the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nNeon permits updating the project name only.\n',
      operationId: 'updateProject',
    },
  })
  .get('/projects/:project_id/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectOperationsParams,
    query: ProjectsModel.listProjectOperationsQuery,
    response: { 200: ProjectsModel.listProjectOperationsResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Operation'],
      summary: 'Get a list of operations',
      description:
        'Retrieves a list of operations for the specified Neon project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nThe number of operations returned can be large.\nTo paginate the response, issue an initial request with a `limit` value.\nThen, add the `cursor` value that was returned in the response to the next request.\n',
      operationId: 'listProjectOperations',
    },
  })
  .get('/projects/:project_id/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectPermissionsParams,
    response: { 200: 'ProjectPermissions', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'List project access',
      description:
        'Retrieves details about users who have access to the project, including the permission `id`, the granted-to email address, and the date project access was granted.',
      operationId: 'listProjectPermissions',
    },
  })
  .post('/projects/:project_id/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.grantPermissionToProjectParams,
    body: 'GrantPermissionToProjectRequest',
    response: { 200: 'ProjectPermission', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Grant project access',
      description:
        'Grants project access to the account associated with the specified email address',
      operationId: 'grantPermissionToProject',
    },
  })
  .delete('/projects/:project_id/permissions/:permission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.revokePermissionFromProjectParams,
    response: { 200: 'ProjectPermission', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Revoke project access',
      description:
        "Revokes project access from the user associted with the specified permisison `id`. You can retrieve a user's permission `id` by listing project access.",
      operationId: 'revokePermissionFromProject',
    },
  })
  .get('/projects/:project_id/jwks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectJWKSParams,
    response: { 200: 'ProjectJWKSResponse', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Returns all available JWKS URLs for a project',
      description:
        'Returns all the available JWKS URLs that can be used for verifying JWTs used as the authentication mechanism for the specified project.\n',
      operationId: 'getProjectJWKS',
    },
  })
  .post('/projects/:project_id/jwks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.addProjectJWKSParams,
    body: 'AddProjectJWKSRequest',
    response: { 201: 'JWKSCreationOperation', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Adds a JWKS URL to a project',
      description:
        'Add a new JWKS URL to a project, such that it can be used for verifying JWTs used as the authentication mechanism for the specified project.\n\nThe URL must be a valid HTTPS URL that returns a JSON Web Key Set.\n\nThe `provider_name` field allows you to specify which authentication provider you\'re using (e.g., Clerk, Auth0, AWS Cognito, etc.).\n\nThe `branch_id` can be used to specify on which branches the JWKS URL will be accepted. If not specified, then it will work on any branch.\n\nThe `role_names` can be used to specify for which roles the JWKS URL will be accepted.\n\nThe `jwt_audience` can be used to specify which "aud" values should be accepted by Neon in the JWTs that are used for authentication.\n',
      operationId: 'addProjectJWKS',
    },
  })
  .delete('/projects/:project_id/jwks/:jwks_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectJWKSParams,
    response: { 200: 'JWKS', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Delete a JWKS URL',
      description: 'Deletes a JWKS URL from the specified project',
      operationId: 'deleteProjectJWKS',
    },
  })
  .get('/projects/:project_id/connection_uri', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getConnectionURIParams,
    query: ProjectsModel.getConnectionURIQuery,
    response: { 200: 'ConnectionURIResponse', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Get a connection URI',
      description:
        'Retrieves a connection URI for the specified database.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `database_name` by listing the databases for a branch.\nYou can obtain a `role_name` by listing the roles for a branch.\n',
      operationId: 'getConnectionURI',
    },
  })
  .get('/projects/:project_id/branches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectBranchesParams,
    query: ProjectsModel.listProjectBranchesQuery,
    response: { 200: ProjectsModel.listProjectBranchesResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get a list of branches',
      description:
        'Retrieves a list of branches for the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n\nEach Neon project has a root branch named `main`.\nA `branch_id` value has a `br-` prefix.\nA project may contain child branches that were branched from `main` or from another branch.\nA parent branch is identified by the `parent_id` value, which is the `id` of the parent branch.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n',
      operationId: 'listProjectBranches',
    },
  })
  .post('/projects/:project_id/branches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectBranchParams,
    body: ProjectsModel.createProjectBranchBody,
    response: { 201: ProjectsModel.createProjectBranchResponse201, default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Create a branch',
      description:
        "Creates a branch in the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n\nThis method does not require a request body, but you can specify one to create a compute endpoint for the branch or to select a non-default parent branch.\nThe default behavior is to create a branch from the project's default branch with no compute endpoint, and the branch name is auto-generated.\nThere is a maximum of one read-write endpoint per branch.\nA branch can have multiple read-only endpoints.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      operationId: 'createProjectBranch',
    },
  })
  .get('/projects/:project_id/branches/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.countProjectBranchesParams,
    query: ProjectsModel.countProjectBranchesQuery,
    response: { 200: ProjectsModel.countProjectBranchesResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get the total number of branches in a project',
      description:
        'Retrieves the total number of branches in the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n',
      operationId: 'countProjectBranches',
    },
  })
  .get('/projects/:project_id/branches/:branch_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectBranchParams,
    response: { 200: ProjectsModel.getProjectBranchResponse200, default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get branch details',
      description:
        "Retrieves information about the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `branch_id` by listing the project's branches.\nA `branch_id` value has a `br-` prefix.\n\nEach Neon project is initially created with a root and default branch named `main`.\nA project can contain one or more branches.\nA parent branch is identified by a `parent_id` value, which is the `id` of the parent branch.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      operationId: 'getProjectBranch',
    },
  })
  .delete('/projects/:project_id/branches/:branch_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectBranchParams,
    response: { 200: 'BranchOperations', 204: t.Void(), default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Delete a branch',
      description:
        "Deletes the specified branch from a project, and places\nall compute endpoints into an idle state, breaking existing client connections.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `branch_id` by listing the project's branches.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n\nWhen a successful response status is received, the compute endpoints are still active,\nand the branch is not yet deleted from storage.\nThe deletion occurs after all operations finish.\nYou cannot delete a project's root or default branch, and you cannot delete a branch that has a child branch.\nA project must have at least one branch.\n",
      operationId: 'deleteProjectBranch',
    },
  })
  .patch('/projects/:project_id/branches/:branch_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectBranchParams,
    body: 'BranchUpdateRequest',
    response: { 200: 'BranchOperations', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Update a branch',
      description:
        "Updates the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor more information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      operationId: 'updateProjectBranch',
    },
  })
  .post('/projects/:project_id/branches/:branch_id/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.restoreProjectBranchParams,
    body: 'BranchRestoreRequest',
    response: { 200: 'BranchOperations', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Restore a branch',
      description: "Restores a branch to an earlier state in its own or another branch's history",
      operationId: 'restoreProjectBranch',
    },
  })
  .get('/projects/:project_id/branches/:branch_id/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectBranchSchemaParams,
    query: ProjectsModel.getProjectBranchSchemaQuery,
    response: { 200: 'BranchSchemaResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get the database schema',
      description:
        "Retrieves the schema from the specified database. The `lsn` and `timestamp` values cannot be specified at the same time. If both are omitted, the database schema is retrieved from database's head.",
      operationId: 'getProjectBranchSchema',
    },
  })
  .get('/projects/:project_id/branches/:branch_id/compare_schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectBranchSchemaComparisonParams,
    query: ProjectsModel.getProjectBranchSchemaComparisonQuery,
    response: { 200: 'BranchSchemaCompareResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: "Compare the database schema with another branch's schema",
      description:
        "Compares the schema from the specified database with another branch's schema. Hidden from the public spec.",
      operationId: 'getProjectBranchSchemaComparison',
    },
  })
  .post('/projects/:project_id/branches/:branch_id/set_as_default', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.setDefaultProjectBranchParams,
    response: { 200: 'BranchOperations', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Set branch as default',
      description:
        "Sets the specified branch as the project's default branch.\nThe default designation is automatically removed from the previous default branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor more information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      operationId: 'setDefaultProjectBranch',
    },
  })
  .get('/projects/:project_id/branches/:branch_id/endpoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectBranchEndpointsParams,
    response: { 200: 'EndpointsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get a list of branch endpoints',
      description:
        "Retrieves a list of compute endpoints for the specified branch.\nNeon permits only one read-write compute endpoint per branch.\nA branch can have multiple read-only compute endpoints.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\n",
      operationId: 'listProjectBranchEndpoints',
    },
  })
  .get('/projects/:project_id/branches/:branch_id/databases', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectBranchDatabasesParams,
    response: { 200: 'DatabasesResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get a list of databases',
      description:
        "Retrieves a list of databases for the specified branch.\nA branch can have multiple databases.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      operationId: 'listProjectBranchDatabases',
    },
  })
  .post('/projects/:project_id/branches/:branch_id/databases', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectBranchDatabaseParams,
    body: 'DatabaseCreateRequest',
    response: { 201: 'DatabaseOperations', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Create a database',
      description:
        "Creates a database in the specified branch.\nA branch can have multiple databases.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      operationId: 'createProjectBranchDatabase',
    },
  })
  .get('/projects/:project_id/branches/:branch_id/databases/:database_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectBranchDatabaseParams,
    response: { 200: 'DatabaseResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get database details',
      description:
        "Retrieves information about the specified database.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      operationId: 'getProjectBranchDatabase',
    },
  })
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.deleteProjectBranchDatabaseParams,
      response: { 200: 'DatabaseOperations', 204: t.Void(), default: 'GeneralError' },
      detail: {
        tags: ['Branch'],
        summary: 'Delete a database',
        description:
          "Deletes the specified database from the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
        operationId: 'deleteProjectBranchDatabase',
      },
    },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.updateProjectBranchDatabaseParams,
      body: 'DatabaseUpdateRequest',
      response: { 200: 'DatabaseOperations', default: 'GeneralError' },
      detail: {
        tags: ['Branch'],
        summary: 'Update a database',
        description:
          "Updates the specified database in the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
        operationId: 'updateProjectBranchDatabase',
      },
    },
  )
  .get('/projects/:project_id/branches/:branch_id/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectBranchRolesParams,
    response: { 200: 'RolesResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get a list of roles',
      description:
        "Retrieves a list of Postgres roles from the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      operationId: 'listProjectBranchRoles',
    },
  })
  .post('/projects/:project_id/branches/:branch_id/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectBranchRoleParams,
    body: 'RoleCreateRequest',
    response: { 201: 'RoleOperations', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Create a role',
      description:
        "Creates a Postgres role in the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n\nConnections established to the active compute endpoint will be dropped.\nIf the compute endpoint is idle, the endpoint becomes active for a short period of time and is suspended afterward.\n",
      operationId: 'createProjectBranchRole',
    },
  })
  .get('/projects/:project_id/branches/:branch_id/roles/:role_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectBranchRoleParams,
    response: { 200: 'RoleResponse', default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Get role details',
      description:
        'Retrieves details about the specified role.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project\'s branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nIn Neon, the terms "role" and "user" are synonymous.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n',
      operationId: 'getProjectBranchRole',
    },
  })
  .delete('/projects/:project_id/branches/:branch_id/roles/:role_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectBranchRoleParams,
    response: { 200: 'RoleOperations', 204: t.Void(), default: 'GeneralError' },
    detail: {
      tags: ['Branch'],
      summary: 'Delete a role',
      description:
        "Deletes the specified Postgres role from the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      operationId: 'deleteProjectBranchRole',
    },
  })
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.getProjectBranchRolePasswordParams,
      response: {
        200: 'RolePasswordResponse',
        404: 'GeneralError',
        412: 'GeneralError',
        default: 'GeneralError',
      },
      detail: {
        tags: ['Branch'],
        summary: 'Get role password',
        description:
          "Retrieves the password for the specified Postgres role, if possible.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
        operationId: 'getProjectBranchRolePassword',
      },
    },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ProjectsModel.resetProjectBranchRolePasswordParams,
      response: { 200: 'RoleOperations', default: 'GeneralError' },
      detail: {
        tags: ['Branch'],
        summary: 'Reset the role password',
        description:
          "Resets the password for the specified Postgres role.\nReturns a new password and operations. The new password is ready to use when the last operation finishes.\nThe old password remains valid until last operation finishes.\nConnections to the compute endpoint are dropped. If idle,\nthe compute endpoint becomes active for a short period of time.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
        operationId: 'resetProjectBranchRolePassword',
      },
    },
  )
  .get('/projects/:project_id/vpc_endpoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectVPCEndpointsParams,
    response: { 200: 'VPCEndpointsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Get the list of VPC endpoint restrictions',
      description:
        'Retrieves the list of VPC endpoint restrictions for the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
      operationId: 'listProjectVPCEndpoints',
    },
  })
  .post('/projects/:project_id/vpc_endpoints/:vpc_endpoint_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.assignProjectVPCEndpointParams,
    body: 'VPCEndpointAssignment',
    response: { 200: t.Void(), default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Assign or update a VPC endpoint restriction',
      description:
        'Configures the specified VPC endpoint as restriction for the project,\nor updates the existing restriction. When a VPC endpoint is assigned\nas a restriction, only connections from this specific VPC are accepted.\nNote that a VPC endpoint can only used as a restriction on a project\nafter it has been assigned to the parent organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      operationId: 'assignProjectVPCEndpoint',
    },
  })
  .delete('/projects/:project_id/vpc_endpoints/:vpc_endpoint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectVPCEndpointParams,
    response: { 200: t.Void(), default: 'GeneralError' },
    detail: {
      tags: ['Project'],
      summary: 'Delete a VPC endpoint',
      description:
        'Deletes the specified VPC endpoint restriction from the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
      operationId: 'deleteProjectVPCEndpoint',
    },
  })
  .get('/projects/:project_id/endpoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.listProjectEndpointsParams,
    response: { 200: 'EndpointsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get a list of compute endpoints',
      description:
        'Retrieves a list of compute endpoints for the specified project.\nA compute endpoint is a Neon compute instance.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n',
      operationId: 'listProjectEndpoints',
    },
  })
  .post('/projects/:project_id/endpoints', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectEndpointParams,
    body: 'EndpointCreateRequest',
    response: { 201: 'EndpointOperations', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Create a compute endpoint',
      description:
        "Creates a compute endpoint for the specified branch.\nAn endpoint is a Neon compute instance.\nThere is a maximum of one read-write compute endpoint per branch.\nIf the specified branch already has a read-write compute endpoint, the operation fails.\nA branch can have multiple read-only compute endpoints.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain `branch_id` by listing the project's branches.\nA `branch_id` has a `br-` prefix.\nFor supported regions and `region_id` values, see [Regions](https://neon.tech/docs/introduction/regions/).\nFor more information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      operationId: 'createProjectEndpoint',
    },
  })
  .get('/projects/:project_id/endpoints/:endpoint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectEndpointParams,
    response: { 200: 'EndpointResponse', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Get a compute endpoint',
      description:
        "Retrieves information about the specified compute endpoint.\nA compute endpoint is a Neon compute instance.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      operationId: 'getProjectEndpoint',
    },
  })
  .delete('/projects/:project_id/endpoints/:endpoint_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectEndpointParams,
    response: { 200: 'EndpointOperations', 204: t.Void(), default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Delete a compute endpoint',
      description:
        "Delete the specified compute endpoint.\nA compute endpoint is a Neon compute instance.\nDeleting a compute endpoint drops existing network connections to the compute endpoint.\nThe deletion is completed when last operation in the chain finishes successfully.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      operationId: 'deleteProjectEndpoint',
    },
  })
  .patch('/projects/:project_id/endpoints/:endpoint_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectEndpointParams,
    body: 'EndpointUpdateRequest',
    response: { 200: 'EndpointOperations', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Update a compute endpoint',
      description:
        "Updates the specified compute endpoint.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` and `branch_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix. A `branch_id` has a `br-` prefix.\n For more information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n\nIf the returned list of operations is not empty, the compute endpoint is not ready to use.\nThe client must wait for the last operation to finish before using the compute endpoint.\nIf the compute endpoint was idle before the update, it becomes active for a short period of time,\nand the control plane suspends it again after the update.\n",
      operationId: 'updateProjectEndpoint',
    },
  })
  .post('/projects/:project_id/endpoints/:endpoint_id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.startProjectEndpointParams,
    response: { 200: 'EndpointOperations', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Start a compute endpoint',
      description:
        "Starts a compute endpoint. The compute endpoint is ready to use\nafter the last operation in chain finishes successfully.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      operationId: 'startProjectEndpoint',
    },
  })
  .post('/projects/:project_id/endpoints/:endpoint_id/suspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.suspendProjectEndpointParams,
    response: { 200: 'EndpointOperations', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Suspend a compute endpoint',
      description:
        "Suspend the specified compute endpoint\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      operationId: 'suspendProjectEndpoint',
    },
  })
  .post('/projects/:project_id/endpoints/:endpoint_id/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.restartProjectEndpointParams,
    response: { 200: 'EndpointOperations', default: 'GeneralError' },
    detail: {
      tags: ['Endpoint'],
      summary: 'Restart a compute endpoint',
      description:
        "Restart the specified compute endpoint: suspend immediately followed by start operations.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      operationId: 'restartProjectEndpoint',
    },
  })
