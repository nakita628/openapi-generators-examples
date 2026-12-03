import { Hono } from 'hono'
import {
  getAppInstancesHandler,
  postAppInstancesHandler,
  getAppInstancesAppInstanceArnAdminsHandler,
  postAppInstancesAppInstanceArnAdminsHandler,
  getAppInstancesAppInstanceArnHandler,
  putAppInstancesAppInstanceArnHandler,
  deleteAppInstancesAppInstanceArnHandler,
  getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnHandler,
  deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnHandler,
  getAppInstancesAppInstanceArnStreamingConfigurationsHandler,
  putAppInstancesAppInstanceArnStreamingConfigurationsHandler,
  deleteAppInstancesAppInstanceArnStreamingConfigurationsHandler,
  getAppInstancesAppInstanceArnRetentionSettingsHandler,
  putAppInstancesAppInstanceArnRetentionSettingsHandler,
} from '../routes'

export const appInstancesHandler = new Hono()
  .get(
    '/app-instances',
    getAppInstancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app-instances',
    postAppInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app-instances/:appInstanceArn/admins',
    getAppInstancesAppInstanceArnAdminsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/app-instances/:appInstanceArn/admins',
    postAppInstancesAppInstanceArnAdminsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app-instances/:appInstanceArn',
    getAppInstancesAppInstanceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/app-instances/:appInstanceArn',
    putAppInstancesAppInstanceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/app-instances/:appInstanceArn',
    deleteAppInstancesAppInstanceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/app-instances/:appInstanceArn/admins/:appInstanceAdminArn',
    getAppInstancesAppInstanceArnAdminsAppInstanceAdminArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/app-instances/:appInstanceArn/admins/:appInstanceAdminArn',
    deleteAppInstancesAppInstanceArnAdminsAppInstanceAdminArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/app-instances/:appInstanceArn/streaming-configurations',
    getAppInstancesAppInstanceArnStreamingConfigurationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/app-instances/:appInstanceArn/streaming-configurations',
    putAppInstancesAppInstanceArnStreamingConfigurationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/app-instances/:appInstanceArn/streaming-configurations',
    deleteAppInstancesAppInstanceArnStreamingConfigurationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/app-instances/:appInstanceArn/retention-settings',
    getAppInstancesAppInstanceArnRetentionSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/app-instances/:appInstanceArn/retention-settings',
    putAppInstancesAppInstanceArnRetentionSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
