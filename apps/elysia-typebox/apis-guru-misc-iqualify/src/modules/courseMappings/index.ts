import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { CourseMappingsModel } from './model'

export const courseMappings = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/course-mappings', () => { throw new Error('Not implemented') }, {
    response: { 200: CourseMappingsModel.getCourseMappingsResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Course mappings'],
      summary: 'Find course mappings',
      description: 'Returns all course mappings for course offerings.',
      operationId: 'getCourseMappings',
    },
  })
  .get('/course-mappings/externalcourse/:externalCourseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CourseMappingsModel.getCourseMappingsExternalcourseByExternalCourseIdParams,
    response: {
      200: CourseMappingsModel.getCourseMappingsExternalcourseByExternalCourseIdResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Course mappings'],
      summary: 'Find course mappings by externalCourseId',
      description: 'Responds with course mapping details by externalCourseId.',
      operationId: 'getCourseMappingsExternalcourseByExternalCourseId',
    },
  })
  .get('/course-mappings/:offeringId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CourseMappingsModel.getCourseMappingsByOfferingIdParams,
    response: {
      200: CourseMappingsModel.getCourseMappingsByOfferingIdResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Course mappings'],
      summary: 'Find course mappings by offeringId',
      description: 'Responds with course mapping details by offeringId.',
      operationId: 'getCourseMappingsByOfferingId',
    },
  })
  .put('/course-mappings/:offeringId/:externalCourseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CourseMappingsModel.putCourseMappingsByOfferingIdByExternalCourseIdParams,
    response: {
      200: CourseMappingsModel.putCourseMappingsByOfferingIdByExternalCourseIdResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Course mappings'],
      summary: 'Add course mapping',
      description: 'Creates a mapping between the offering and the externalCourseId.',
      operationId: 'putCourseMappingsByOfferingIdByExternalCourseId',
    },
  })
  .delete('/course-mappings/:offeringId/:externalCourseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CourseMappingsModel.deleteCourseMappingsByOfferingIdByExternalCourseIdParams,
    response: {
      200: CourseMappingsModel.deleteCourseMappingsByOfferingIdByExternalCourseIdResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Course mappings'],
      summary: 'Remove course mapping',
      description: 'Removes the course mapping between the offering and the externalCourseId.',
      operationId: 'deleteCourseMappingsByOfferingIdByExternalCourseId',
    },
  })
