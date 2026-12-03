import { Hono } from 'hono'
import {
  getGoalsGoalGidCustomFieldSettingsHandler,
  postGoalsGoalGidAddSupportingRelationshipHandler,
  postGoalsGoalGidRemoveSupportingRelationshipHandler,
  getGoalsGoalGidHandler,
  putGoalsGoalGidHandler,
  deleteGoalsGoalGidHandler,
  getGoalsHandler,
  postGoalsHandler,
  postGoalsGoalGidSetMetricHandler,
  postGoalsGoalGidSetMetricCurrentValueHandler,
  postGoalsGoalGidAddFollowersHandler,
  postGoalsGoalGidRemoveFollowersHandler,
  getGoalsGoalGidParentGoalsHandler,
  postGoalsGoalGidAddCustomFieldSettingHandler,
  postGoalsGoalGidRemoveCustomFieldSettingHandler,
  getGoalsGoalGidStoriesHandler,
  postGoalsGoalGidStoriesHandler,
} from '../routes'

export const goalsHandler = new Hono()
  .get(
    '/goals/:goal_gid/custom_field_settings',
    getGoalsGoalGidCustomFieldSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/addSupportingRelationship',
    postGoalsGoalGidAddSupportingRelationshipHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/removeSupportingRelationship',
    postGoalsGoalGidRemoveSupportingRelationshipHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/goals/:goal_gid',
    getGoalsGoalGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/goals/:goal_gid',
    putGoalsGoalGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/goals/:goal_gid',
    deleteGoalsGoalGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/goals',
    getGoalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals',
    postGoalsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/setMetric',
    postGoalsGoalGidSetMetricHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/setMetricCurrentValue',
    postGoalsGoalGidSetMetricCurrentValueHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/addFollowers',
    postGoalsGoalGidAddFollowersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/removeFollowers',
    postGoalsGoalGidRemoveFollowersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/goals/:goal_gid/parentGoals',
    getGoalsGoalGidParentGoalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/addCustomFieldSetting',
    postGoalsGoalGidAddCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/removeCustomFieldSetting',
    postGoalsGoalGidRemoveCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/goals/:goal_gid/stories',
    getGoalsGoalGidStoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/goals/:goal_gid/stories',
    postGoalsGoalGidStoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
