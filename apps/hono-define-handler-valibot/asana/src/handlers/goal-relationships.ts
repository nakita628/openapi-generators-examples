import { Hono } from 'hono'
import {
  getGoalRelationshipsGoalRelationshipGidHandler,
  putGoalRelationshipsGoalRelationshipGidHandler,
  getGoalRelationshipsHandler,
} from '../routes'

export const goalRelationshipsHandler = new Hono()
  .get(
    '/goal_relationships/:goal_relationship_gid',
    getGoalRelationshipsGoalRelationshipGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/goal_relationships/:goal_relationship_gid',
    putGoalRelationshipsGoalRelationshipGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/goal_relationships',
    getGoalRelationshipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
