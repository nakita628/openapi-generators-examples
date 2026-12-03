import { Hono } from 'hono'
import {
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler,
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler,
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler,
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler,
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler,
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler,
  postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler,
  getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler,
  putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler,
  deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/:id',
    deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/:id',
    deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
