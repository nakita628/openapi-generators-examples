import { Hono } from 'hono'
import {
  getSchoolsHandler,
  getSchoolsIdHandler,
  getSchoolsIdDistrictHandler,
  getSchoolsIdSectionsHandler,
  getSchoolsIdStudentsHandler,
  getSchoolsIdTeachersHandler,
} from '../routes'

export const schoolsHandler = new Hono()
  .get(
    '/schools',
    getSchoolsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schools/:id',
    getSchoolsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schools/:id/district',
    getSchoolsIdDistrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schools/:id/sections',
    getSchoolsIdSectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schools/:id/students',
    getSchoolsIdStudentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schools/:id/teachers',
    getSchoolsIdTeachersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
