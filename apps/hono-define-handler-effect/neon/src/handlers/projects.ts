import { Hono } from 'hono'
import {
  getProjectsProjectIdOperationsOperationIdHandler,
  getProjectsHandler,
  postProjectsHandler,
  getProjectsSharedHandler,
  getProjectsProjectIdHandler,
  deleteProjectsProjectIdHandler,
  patchProjectsProjectIdHandler,
  getProjectsProjectIdOperationsHandler,
  getProjectsProjectIdPermissionsHandler,
  postProjectsProjectIdPermissionsHandler,
  deleteProjectsProjectIdPermissionsPermissionIdHandler,
  getProjectsProjectIdJwksHandler,
  postProjectsProjectIdJwksHandler,
  deleteProjectsProjectIdJwksJwksIdHandler,
  getProjectsProjectIdConnectionUriHandler,
  getProjectsProjectIdBranchesHandler,
  postProjectsProjectIdBranchesHandler,
  getProjectsProjectIdBranchesCountHandler,
  getProjectsProjectIdBranchesBranchIdHandler,
  deleteProjectsProjectIdBranchesBranchIdHandler,
  patchProjectsProjectIdBranchesBranchIdHandler,
  postProjectsProjectIdBranchesBranchIdRestoreHandler,
  getProjectsProjectIdBranchesBranchIdSchemaHandler,
  getProjectsProjectIdBranchesBranchIdCompareSchemaHandler,
  postProjectsProjectIdBranchesBranchIdSetAsDefaultHandler,
  getProjectsProjectIdBranchesBranchIdEndpointsHandler,
  getProjectsProjectIdBranchesBranchIdDatabasesHandler,
  postProjectsProjectIdBranchesBranchIdDatabasesHandler,
  getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler,
  deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler,
  patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler,
  getProjectsProjectIdBranchesBranchIdRolesHandler,
  postProjectsProjectIdBranchesBranchIdRolesHandler,
  getProjectsProjectIdBranchesBranchIdRolesRoleNameHandler,
  deleteProjectsProjectIdBranchesBranchIdRolesRoleNameHandler,
  getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordHandler,
  postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordHandler,
  getProjectsProjectIdVpcEndpointsHandler,
  postProjectsProjectIdVpcEndpointsVpcEndpointIdHandler,
  deleteProjectsProjectIdVpcEndpointsVpcEndpointIdHandler,
  getProjectsProjectIdEndpointsHandler,
  postProjectsProjectIdEndpointsHandler,
  getProjectsProjectIdEndpointsEndpointIdHandler,
  deleteProjectsProjectIdEndpointsEndpointIdHandler,
  patchProjectsProjectIdEndpointsEndpointIdHandler,
  postProjectsProjectIdEndpointsEndpointIdStartHandler,
  postProjectsProjectIdEndpointsEndpointIdSuspendHandler,
  postProjectsProjectIdEndpointsEndpointIdRestartHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/:project_id/operations/:operation_id',
    getProjectsProjectIdOperationsOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects',
    getProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/shared',
    getProjectsSharedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id',
    getProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id',
    deleteProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:project_id',
    patchProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/operations',
    getProjectsProjectIdOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/permissions',
    getProjectsProjectIdPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/permissions',
    postProjectsProjectIdPermissionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/permissions/:permission_id',
    deleteProjectsProjectIdPermissionsPermissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/jwks',
    getProjectsProjectIdJwksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/jwks',
    postProjectsProjectIdJwksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/jwks/:jwks_id',
    deleteProjectsProjectIdJwksJwksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/connection_uri',
    getProjectsProjectIdConnectionUriHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches',
    getProjectsProjectIdBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/branches',
    postProjectsProjectIdBranchesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/count',
    getProjectsProjectIdBranchesCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id',
    getProjectsProjectIdBranchesBranchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/branches/:branch_id',
    deleteProjectsProjectIdBranchesBranchIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:project_id/branches/:branch_id',
    patchProjectsProjectIdBranchesBranchIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/branches/:branch_id/restore',
    postProjectsProjectIdBranchesBranchIdRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/schema',
    getProjectsProjectIdBranchesBranchIdSchemaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/compare_schema',
    getProjectsProjectIdBranchesBranchIdCompareSchemaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/branches/:branch_id/set_as_default',
    postProjectsProjectIdBranchesBranchIdSetAsDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/endpoints',
    getProjectsProjectIdBranchesBranchIdEndpointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases',
    getProjectsProjectIdBranchesBranchIdDatabasesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/branches/:branch_id/databases',
    postProjectsProjectIdBranchesBranchIdDatabasesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    getProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:project_id/branches/:branch_id/databases/:database_name',
    patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles',
    getProjectsProjectIdBranchesBranchIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles',
    postProjectsProjectIdBranchesBranchIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    getProjectsProjectIdBranchesBranchIdRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/branches/:branch_id/roles/:role_name',
    deleteProjectsProjectIdBranchesBranchIdRolesRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reveal_password',
    getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPasswordHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:project_id/branches/:branch_id/roles/:role_name/reset_password',
    postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPasswordHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:project_id/vpc_endpoints',
    getProjectsProjectIdVpcEndpointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    postProjectsProjectIdVpcEndpointsVpcEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/vpc_endpoints/:vpc_endpoint_id',
    deleteProjectsProjectIdVpcEndpointsVpcEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/endpoints',
    getProjectsProjectIdEndpointsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/endpoints',
    postProjectsProjectIdEndpointsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:project_id/endpoints/:endpoint_id',
    getProjectsProjectIdEndpointsEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:project_id/endpoints/:endpoint_id',
    deleteProjectsProjectIdEndpointsEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/projects/:project_id/endpoints/:endpoint_id',
    patchProjectsProjectIdEndpointsEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/start',
    postProjectsProjectIdEndpointsEndpointIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/suspend',
    postProjectsProjectIdEndpointsEndpointIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:project_id/endpoints/:endpoint_id/restart',
    postProjectsProjectIdEndpointsEndpointIdRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
