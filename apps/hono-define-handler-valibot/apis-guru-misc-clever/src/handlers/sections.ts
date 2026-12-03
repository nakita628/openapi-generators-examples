import { Hono } from 'hono'
import {
  getSectionsHandler,
  getSectionsIdHandler,
  getSectionsIdDistrictHandler,
  getSectionsIdSchoolHandler,
  getSectionsIdStudentsHandler,
  getSectionsIdTeacherHandler,
  getSectionsIdTeachersHandler,
} from '../routes'

export const sectionsHandler = new Hono()
  .get(
    '/sections',
    getSectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:id',
    getSectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:id/district',
    getSectionsIdDistrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:id/school',
    getSectionsIdSchoolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:id/students',
    getSectionsIdStudentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:id/teacher',
    getSectionsIdTeacherHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sections/:id/teachers',
    getSectionsIdTeachersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
