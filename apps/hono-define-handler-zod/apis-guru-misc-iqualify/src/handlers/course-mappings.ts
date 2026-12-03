import { Hono } from 'hono'
import {
  getCourseMappingsHandler,
  getCourseMappingsExternalcourseExternalCourseIdHandler,
  getCourseMappingsOfferingIdHandler,
  putCourseMappingsOfferingIdExternalCourseIdHandler,
  deleteCourseMappingsOfferingIdExternalCourseIdHandler,
} from '../routes'

export const courseMappingsHandler = new Hono()
  .get(
    '/course-mappings',
    getCourseMappingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    getCourseMappingsExternalcourseExternalCourseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/course-mappings/:offeringId',
    getCourseMappingsOfferingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    putCourseMappingsOfferingIdExternalCourseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    deleteCourseMappingsOfferingIdExternalCourseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
