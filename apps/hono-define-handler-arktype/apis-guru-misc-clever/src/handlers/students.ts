import { Hono } from 'hono'
import {
  getStudentsHandler,
  getStudentsIdHandler,
  getStudentsIdContactsHandler,
  getStudentsIdDistrictHandler,
  getStudentsIdSchoolHandler,
  getStudentsIdSectionsHandler,
  getStudentsIdTeachersHandler,
} from '../routes'

export const studentsHandler = new Hono()
  .get(
    '/students',
    getStudentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/students/:id',
    getStudentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/students/:id/contacts',
    getStudentsIdContactsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/students/:id/district',
    getStudentsIdDistrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/students/:id/school',
    getStudentsIdSchoolHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/students/:id/sections',
    getStudentsIdSectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/students/:id/teachers',
    getStudentsIdTeachersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
