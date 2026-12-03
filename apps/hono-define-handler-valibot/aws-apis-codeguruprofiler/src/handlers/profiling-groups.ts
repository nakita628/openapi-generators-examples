import { Hono } from 'hono'
import {
  getProfilingGroupsProfilingGroupNameNotificationConfigurationHandler,
  postProfilingGroupsProfilingGroupNameNotificationConfigurationHandler,
  postProfilingGroupsProfilingGroupNameFramesMetricsHandler,
  postProfilingGroupsProfilingGroupNameConfigureAgentHandler,
  getProfilingGroupsProfilingGroupNameHandler,
  putProfilingGroupsProfilingGroupNameHandler,
  deleteProfilingGroupsProfilingGroupNameHandler,
  getProfilingGroupsProfilingGroupNamePolicyHandler,
  getProfilingGroupsProfilingGroupNameProfileHandler,
  getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeHandler,
  getProfilingGroupsHandler,
  postProfilingGroupsProfilingGroupNameAgentProfileContentTypeHandler,
  putProfilingGroupsProfilingGroupNamePolicyActionGroupHandler,
  deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdHandler,
  deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionIdHandler,
} from '../routes'

export const profilingGroupsHandler = new Hono()
  .get(
    '/profilingGroups/:profilingGroupName/notificationConfiguration',
    getProfilingGroupsProfilingGroupNameNotificationConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/profilingGroups/:profilingGroupName/notificationConfiguration',
    postProfilingGroupsProfilingGroupNameNotificationConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/profilingGroups/:profilingGroupName/frames/-/metrics',
    postProfilingGroupsProfilingGroupNameFramesMetricsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/profilingGroups/:profilingGroupName/configureAgent',
    postProfilingGroupsProfilingGroupNameConfigureAgentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/profilingGroups/:profilingGroupName',
    getProfilingGroupsProfilingGroupNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/profilingGroups/:profilingGroupName',
    putProfilingGroupsProfilingGroupNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/profilingGroups/:profilingGroupName',
    deleteProfilingGroupsProfilingGroupNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/profilingGroups/:profilingGroupName/policy',
    getProfilingGroupsProfilingGroupNamePolicyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/profilingGroups/:profilingGroupName/profile',
    getProfilingGroupsProfilingGroupNameProfileHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/profilingGroups/:profilingGroupName/profileTimes#endTime&period&startTime',
    getProfilingGroupsProfilingGroupNameProfileTimesEndTimePeriodStartTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/profilingGroups',
    getProfilingGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/profilingGroups/:profilingGroupName/agentProfile#Content-Type',
    postProfilingGroupsProfilingGroupNameAgentProfileContentTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/profilingGroups/:profilingGroupName/policy/:actionGroup',
    putProfilingGroupsProfilingGroupNamePolicyActionGroupHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/profilingGroups/:profilingGroupName/notificationConfiguration/:channelId',
    deleteProfilingGroupsProfilingGroupNameNotificationConfigurationChannelIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/profilingGroups/:profilingGroupName/policy/:actionGroup#revisionId',
    deleteProfilingGroupsProfilingGroupNamePolicyActionGroupRevisionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
