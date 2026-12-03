import { Hono } from 'hono'
import {
  getDistrictsHandler,
  getDistrictsIdHandler,
  getDistrictsIdAdminsHandler,
  getDistrictsIdSchoolsHandler,
  getDistrictsIdSectionsHandler,
  getDistrictsIdStatusHandler,
  getDistrictsIdStudentsHandler,
  getDistrictsIdTeachersHandler,
} from '../routes'

export const districtsHandler = new Hono()
  .get(
    '/districts',
    getDistrictsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id',
    getDistrictsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id/admins',
    getDistrictsIdAdminsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id/schools',
    getDistrictsIdSchoolsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id/sections',
    getDistrictsIdSectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id/status',
    getDistrictsIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id/students',
    getDistrictsIdStudentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/districts/:id/teachers',
    getDistrictsIdTeachersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
