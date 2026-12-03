import { Hono } from 'hono'
import {
  getWorkspacesWorkspaceIdAlertmanagerDefinitionHandler,
  putWorkspacesWorkspaceIdAlertmanagerDefinitionHandler,
  postWorkspacesWorkspaceIdAlertmanagerDefinitionHandler,
  deleteWorkspacesWorkspaceIdAlertmanagerDefinitionHandler,
  getWorkspacesWorkspaceIdLoggingHandler,
  putWorkspacesWorkspaceIdLoggingHandler,
  postWorkspacesWorkspaceIdLoggingHandler,
  deleteWorkspacesWorkspaceIdLoggingHandler,
  getWorkspacesWorkspaceIdRulegroupsnamespacesHandler,
  postWorkspacesWorkspaceIdRulegroupsnamespacesHandler,
  getWorkspacesHandler,
  postWorkspacesHandler,
  getWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler,
  putWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler,
  deleteWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler,
  getWorkspacesWorkspaceIdHandler,
  deleteWorkspacesWorkspaceIdHandler,
  postWorkspacesWorkspaceIdAliasHandler,
} from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspaceId/alertmanager/definition',
    getWorkspacesWorkspaceIdAlertmanagerDefinitionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspaceId/alertmanager/definition',
    putWorkspacesWorkspaceIdAlertmanagerDefinitionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/alertmanager/definition',
    postWorkspacesWorkspaceIdAlertmanagerDefinitionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/workspaces/:workspaceId/alertmanager/definition',
    deleteWorkspacesWorkspaceIdAlertmanagerDefinitionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workspaces/:workspaceId/logging',
    getWorkspacesWorkspaceIdLoggingHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspaceId/logging',
    putWorkspacesWorkspaceIdLoggingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/logging',
    postWorkspacesWorkspaceIdLoggingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspaceId/logging',
    deleteWorkspacesWorkspaceIdLoggingHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    getWorkspacesWorkspaceIdRulegroupsnamespacesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    postWorkspacesWorkspaceIdRulegroupsnamespacesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces',
    getWorkspacesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces',
    postWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    getWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    putWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    deleteWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workspaces/:workspaceId',
    getWorkspacesWorkspaceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspaceId',
    deleteWorkspacesWorkspaceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/alias',
    postWorkspacesWorkspaceIdAliasHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
