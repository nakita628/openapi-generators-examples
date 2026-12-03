import { Hono } from 'hono'
import {
  getPeopleHandler,
  getPeopleUserIdHandler,
  getPeopleUserIdActivitiesCollectionHandler,
  getPeopleUserIdPeopleCollectionHandler,
} from '../routes'

export const peopleHandler = new Hono()
  .get(
    '/people',
    getPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:userId',
    getPeopleUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:userId/activities/:collection',
    getPeopleUserIdActivitiesCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:userId/people/:collection',
    getPeopleUserIdPeopleCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
