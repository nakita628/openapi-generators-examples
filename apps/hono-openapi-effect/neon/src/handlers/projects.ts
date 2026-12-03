import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PaginationResponseSchema,
  AddProjectJWKSRequestSchema,
  JWKSSchema,
  ProjectJWKSResponseSchema,
  OperationResponseSchema,
  OperationsResponseSchema,
  ProjectCreateRequestSchema,
  ProjectUpdateRequestSchema,
  ProjectResponseSchema,
  ProjectsResponseSchema,
  ProjectPermissionSchema,
  ProjectPermissionsSchema,
  GrantPermissionToProjectRequestSchema,
  BranchCreateRequestSchema,
  BranchUpdateRequestSchema,
  BranchRestoreRequestSchema,
  BranchResponseSchema,
  BranchSchemaResponseSchema,
  BranchSchemaCompareResponseSchema,
  BranchesResponseSchema,
  BranchesCountResponseSchema,
  ConnectionURIResponseSchema,
  EndpointCreateRequestSchema,
  EndpointUpdateRequestSchema,
  EndpointResponseSchema,
  VPCEndpointsResponseSchema,
  VPCEndpointAssignmentSchema,
  EndpointsResponseSchema,
  RoleCreateRequestSchema,
  RoleResponseSchema,
  RolesResponseSchema,
  RolePasswordResponseSchema,
  DatabaseCreateRequestSchema,
  DatabaseUpdateRequestSchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  GeneralErrorSchema,
  BranchOperationsSchema,
  EndpointOperationsSchema,
  DatabaseOperationsSchema,
  RoleOperationsSchema,
  JWKSCreationOperationSchema,
  AnnotationCreateValueRequestSchema,
  AnnotationResponseSchema,
  AnnotationsMapResponseSchema,
  ProjectsApplicationsMapResponseSchema,
  ProjectsIntegrationsMapResponseSchema,
  CursorPaginationResponseSchema,
  ListOperationsResponse,
  CreatedProjectResponse,
  CreatedBranchResponse,
  GeneralErrorResponse,
} from '../components'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/operations/:operation_id',
    describeRoute({
      summary: 'Get operation details',
      description:
        'Retrieves details for the specified operation.\nAn operation is an action performed on a Neon project resource.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `operation_id` by listing operations for the project.\n',
      tags: ['Operation'],
      operationId: 'getProjectOperation',
      responses: {
        '200': {
          description: 'Returned details for the specified operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationResponseSchema)),
              example: {
                operation: {
                  id: 'a07f8772-1877-4da9-a939-3a3ae62d1d8d',
                  project_id: 'floral-king-961888',
                  branch_id: 'br-bitter-sound-247814',
                  endpoint_id: 'ep-dark-snowflake-942567',
                  action: 'create_timeline',
                  status: 'finished',
                  failures_count: 0,
                  created_at: '2022-10-04T18:20:17Z',
                  updated_at: '2022-10-04T18:20:18Z',
                  total_duration_ms: 100,
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          operation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects',
    describeRoute({
      summary: 'Get a list of projects',
      description:
        'Retrieves a list of projects for the Neon account.\nA project is the top-level object in the Neon object hierarchy.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n',
      tags: ['Project'],
      operationId: 'listProjects',
      responses: {
        '200': {
          description: 'Returned a list of projects for the Neon account',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProjectsResponseSchema
                    const M1 = PaginationResponseSchema
                    const M2 = ProjectsApplicationsMapResponseSchema
                    const M3 = ProjectsIntegrationsMapResponseSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
                      Schema.is(M0)(input) &&
                      Schema.is(M1)(input) &&
                      Schema.is(M2)(input) &&
                      Schema.is(M3)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                            Schema.decodeUnknownEffect(M3)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              example: {
                projects: [
                  {
                    id: 'shiny-wind-028834',
                    platform_id: 'aws',
                    region_id: 'aws-us-east-2',
                    name: 'shiny-wind-028834',
                    provisioner: 'k8s-pod',
                    pg_version: 15,
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-23T17:42:25Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                    cpu_used_sec: 0,
                    branch_logical_size_limit: 0,
                    owner_id: '1232111',
                    creation_source: 'console',
                    store_passwords: true,
                    branch_logical_size_limit_bytes: 10800,
                    active_time: 100,
                  },
                  {
                    id: 'winter-boat-259881',
                    platform_id: 'aws',
                    region_id: 'aws-us-east-2',
                    name: 'winter-boat-259881',
                    provisioner: 'k8s-pod',
                    pg_version: 15,
                    created_at: '2022-11-23T17:52:25Z',
                    updated_at: '2022-11-23T17:52:25Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                    cpu_used_sec: 0,
                    branch_logical_size_limit: 0,
                    owner_id: '1232111',
                    creation_source: 'console',
                    store_passwords: true,
                    branch_logical_size_limit_bytes: 10800,
                    active_time: 100,
                    org_id: 'org-morning-bread-81040908',
                  },
                ],
                applications: { 'winter-boat-259881': ['vercel', 'github'] },
                integrations: { 'winter-boat-259881': ['vercel', 'github'] },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
          timeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects',
    describeRoute({
      summary: 'Create a project',
      description:
        'Creates a Neon project.\nA project is the top-level object in the Neon object hierarchy.\nPlan limits define how many projects you can create.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n\nYou can specify a region and Postgres version in the request body.\nNeon currently supports PostgreSQL 14, 15, 16, and 17.\nFor supported regions and `region_id` values, see [Regions](https://neon.tech/docs/introduction/regions/).\n',
      tags: ['Project'],
      operationId: 'createProject',
      responses: { '201': CreatedProjectResponse, default: GeneralErrorResponse },
    }),
    validator('json', Schema.toStandardSchemaV1(ProjectCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/shared',
    describeRoute({
      summary: 'Get a list of shared projects',
      description:
        'Retrieves a list of shared projects for the Neon account.\nA project is the top-level object in the Neon object hierarchy.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n',
      tags: ['Project'],
      operationId: 'listSharedProjects',
      responses: {
        '200': {
          description: 'Returned a list of shared projects for the Neon account',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProjectsResponseSchema
                    const M1 = PaginationResponseSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              example: {
                projects: [
                  {
                    id: 'shiny-wind-028834',
                    platform_id: 'aws',
                    region_id: 'aws-us-east-2',
                    name: 'shiny-wind-028834',
                    provisioner: 'k8s-pod',
                    pg_version: 15,
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-23T17:42:25Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                    cpu_used_sec: 0,
                    branch_logical_size_limit: 0,
                    owner_id: '1232111',
                    creation_source: 'console',
                    store_passwords: true,
                    branch_logical_size_limit_bytes: 10800,
                    active_time: 100,
                  },
                  {
                    id: 'winter-boat-259881',
                    platform_id: 'aws',
                    region_id: 'aws-us-east-2',
                    name: 'winter-boat-259881',
                    provisioner: 'k8s-pod',
                    pg_version: 15,
                    created_at: '2022-11-23T17:52:25Z',
                    updated_at: '2022-11-23T17:52:25Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                    cpu_used_sec: 0,
                    branch_logical_size_limit: 0,
                    owner_id: '1232111',
                    creation_source: 'console',
                    store_passwords: true,
                    branch_logical_size_limit_bytes: 10800,
                    active_time: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(400),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id',
    describeRoute({
      summary: 'Get project details',
      description:
        'Retrieves information about the specified project.\nA project is the top-level object in the Neon object hierarchy.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n',
      tags: ['Project'],
      operationId: 'getProject',
      responses: {
        '200': {
          description: 'Returned information about the specified project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectResponseSchema)),
              example: {
                project: {
                  id: 'shiny-wind-028834',
                  platform_id: 'aws',
                  region_id: 'aws-us-east-2',
                  name: 'shiny-wind-028834',
                  provisioner: 'k8s-pod',
                  pg_version: 15,
                  history_retention_seconds: 604800,
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:25Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  branch_logical_size_limit: 0,
                  cpu_used_sec: 10,
                  owner_id: '1232111',
                  owner: {
                    name: 'John Smith',
                    email: 'some@email.com',
                    branches_limit: 10,
                    subscription_type: 'scale',
                  },
                  creation_source: 'console',
                  store_passwords: true,
                  branch_logical_size_limit_bytes: 10500,
                  data_storage_bytes_hour: 1040,
                  data_transfer_bytes: 1000000,
                  written_data_bytes: 100800,
                  compute_time_seconds: 100,
                  active_time_seconds: 100,
                  consumption_period_start: '2023-02-01T00:00:00Z',
                  consumption_period_end: '2023-03-01T00:00:00Z',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id',
    describeRoute({
      summary: 'Delete a project',
      description:
        'Deletes the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nDeleting a project is a permanent action.\nDeleting a project also deletes endpoints, branches, databases, and users that belong to the project.\n',
      tags: ['Project'],
      operationId: 'deleteProject',
      responses: {
        '200': {
          description: 'Deleted the specified project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectResponseSchema)),
              example: {
                project: {
                  id: 'bold-cloud-468218',
                  platform_id: 'aws',
                  region_id: 'aws-us-east-2',
                  name: 'bold-cloud-468218',
                  provisioner: 'k8s-pod',
                  pg_version: 15,
                  created_at: '2022-11-30T18:41:29Z',
                  updated_at: '2022-11-30T18:41:29Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  cpu_used_sec: 23004200,
                  branch_logical_size_limit: 0,
                  owner_id: '1232111',
                  creation_source: 'console',
                  store_passwords: true,
                  branch_logical_size_limit_bytes: 10500,
                  data_storage_bytes_hour: 1040,
                  data_transfer_bytes: 1000000,
                  written_data_bytes: 100800,
                  compute_time_seconds: 100,
                  active_time_seconds: 100,
                  history_retention_seconds: 604800,
                  consumption_period_start: '2023-02-01T00:00:00Z',
                  consumption_period_end: '2023-03-01T00:00:00Z',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id',
    describeRoute({
      summary: 'Update a project',
      description:
        'Updates the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nNeon permits updating the project name only.\n',
      tags: ['Project'],
      operationId: 'updateProject',
      responses: {
        '200': {
          description: 'Updated the specified project',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProjectResponseSchema
                    const M1 = OperationsResponseSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              example: {
                operations: [],
                project: {
                  id: 'shiny-wind-028834',
                  platform_id: 'aws',
                  region_id: 'aws-us-east-2',
                  name: 'myproject',
                  provisioner: 'k8s-pod',
                  pg_version: 15,
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-12-04T02:39:25Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  branch_logical_size_limit: 0,
                  cpu_used_sec: 213230,
                  owner_id: '1232111',
                  creation_source: 'console',
                  store_passwords: true,
                  branch_logical_size_limit_bytes: 10500,
                  data_storage_bytes_hour: 1040,
                  data_transfer_bytes: 1000000,
                  written_data_bytes: 100800,
                  compute_time_seconds: 100,
                  active_time_seconds: 100,
                  history_retention_seconds: 604800,
                  consumption_period_start: '2023-02-01T00:00:00Z',
                  consumption_period_end: '2023-03-01T00:00:00Z',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/operations',
    describeRoute({
      summary: 'Get a list of operations',
      description:
        'Retrieves a list of operations for the specified Neon project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nThe number of operations returned can be large.\nTo paginate the response, issue an initial request with a `limit` value.\nThen, add the `cursor` value that was returned in the response to the next request.\n',
      tags: ['Operation'],
      operationId: 'listProjectOperations',
      responses: { '200': ListOperationsResponse, default: GeneralErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/permissions',
    describeRoute({
      summary: 'List project access',
      description:
        'Retrieves details about users who have access to the project, including the permission `id`, the granted-to email address, and the date project access was granted.',
      tags: ['Project'],
      operationId: 'listProjectPermissions',
      responses: {
        '200': {
          description: 'Returned project access details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectPermissionsSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/permissions',
    describeRoute({
      summary: 'Grant project access',
      description:
        'Grants project access to the account associated with the specified email address',
      tags: ['Project'],
      operationId: 'grantPermissionToProject',
      responses: {
        '200': {
          description: 'Granted project access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectPermissionSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GrantPermissionToProjectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    describeRoute({
      summary: 'Revoke project access',
      description:
        "Revokes project access from the user associted with the specified permisison `id`. You can retrieve a user's permission `id` by listing project access.",
      tags: ['Project'],
      operationId: 'revokePermissionFromProject',
      responses: {
        '200': {
          description: 'Revoked project access',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectPermissionSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          permission_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/jwks',
    describeRoute({
      summary: 'Returns all available JWKS URLs for a project',
      description:
        'Returns all the available JWKS URLs that can be used for verifying JWTs used as the authentication mechanism for the specified project.\n',
      tags: ['Project'],
      operationId: 'getProjectJWKS',
      responses: {
        '200': {
          description: 'The JWKS URLs available for the project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectJWKSResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/jwks',
    describeRoute({
      summary: 'Adds a JWKS URL to a project',
      description:
        'Add a new JWKS URL to a project, such that it can be used for verifying JWTs used as the authentication mechanism for the specified project.\n\nThe URL must be a valid HTTPS URL that returns a JSON Web Key Set.\n\nThe `provider_name` field allows you to specify which authentication provider you\'re using (e.g., Clerk, Auth0, AWS Cognito, etc.).\n\nThe `branch_id` can be used to specify on which branches the JWKS URL will be accepted. If not specified, then it will work on any branch.\n\nThe `role_names` can be used to specify for which roles the JWKS URL will be accepted.\n\nThe `jwt_audience` can be used to specify which "aud" values should be accepted by Neon in the JWTs that are used for authentication.\n',
      tags: ['Project'],
      operationId: 'addProjectJWKS',
      responses: {
        '201': {
          description: "The JWKS URL was added to the project's authentication connections",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JWKSCreationOperationSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddProjectJWKSRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    describeRoute({
      summary: 'Delete a JWKS URL',
      description: 'Deletes a JWKS URL from the specified project',
      tags: ['Project'],
      operationId: 'deleteProjectJWKS',
      responses: {
        '200': {
          description: 'Deleted a JWKS URL from the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(JWKSSchema)) },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          jwks_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/connection_uri',
    describeRoute({
      summary: 'Get a connection URI',
      description:
        'Retrieves a connection URI for the specified database.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `database_name` by listing the databases for a branch.\nYou can obtain a `role_name` by listing the roles for a branch.\n',
      tags: ['Project'],
      operationId: 'getConnectionURI',
      responses: {
        '200': {
          description: 'Returned the connection URI',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConnectionURIResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
          endpoint_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          ),
          database_name: Schema.String,
          role_name: Schema.String,
          pooled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches',
    describeRoute({
      summary: 'Get a list of branches',
      description:
        'Retrieves a list of branches for the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n\nEach Neon project has a root branch named `main`.\nA `branch_id` value has a `br-` prefix.\nA project may contain child branches that were branched from `main` or from another branch.\nA parent branch is identified by the `parent_id` value, which is the `id` of the parent branch.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n',
      tags: ['Branch'],
      operationId: 'listProjectBranches',
      responses: {
        '200': {
          description: 'Returned a list of branches for the specified project',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BranchesResponseSchema
                    const M1 = AnnotationsMapResponseSchema
                    const M2 = CursorPaginationResponseSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              example: {
                branches: [
                  {
                    id: 'br-aged-salad-637688',
                    project_id: 'shiny-wind-028834',
                    name: 'main',
                    current_state: 'ready',
                    state_changed_at: '2022-11-30T20:09:48Z',
                    logical_size: 28,
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-23T17:42:26Z',
                    data_transfer_bytes: 1000000,
                    written_data_bytes: 100800,
                    compute_time_seconds: 100,
                    active_time_seconds: 100,
                    cpu_used_sec: 100,
                    default: true,
                    protected: false,
                    creation_source: 'console',
                  },
                  {
                    id: 'br-sweet-breeze-497520',
                    project_id: 'shiny-wind-028834',
                    parent_id: 'br-aged-salad-637688',
                    parent_lsn: '0/1DE2850',
                    name: 'dev2',
                    current_state: 'ready',
                    state_changed_at: '2022-11-30T20:09:48Z',
                    logical_size: 28,
                    created_at: '2022-11-30T19:09:48Z',
                    updated_at: '2022-11-30T19:09:49Z',
                    data_transfer_bytes: 1000000,
                    written_data_bytes: 100800,
                    compute_time_seconds: 100,
                    active_time_seconds: 100,
                    cpu_used_sec: 100,
                    default: true,
                    protected: false,
                    creation_source: 'console',
                  },
                  {
                    id: 'br-raspy-hill-832856',
                    project_id: 'shiny-wind-028834',
                    parent_id: 'br-aged-salad-637688',
                    parent_lsn: '0/19623D8',
                    name: 'dev1',
                    current_state: 'ready',
                    state_changed_at: '2022-11-30T20:09:48Z',
                    logical_size: 21,
                    created_at: '2022-11-30T17:36:57Z',
                    updated_at: '2022-11-30T17:36:57Z',
                    data_transfer_bytes: 1000000,
                    written_data_bytes: 100800,
                    compute_time_seconds: 100,
                    active_time_seconds: 100,
                    cpu_used_sec: 100,
                    default: true,
                    protected: false,
                    creation_source: 'console',
                  },
                ],
                annotations: {
                  'br-aged-salad-637688': {
                    object: { type: 'console/branch', id: 'br-aged-salad-637688' },
                    value: { 'vercel-commit-ref': 'test' },
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-23T17:42:26Z',
                  },
                },
                pagination: {
                  next: 'eyJjcmVhdGV',
                  previous: 'eyJjcmVhdGV',
                  sort_by: 'updated_at',
                  sort_order: 'desc',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['name', 'created_at', 'updated_at']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
          ),
          cursor: Schema.optionalKey(Schema.String),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(10000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches',
    describeRoute({
      summary: 'Create a branch',
      description:
        "Creates a branch in the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n\nThis method does not require a request body, but you can specify one to create a compute endpoint for the branch or to select a non-default parent branch.\nThe default behavior is to create a branch from the project's default branch with no compute endpoint, and the branch name is auto-generated.\nThere is a maximum of one read-write endpoint per branch.\nA branch can have multiple read-only endpoints.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      tags: ['Branch'],
      operationId: 'createProjectBranch',
      responses: { '201': CreatedBranchResponse, default: GeneralErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BranchCreateRequestSchema
          const M1 = AnnotationCreateValueRequestSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/count',
    describeRoute({
      summary: 'Get the total number of branches in a project',
      description:
        'Retrieves the total number of branches in the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n',
      tags: ['Branch'],
      operationId: 'countProjectBranches',
      responses: {
        '200': {
          description: 'Returned a count of branches for the specified project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchesCountResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    describeRoute({
      summary: 'Get branch details',
      description:
        "Retrieves information about the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `branch_id` by listing the project's branches.\nA `branch_id` value has a `br-` prefix.\n\nEach Neon project is initially created with a root and default branch named `main`.\nA project can contain one or more branches.\nA parent branch is identified by a `parent_id` value, which is the `id` of the parent branch.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      tags: ['Branch'],
      operationId: 'getProjectBranch',
      responses: {
        '200': {
          description: 'Returned information about the specified branch',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = BranchResponseSchema
                    const M1 = AnnotationResponseSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              example: {
                branch: {
                  id: 'br-aged-salad-637688',
                  project_id: 'shiny-wind-028834',
                  name: 'main',
                  current_state: 'ready',
                  state_changed_at: '2022-11-30T20:09:48Z',
                  logical_size: 28,
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:26Z',
                  data_transfer_bytes: 1000000,
                  written_data_bytes: 100800,
                  compute_time_seconds: 100,
                  active_time_seconds: 100,
                  cpu_used_sec: 100,
                  default: true,
                  protected: false,
                  creation_source: 'console',
                },
                annotation: {
                  object: { type: 'console/branch', id: 'br-aged-salad-637688' },
                  value: { 'vercel-commit-ref': 'test' },
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:26Z',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    describeRoute({
      summary: 'Delete a branch',
      description:
        "Deletes the specified branch from a project, and places\nall compute endpoints into an idle state, breaking existing client connections.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `branch_id` by listing the project's branches.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n\nWhen a successful response status is received, the compute endpoints are still active,\nand the branch is not yet deleted from storage.\nThe deletion occurs after all operations finish.\nYou cannot delete a project's root or default branch, and you cannot delete a branch that has a child branch.\nA project must have at least one branch.\n",
      tags: ['Branch'],
      operationId: 'deleteProjectBranch',
      responses: {
        '200': {
          description: 'Deleted the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchOperationsSchema)),
              example: {
                branch: {
                  id: 'br-aged-salad-637688',
                  project_id: 'shiny-wind-028834',
                  name: 'main',
                  current_state: 'ready',
                  state_changed_at: '2022-11-30T20:09:48Z',
                  logical_size: 28,
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:26Z',
                  data_transfer_bytes: 1000000,
                  written_data_bytes: 100800,
                  compute_time_seconds: 100,
                  active_time_seconds: 100,
                  cpu_used_sec: 100,
                  default: true,
                  protected: false,
                  creation_source: 'console',
                },
                operations: [
                  {
                    id: 'b6afbc21-2990-4a76-980b-b57d8c2948f2',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-sweet-breeze-497520',
                    endpoint_id: 'ep-soft-violet-752733',
                    action: 'suspend_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-01T19:53:05Z',
                    updated_at: '2022-12-01T19:53:05Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: 'b6afbc21-2990-4a76-980b-b57d8c2948f2',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-sweet-breeze-497520',
                    action: 'delete_timeline',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-01T19:53:05Z',
                    updated_at: '2022-12-01T19:53:05Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        '204': { description: "Returned if the branch doesn't exist or has already been deleted" },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    describeRoute({
      tags: ['Branch'],
      summary: 'Update a branch',
      description:
        "Updates the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor more information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      operationId: 'updateProjectBranch',
      responses: {
        '200': {
          description: 'Updated the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchOperationsSchema)),
              example: {
                branch: {
                  id: 'br-icy-dream-250089',
                  project_id: 'shiny-wind-028834',
                  parent_id: 'br-aged-salad-637688',
                  parent_lsn: '0/1E19478',
                  name: 'mybranch',
                  current_state: 'ready',
                  state_changed_at: '2022-11-30T20:09:48Z',
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:26Z',
                  data_transfer_bytes: 1000000,
                  written_data_bytes: 100800,
                  compute_time_seconds: 100,
                  active_time_seconds: 100,
                  cpu_used_sec: 100,
                  default: true,
                  protected: false,
                  creation_source: 'console',
                },
                operations: [],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BranchUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    describeRoute({
      tags: ['Branch'],
      summary: 'Restore a branch',
      description: "Restores a branch to an earlier state in its own or another branch's history",
      operationId: 'restoreProjectBranch',
      responses: {
        '200': {
          description: 'Updated the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchOperationsSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BranchRestoreRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    describeRoute({
      tags: ['Branch'],
      summary: 'Get the database schema',
      description:
        "Retrieves the schema from the specified database. The `lsn` and `timestamp` values cannot be specified at the same time. If both are omitted, the database schema is retrieved from database's head.",
      operationId: 'getProjectBranchSchema',
      responses: {
        '200': {
          description: 'Schema definition',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchSchemaResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db_name: Schema.String,
          lsn: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    describeRoute({
      tags: ['Branch'],
      summary: "Compare the database schema with another branch's schema",
      description:
        "Compares the schema from the specified database with another branch's schema. Hidden from the public spec.",
      operationId: 'getProjectBranchSchemaComparison',
      responses: {
        '200': {
          description: 'Difference between the schemas',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchSchemaCompareResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          base_branch_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          ),
          db_name: Schema.String,
          lsn: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
          base_lsn: Schema.optionalKey(Schema.String),
          base_timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    describeRoute({
      tags: ['Branch'],
      summary: 'Set branch as default',
      description:
        "Sets the specified branch as the project's default branch.\nThe default designation is automatically removed from the previous default branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor more information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      operationId: 'setDefaultProjectBranch',
      responses: {
        '200': {
          description: 'Updated the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchOperationsSchema)),
              example: {
                branch: {
                  cpu_used_sec: 1,
                  active_time_seconds: 1,
                  compute_time_seconds: 1,
                  written_data_bytes: 100,
                  data_transfer_bytes: 100,
                  id: 'br-icy-dream-250089',
                  project_id: 'shiny-wind-028834',
                  parent_id: 'br-aged-salad-637688',
                  parent_lsn: '0/1E19478',
                  name: 'mybranch',
                  current_state: 'ready',
                  state_changed_at: '2022-11-30T20:09:48Z',
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:26Z',
                  default: true,
                  protected: false,
                  creation_source: 'console',
                },
                operations: [],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    describeRoute({
      summary: 'Get a list of branch endpoints',
      description:
        "Retrieves a list of compute endpoints for the specified branch.\nNeon permits only one read-write compute endpoint per branch.\nA branch can have multiple read-only compute endpoints.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\n",
      tags: ['Branch'],
      operationId: 'listProjectBranchEndpoints',
      responses: {
        '200': {
          description: 'Returned a list of endpoints for the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointsResponseSchema)),
              example: {
                endpoints: [
                  {
                    host: 'ep-little-smoke-851426.us-east-2.aws.neon.tech',
                    id: 'ep-little-smoke-851426',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-aged-salad-637688',
                    autoscaling_limit_min_cu: 1,
                    autoscaling_limit_max_cu: 1,
                    region_id: 'aws-us-east-2',
                    type: 'read_write',
                    current_state: 'idle',
                    settings: { pg_settings: {} },
                    pooler_enabled: false,
                    pooler_mode: 'transaction',
                    disabled: false,
                    passwordless_access: true,
                    last_active: '2022-11-23T17:00:00Z',
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-30T18:25:21Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                    creation_source: 'console',
                    provisioner: 'k8s-pod',
                    suspend_timeout_seconds: 10800,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    describeRoute({
      summary: 'Get a list of databases',
      description:
        "Retrieves a list of databases for the specified branch.\nA branch can have multiple databases.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      tags: ['Branch'],
      operationId: 'listProjectBranchDatabases',
      responses: {
        '200': {
          description: 'Returned a list of databases of the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabasesResponseSchema)),
              example: {
                databases: [
                  {
                    id: 834686,
                    branch_id: 'br-aged-salad-637688',
                    name: 'main',
                    owner_name: 'casey',
                    created_at: '2022-11-30T18:25:15Z',
                    updated_at: '2022-11-30T18:25:15Z',
                  },
                  {
                    id: 834686,
                    branch_id: 'br-aged-salad-637688',
                    name: 'mydb',
                    owner_name: 'casey',
                    created_at: '2022-10-30T17:14:13Z',
                    updated_at: '2022-10-30T17:14:13Z',
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    describeRoute({
      tags: ['Branch'],
      summary: 'Create a database',
      description:
        "Creates a database in the specified branch.\nA branch can have multiple databases.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      operationId: 'createProjectBranchDatabase',
      responses: {
        '201': {
          description: 'Created a database in the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseOperationsSchema)),
              example: {
                database: {
                  id: 876692,
                  branch_id: 'br-aged-salad-637688',
                  name: 'mydb',
                  owner_name: 'casey',
                  created_at: '2022-12-04T00:15:04Z',
                  updated_at: '2022-12-04T00:15:04Z',
                },
                operations: [
                  {
                    id: '39426015-db00-40fa-85c5-1c7072df46d0',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-aged-salad-637688',
                    endpoint_id: 'ep-little-smoke-851426',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-04T00:15:04Z',
                    updated_at: '2022-12-04T00:15:04Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: 'b7483d4e-33da-4d40-b319-ac858d4d3e69',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-aged-salad-637688',
                    endpoint_id: 'ep-little-smoke-851426',
                    action: 'suspend_compute',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-04T00:15:04Z',
                    updated_at: '2022-12-04T00:15:04Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatabaseCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    describeRoute({
      summary: 'Get database details',
      description:
        "Retrieves information about the specified database.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      tags: ['Branch'],
      operationId: 'getProjectBranchDatabase',
      responses: {
        '200': {
          description: 'Returned the database details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseResponseSchema)),
              example: {
                database: {
                  id: 834686,
                  branch_id: 'br-aged-salad-637688',
                  name: 'main',
                  owner_name: 'casey',
                  created_at: '2022-11-30T18:25:15Z',
                  updated_at: '2022-11-30T18:25:15Z',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    describeRoute({
      summary: 'Delete a database',
      description:
        "Deletes the specified database from the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      tags: ['Branch'],
      operationId: 'deleteProjectBranchDatabase',
      responses: {
        '200': {
          description: 'Deleted the specified database',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseOperationsSchema)),
              example: {
                database: {
                  id: 851537,
                  branch_id: 'br-raspy-hill-832856',
                  name: 'mydb',
                  owner_name: 'casey',
                  created_at: '2022-12-01T19:41:46Z',
                  updated_at: '2022-12-01T19:41:46Z',
                },
                operations: [
                  {
                    id: '9ef1c2ed-dce4-43aa-bae8-78aea636bf8a',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-raspy-hill-832856',
                    endpoint_id: 'ep-steep-bush-777093',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-01T19:51:41Z',
                    updated_at: '2022-12-01T19:51:41Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: '42dafb46-f861-497b-ae89-f2bec54f4966',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-raspy-hill-832856',
                    endpoint_id: 'ep-steep-bush-777093',
                    action: 'suspend_compute',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-01T19:51:41Z',
                    updated_at: '2022-12-01T19:51:41Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        '204': {
          description: "Returned if the database doesn't exist or has already been deleted",
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    describeRoute({
      tags: ['Branch'],
      summary: 'Update a database',
      description:
        "Updates the specified database in the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      operationId: 'updateProjectBranchDatabase',
      responses: {
        '200': {
          description: 'Updated the database',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatabaseOperationsSchema)),
              example: {
                database: {
                  id: 876692,
                  branch_id: 'br-aged-salad-637688',
                  name: 'mydb',
                  owner_name: 'sally',
                  created_at: '2022-12-04T00:15:04Z',
                  updated_at: '2022-12-04T00:15:04Z',
                },
                operations: [
                  {
                    id: '9ef1c2ed-dce4-43aa-bae8-78aea636bf8a',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-aged-salad-637688',
                    endpoint_id: 'ep-little-smoke-851426',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-04T00:21:01Z',
                    updated_at: '2022-12-04T00:21:01Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: '42dafb46-f861-497b-ae89-f2bec54f4966',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-aged-salad-637688',
                    endpoint_id: 'ep-little-smoke-851426',
                    action: 'suspend_compute',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-04T00:21:01Z',
                    updated_at: '2022-12-04T00:21:01Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatabaseUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    describeRoute({
      summary: 'Get a list of roles',
      description:
        "Retrieves a list of Postgres roles from the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      tags: ['Branch'],
      operationId: 'listProjectBranchRoles',
      responses: {
        '200': {
          description: 'Returned a list of roles from the specified branch.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RolesResponseSchema)),
              example: {
                roles: [
                  {
                    branch_id: 'br-aged-salad-637688',
                    name: 'casey',
                    protected: false,
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-23T17:42:25Z',
                  },
                  {
                    branch_id: 'br-aged-salad-637688',
                    name: 'thomas',
                    protected: false,
                    created_at: '2022-10-22T17:38:21Z',
                    updated_at: '2022-10-22T17:38:21Z',
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    describeRoute({
      summary: 'Create a role',
      description:
        "Creates a Postgres role in the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n\nConnections established to the active compute endpoint will be dropped.\nIf the compute endpoint is idle, the endpoint becomes active for a short period of time and is suspended afterward.\n",
      tags: ['Branch'],
      operationId: 'createProjectBranchRole',
      responses: {
        '201': {
          description: 'Created a role in the specified branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RoleOperationsSchema)),
              example: {
                role: {
                  branch_id: 'br-noisy-sunset-458773',
                  name: 'sally',
                  password: 'Onf1AjayKwe0',
                  protected: false,
                  created_at: '2022-12-03T11:58:29Z',
                  updated_at: '2022-12-03T11:58:29Z',
                },
                operations: [
                  {
                    id: '2c2be371-d5ac-4db5-8b68-79f05e8bc287',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-noisy-sunset-458773',
                    endpoint_id: 'ep-small-pine-767857',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T11:58:29Z',
                    updated_at: '2022-12-03T11:58:29Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    describeRoute({
      summary: 'Get role details',
      description:
        'Retrieves details about the specified role.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project\'s branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nIn Neon, the terms "role" and "user" are synonymous.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n',
      tags: ['Branch'],
      operationId: 'getProjectBranchRole',
      responses: {
        '200': {
          description: 'Returned details for the specified role',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RoleResponseSchema)),
              example: {
                role: {
                  branch_id: 'br-noisy-sunset-458773',
                  name: 'casey',
                  protected: false,
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-23T17:42:25Z',
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    describeRoute({
      summary: 'Delete a role',
      description:
        "Deletes the specified Postgres role from the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      tags: ['Branch'],
      operationId: 'deleteProjectBranchRole',
      responses: {
        '200': {
          description: 'Deleted the specified role from the branch',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RoleOperationsSchema)),
              example: {
                role: {
                  branch_id: 'br-raspy-hill-832856',
                  name: 'thomas',
                  protected: false,
                  created_at: '2022-12-01T14:36:23Z',
                  updated_at: '2022-12-01T14:36:23Z',
                },
                operations: [
                  {
                    id: 'db646be3-eace-4910-9f60-8150823c5cb8',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-raspy-hill-832856',
                    endpoint_id: 'ep-steep-bush-777093',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-01T19:48:11Z',
                    updated_at: '2022-12-01T19:48:11Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: 'ab94cdad-7630-4943-a55e-5a0952d2e598',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-raspy-hill-832856',
                    endpoint_id: 'ep-steep-bush-777093',
                    action: 'suspend_compute',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-01T19:48:11Z',
                    updated_at: '2022-12-01T19:48:11Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        '204': { description: "Returned if the role doesn't exist or has already been deleted" },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    describeRoute({
      summary: 'Get role password',
      description:
        "Retrieves the password for the specified Postgres role, if possible.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      tags: ['Branch'],
      operationId: 'getProjectBranchRolePassword',
      responses: {
        '200': {
          description: 'Returned password for the specified role',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RolePasswordResponseSchema)),
              example: { password: 'mypass' },
            },
          },
        },
        '404': {
          description: 'Role not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        '412': {
          description: 'Storing passwords is disabled',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GeneralErrorSchema)) },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    describeRoute({
      summary: 'Reset the role password',
      description:
        "Resets the password for the specified Postgres role.\nReturns a new password and operations. The new password is ready to use when the last operation finishes.\nThe old password remains valid until last operation finishes.\nConnections to the compute endpoint are dropped. If idle,\nthe compute endpoint becomes active for a short period of time.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      tags: ['Branch'],
      operationId: 'resetProjectBranchRolePassword',
      responses: {
        '200': {
          description: 'Reset the passsword for the specified role',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RoleOperationsSchema)),
              example: {
                role: {
                  branch_id: 'br-noisy-sunset-458773',
                  name: 'sally',
                  password: 'ClfD0aVuK3eK',
                  protected: false,
                  created_at: '2022-12-03T12:39:39Z',
                  updated_at: '2022-12-03T12:58:18Z',
                },
                operations: [
                  {
                    id: '6bef07a0-ebca-40cd-9100-7324036cfff2',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-noisy-sunset-458773',
                    endpoint_id: 'ep-small-pine-767857',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T12:58:18Z',
                    updated_at: '2022-12-03T12:58:18Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: '16b5bfca-4697-4194-a338-d2cdc9aca2af',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-noisy-sunset-458773',
                    endpoint_id: 'ep-small-pine-767857',
                    action: 'suspend_compute',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-03T12:58:18Z',
                    updated_at: '2022-12-03T12:58:18Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    describeRoute({
      summary: 'Get the list of VPC endpoint restrictions',
      description:
        'Retrieves the list of VPC endpoint restrictions for the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Project'],
      operationId: 'listProjectVPCEndpoints',
      responses: {
        '200': {
          description: 'The list of configured VPC endpoint restrictions for the specified project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VPCEndpointsResponseSchema)),
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    describeRoute({
      summary: 'Assign or update a VPC endpoint restriction',
      description:
        'Configures the specified VPC endpoint as restriction for the project,\nor updates the existing restriction. When a VPC endpoint is assigned\nas a restriction, only connections from this specific VPC are accepted.\nNote that a VPC endpoint can only used as a restriction on a project\nafter it has been assigned to the parent organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Project'],
      operationId: 'assignProjectVPCEndpoint',
      responses: {
        '200': {
          description:
            'Configured the specified VPC endpoint as a restriction for the specified project.',
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VPCEndpointAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    describeRoute({
      summary: 'Delete a VPC endpoint',
      description:
        'Deletes the specified VPC endpoint restriction from the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
      tags: ['Project'],
      operationId: 'deleteProjectVPCEndpoint',
      responses: {
        '200': {
          description: 'Deleted the specified VPC endpoint restriction from the specified project',
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints',
    describeRoute({
      summary: 'Get a list of compute endpoints',
      description:
        'Retrieves a list of compute endpoints for the specified project.\nA compute endpoint is a Neon compute instance.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n',
      tags: ['Endpoint'],
      operationId: 'listProjectEndpoints',
      responses: {
        '200': {
          description: 'Returned a list of endpoints for the specified project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointsResponseSchema)),
              example: {
                endpoints: [
                  {
                    host: 'ep-little-smoke-851426.us-east-2.aws.neon.tech',
                    creation_source: 'console',
                    suspend_timeout_seconds: 10800,
                    provisioner: 'k8s-pod',
                    id: 'ep-little-smoke-851426',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-aged-salad-637688',
                    autoscaling_limit_min_cu: 1,
                    autoscaling_limit_max_cu: 1,
                    region_id: 'aws-us-east-2',
                    type: 'read_write',
                    current_state: 'idle',
                    settings: { pg_settings: {} },
                    pooler_enabled: false,
                    pooler_mode: 'transaction',
                    disabled: false,
                    passwordless_access: true,
                    last_active: '2022-11-23T17:00:00Z',
                    created_at: '2022-11-23T17:42:25Z',
                    updated_at: '2022-11-30T18:25:21Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                  },
                  {
                    host: 'ep-steep-bush-777093.us-east-2.aws.neon.tech',
                    creation_source: 'console',
                    suspend_timeout_seconds: 10800,
                    provisioner: 'k8s-pod',
                    id: 'ep-steep-bush-777093',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-raspy-hill-832856',
                    autoscaling_limit_min_cu: 1,
                    autoscaling_limit_max_cu: 1,
                    region_id: 'aws-us-east-2',
                    type: 'read_write',
                    current_state: 'idle',
                    settings: { pg_settings: {} },
                    pooler_enabled: false,
                    pooler_mode: 'transaction',
                    disabled: false,
                    passwordless_access: true,
                    last_active: '2022-11-30T17:00:00Z',
                    created_at: '2022-11-30T17:36:57Z',
                    updated_at: '2022-11-30T18:42:58Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                  },
                  {
                    host: 'ep-soft-violet-752733.us-east-2.aws.neon.tech',
                    creation_source: 'console',
                    suspend_timeout_seconds: 10800,
                    provisioner: 'k8s-pod',
                    id: 'ep-soft-violet-752733',
                    project_id: 'shiny-wind-028834',
                    branch_id: 'br-sweet-breeze-497520',
                    autoscaling_limit_min_cu: 1,
                    autoscaling_limit_max_cu: 1,
                    region_id: 'aws-us-east-2',
                    type: 'read_write',
                    current_state: 'idle',
                    settings: { pg_settings: {} },
                    pooler_enabled: false,
                    pooler_mode: 'transaction',
                    disabled: false,
                    passwordless_access: true,
                    last_active: '2022-11-30T19:00:00Z',
                    created_at: '2022-11-30T19:09:48Z',
                    updated_at: '2022-11-30T19:14:51Z',
                    proxy_host: 'us-east-2.aws.neon.tech',
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints',
    describeRoute({
      summary: 'Create a compute endpoint',
      description:
        "Creates a compute endpoint for the specified branch.\nAn endpoint is a Neon compute instance.\nThere is a maximum of one read-write compute endpoint per branch.\nIf the specified branch already has a read-write compute endpoint, the operation fails.\nA branch can have multiple read-only compute endpoints.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain `branch_id` by listing the project's branches.\nA `branch_id` has a `br-` prefix.\nFor supported regions and `region_id` values, see [Regions](https://neon.tech/docs/introduction/regions/).\nFor more information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      tags: ['Endpoint'],
      operationId: 'createProjectEndpoint',
      responses: {
        '201': {
          description: 'Created a compute endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointOperationsSchema)),
              example: {
                endpoint: {
                  host: 'ep-shrill-thunder-454069.us-east-2.aws.neon.tech',
                  id: 'ep-shrill-thunder-454069',
                  project_id: 'bitter-meadow-966132',
                  branch_id: 'br-proud-paper-090813',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'init',
                  pending_state: 'active',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  created_at: '2022-12-03T15:37:07Z',
                  updated_at: '2022-12-03T15:37:07Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  suspend_timeout_seconds: 10800,
                  provisioner: 'k8s-pod',
                },
                operations: [
                  {
                    id: '874f8bfe-f51d-4c61-85af-a29bea73e0e2',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'start_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:37:07Z',
                    updated_at: '2022-12-03T15:37:07Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EndpointCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    describeRoute({
      summary: 'Get a compute endpoint',
      description:
        "Retrieves information about the specified compute endpoint.\nA compute endpoint is a Neon compute instance.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      tags: ['Endpoint'],
      operationId: 'getProjectEndpoint',
      responses: {
        '200': {
          description: 'Returned information about the specified endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointResponseSchema)),
              example: {
                endpoint: {
                  host: 'ep-little-smoke-851426.us-east-2.aws.neon.tech',
                  id: 'ep-little-smoke-851426',
                  project_id: 'shiny-wind-028834',
                  branch_id: 'br-aged-salad-637688',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'idle',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  last_active: '2022-11-23T17:00:00Z',
                  created_at: '2022-11-23T17:42:25Z',
                  updated_at: '2022-11-30T18:25:21Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  provisioner: 'k8s-pod',
                  suspend_timeout_seconds: 10800,
                },
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    describeRoute({
      summary: 'Delete a compute endpoint',
      description:
        "Delete the specified compute endpoint.\nA compute endpoint is a Neon compute instance.\nDeleting a compute endpoint drops existing network connections to the compute endpoint.\nThe deletion is completed when last operation in the chain finishes successfully.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      tags: ['Endpoint'],
      operationId: 'deleteProjectEndpoint',
      responses: {
        '200': {
          description: 'Deleted the specified compute endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointOperationsSchema)),
              example: {
                endpoint: {
                  host: 'ep-steep-bush-777093.us-east-2.aws.neon.tech',
                  id: 'ep-steep-bush-777093',
                  project_id: 'shiny-wind-028834',
                  branch_id: 'br-raspy-hill-832856',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'idle',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  last_active: '2022-12-03T15:00:00Z',
                  created_at: '2022-12-03T15:37:07Z',
                  updated_at: '2022-12-03T15:49:10Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  provisioner: 'k8s-pod',
                  suspend_timeout_seconds: 10800,
                },
                operations: [
                  {
                    id: 'fd11748e-3c68-458f-b9e3-66d409e3eef0',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'suspend_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        '204': {
          description: "Returned if the endpoint doesn't exist or has already been deleted",
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    describeRoute({
      tags: ['Endpoint'],
      summary: 'Update a compute endpoint',
      description:
        "Updates the specified compute endpoint.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` and `branch_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix. A `branch_id` has a `br-` prefix.\n For more information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n\nIf the returned list of operations is not empty, the compute endpoint is not ready to use.\nThe client must wait for the last operation to finish before using the compute endpoint.\nIf the compute endpoint was idle before the update, it becomes active for a short period of time,\nand the control plane suspends it again after the update.\n",
      operationId: 'updateProjectEndpoint',
      responses: {
        '200': {
          description: 'Updated the specified compute endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointOperationsSchema)),
              example: {
                endpoint: {
                  host: 'ep-steep-bush-777093.us-east-2.aws.neon.tech',
                  id: 'ep-steep-bush-777093',
                  project_id: 'shiny-wind-028834',
                  branch_id: 'br-raspy-hill-832856',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'idle',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  last_active: '2022-12-03T15:00:00Z',
                  created_at: '2022-12-03T15:37:07Z',
                  updated_at: '2022-12-03T15:49:10Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  provisioner: 'k8s-pod',
                  suspend_timeout_seconds: 10800,
                },
                operations: [
                  {
                    id: '3fc98ab8-f191-47b8-a427-5eb668ccc5b9',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'apply_config',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: '9ffda74b-a582-4cff-b0f0-aaa8d14b8e6a',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'suspend_compute',
                    status: 'scheduling',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EndpointUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    describeRoute({
      summary: 'Start a compute endpoint',
      description:
        "Starts a compute endpoint. The compute endpoint is ready to use\nafter the last operation in chain finishes successfully.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      tags: ['Endpoint'],
      operationId: 'startProjectEndpoint',
      responses: {
        '200': {
          description: 'Started the specified compute endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointOperationsSchema)),
              example: {
                endpoint: {
                  host: 'ep-steep-bush-777093.us-east-2.aws.neon.tech',
                  id: 'ep-steep-bush-777093',
                  project_id: 'shiny-wind-028834',
                  branch_id: 'br-raspy-hill-832856',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'idle',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  last_active: '2022-12-03T15:00:00Z',
                  created_at: '2022-12-03T15:37:07Z',
                  updated_at: '2022-12-03T15:49:10Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  provisioner: 'k8s-pod',
                  suspend_timeout_seconds: 10800,
                },
                operations: [
                  {
                    id: 'e061087e-3c99-4856-b9c8-6b7751a253af',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'start_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    describeRoute({
      summary: 'Suspend a compute endpoint',
      description:
        "Suspend the specified compute endpoint\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      tags: ['Endpoint'],
      operationId: 'suspendProjectEndpoint',
      responses: {
        '200': {
          description: 'Suspended the specified endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointOperationsSchema)),
              example: {
                endpoint: {
                  host: 'ep-steep-bush-777093.us-east-2.aws.neon.tech',
                  id: 'ep-steep-bush-777093',
                  project_id: 'shiny-wind-028834',
                  branch_id: 'br-raspy-hill-832856',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'idle',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  last_active: '2022-12-03T15:00:00Z',
                  created_at: '2022-12-03T15:37:07Z',
                  updated_at: '2022-12-03T15:49:10Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  provisioner: 'k8s-pod',
                  suspend_timeout_seconds: 10800,
                },
                operations: [
                  {
                    id: 'e061087e-3c99-4856-b9c8-6b7751a253af',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'suspend_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    describeRoute({
      summary: 'Restart a compute endpoint',
      description:
        "Restart the specified compute endpoint: suspend immediately followed by start operations.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      tags: ['Endpoint'],
      operationId: 'restartProjectEndpoint',
      responses: {
        '200': {
          description: 'Restarted endpoint',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndpointOperationsSchema)),
              example: {
                endpoint: {
                  host: 'ep-steep-bush-777093.us-east-2.aws.neon.tech',
                  id: 'ep-steep-bush-777093',
                  project_id: 'shiny-wind-028834',
                  branch_id: 'br-raspy-hill-832856',
                  autoscaling_limit_min_cu: 1,
                  autoscaling_limit_max_cu: 1,
                  region_id: 'aws-us-east-2',
                  type: 'read_write',
                  current_state: 'idle',
                  settings: { pg_settings: {} },
                  pooler_enabled: false,
                  pooler_mode: 'transaction',
                  disabled: false,
                  passwordless_access: true,
                  last_active: '2022-12-03T15:00:00Z',
                  created_at: '2022-12-03T15:37:07Z',
                  updated_at: '2022-12-03T15:49:10Z',
                  proxy_host: 'us-east-2.aws.neon.tech',
                  creation_source: 'console',
                  provisioner: 'k8s-pod',
                  suspend_timeout_seconds: 10800,
                },
                operations: [
                  {
                    id: 'e061087e-3c99-4856-b9c8-6b7751a253af',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'suspend_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                  {
                    id: 'e061087e-3c99-4856-b9c8-6b7751a253af',
                    project_id: 'bitter-meadow-966132',
                    branch_id: 'br-proud-paper-090813',
                    endpoint_id: 'ep-shrill-thunder-454069',
                    action: 'start_compute',
                    status: 'running',
                    failures_count: 0,
                    created_at: '2022-12-03T15:51:06Z',
                    updated_at: '2022-12-03T15:51:06Z',
                    total_duration_ms: 100,
                  },
                ],
              },
            },
          },
        },
        default: GeneralErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
