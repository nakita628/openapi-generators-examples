import { Hono } from 'hono'
import {
  getPeopleHandler,
  putPeopleHandler,
  postPeopleHandler,
  deletePeopleHandler,
  postPeopleMergeHandler,
  getPeopleUsersHandler,
  putPeopleUsersHandler,
  deletePeopleUsersHandler,
  getPeopleIdHandler,
  putPeopleIdHandler,
  deletePeopleIdHandler,
  postPeopleIdMergeHandler,
  putPeopleIdReassignHandler,
  getPeopleIdStatisticsHandler,
  getPeopleIdThumbnailHandler,
} from '../routes'

export const peopleHandler = new Hono()
  .get(
    '/people',
    getPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/people',
    putPeopleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/people',
    postPeopleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/people',
    deletePeopleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/people/merge',
    postPeopleMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/users',
    getPeopleUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/people/users',
    putPeopleUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/people/users',
    deletePeopleUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id',
    getPeopleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/people/:id',
    putPeopleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/people/:id',
    deletePeopleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/people/:id/merge',
    postPeopleIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/people/:id/reassign',
    putPeopleIdReassignHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/statistics',
    getPeopleIdStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/people/:id/thumbnail',
    getPeopleIdThumbnailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
