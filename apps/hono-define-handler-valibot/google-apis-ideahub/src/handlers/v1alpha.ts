import { Hono } from 'hono'
import {
  getV1alphaIdeasHandler,
  patchV1alphaNameHandler,
  postV1alphaParentIdeaActivitiesHandler,
  getV1alphaParentIdeasHandler,
  getV1alphaParentLocalesHandler,
} from '../routes'

export const v1alphaHandler = new Hono()
  .get(
    '/v1alpha/ideas',
    getV1alphaIdeasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha/:name',
    patchV1alphaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha/:parent/ideaActivities',
    postV1alphaParentIdeaActivitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha/:parent/ideas',
    getV1alphaParentIdeasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha/:parent/locales',
    getV1alphaParentLocalesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
