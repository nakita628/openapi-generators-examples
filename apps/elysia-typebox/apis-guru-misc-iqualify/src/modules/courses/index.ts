import { Elysia } from 'elysia'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  ErrorSchema,
  LearningOutcomesSchema,
  UserPermissionSchema,
} from '../../components/schemas'
import { CoursesModel } from './model'

export const courses = new Elysia()
  .model({
    ActivationResponse: ActivationResponseSchema,
    CourseMetaResponse: CourseMetaResponseSchema,
    CourseResponse: CourseResponseSchema,
    Error: ErrorSchema,
    LearningOutcomes: LearningOutcomesSchema,
    UserPermission: UserPermissionSchema,
  })
  .get('/courses', () => { throw new Error('Not implemented') }, {
    response: { 200: CoursesModel.getCoursesResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Courses'],
      summary: 'Find courses',
      description: 'Responds with all courses (draft and published.)',
      operationId: 'getCourses',
    },
  })
  .get('/courses/:rootContentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.getCoursesByRootContentIdParams,
    response: { 200: 'CourseMetaResponse', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Courses'],
      summary: 'Find course by contentId',
      description: 'Responds with a course matching the contentId.',
      operationId: 'getCoursesByRootContentId',
    },
  })
  .get('/courses/:rootContentId/activations', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.getCoursesByRootContentIdActivationsParams,
    response: { 200: 'ActivationResponse', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Courses'],
      summary: 'Find activations for a contentId',
      description: 'Responds with all activations for the contentId provided.',
      operationId: 'getCoursesByRootContentIdActivations',
    },
  })
  .put('/courses/:rootContentId/metadata/category', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.putCoursesByRootContentIdMetadataCategoryParams,
    body: CoursesModel.putCoursesByRootContentIdMetadataCategoryBody,
    response: { 200: 'CourseMetaResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Course metadata'],
      summary: 'Update course category',
      description: 'Add or update course category in the metadata of a course.',
      operationId: 'putCoursesByRootContentIdMetadataCategory',
    },
  })
  .put('/courses/:rootContentId/metadata/level', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.putCoursesByRootContentIdMetadataLevelParams,
    body: CoursesModel.putCoursesByRootContentIdMetadataLevelBody,
    response: { 200: 'CourseMetaResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Course metadata'],
      summary: 'Update course level',
      description: 'Add or update the course level in the metadata of a course.',
      operationId: 'putCoursesByRootContentIdMetadataLevel',
    },
  })
  .put('/courses/:rootContentId/metadata/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.putCoursesByRootContentIdMetadataTagsParams,
    body: CoursesModel.putCoursesByRootContentIdMetadataTagsBody,
    response: { 200: 'CourseMetaResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Course metadata'],
      summary: 'Update course tags',
      description: 'Add or update course tags in the metadata of a course.',
      operationId: 'putCoursesByRootContentIdMetadataTags',
    },
  })
  .put('/courses/:rootContentId/metadata/topic', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.putCoursesByRootContentIdMetadataTopicParams,
    body: CoursesModel.putCoursesByRootContentIdMetadataTopicBody,
    response: { 200: 'CourseMetaResponse', 400: 'Error', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Course metadata'],
      summary: 'Update course topic',
      description: 'Add or update the course topic in the metadata of a course.',
      operationId: 'putCoursesByRootContentIdMetadataTopic',
    },
  })
  .get('/courses/:rootContentId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.getCoursesByRootContentIdPermissionsParams,
    response: { 200: 'UserPermission', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Courses'],
      summary: 'Find users who have access to the contentId provided',
      description: 'Responds with users who have access to a specific course by contentId.',
      operationId: 'getCoursesByRootContentIdPermissions',
    },
  })
  .post('/courses/:rootContentId/permissions/:userEmail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CoursesModel.postCoursesByRootContentIdPermissionsByUserEmailParams,
    body: CoursesModel.postCoursesByRootContentIdPermissionsByUserEmailBody,
    response: {
      201: CoursesModel.postCoursesByRootContentIdPermissionsByUserEmailResponse201,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Courses'],
      summary: 'Update course access',
      description: 'Provide a user with access to a specific course by rootContentId.',
      operationId: 'postCoursesByRootContentIdPermissionsByUserEmail',
    },
  })
