import { Hono } from 'hono'
import {
  getTeachersHandler,
  getTeachersIdHandler,
  getTeachersIdDistrictHandler,
  getTeachersIdGradeLevelsHandler,
  getTeachersIdSchoolHandler,
  getTeachersIdSectionsHandler,
  getTeachersIdStudentsHandler,
} from '../routes'

export const teachersHandler = new Hono()
  .get(
    '/teachers',
    getTeachersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teachers/:id',
    getTeachersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teachers/:id/district',
    getTeachersIdDistrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teachers/:id/grade_levels',
    getTeachersIdGradeLevelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teachers/:id/school',
    getTeachersIdSchoolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teachers/:id/sections',
    getTeachersIdSectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/teachers/:id/students',
    getTeachersIdStudentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
