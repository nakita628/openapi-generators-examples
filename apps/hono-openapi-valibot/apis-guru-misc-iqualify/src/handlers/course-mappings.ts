import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedErrorResponse,
  NotAuthorizedErrorResponse,
  ObjectNotFoundErrorResponse,
} from '../components'

export const courseMappingsHandler = new Hono()
  .get(
    '/course-mappings',
    describeRoute({
      description: 'Returns all course mappings for course offerings.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.record(v.string(), v.string())) } },
          description: 'Course Mappings',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
      },
      summary: 'Find course mappings',
      tags: ['Course mappings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/externalcourse/:externalCourseId',
    describeRoute({
      description: 'Responds with course mapping details by externalCourseId.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find course mappings by externalCourseId',
      tags: ['Course mappings'],
    }),
    validator('param', v.object({ externalCourseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    describeRoute({
      description: 'Responds with course mapping details by offeringId.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find course mappings by offeringId',
      tags: ['Course mappings'],
    }),
    validator('param', v.object({ offeringId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    describeRoute({
      description: 'Creates a mapping between the offering and the externalCourseId.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add course mapping',
      tags: ['Course mappings'],
    }),
    validator('param', v.object({ offeringId: v.string(), externalCourseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    describeRoute({
      description: 'Removes the course mapping between the offering and the externalCourseId.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Remove course mapping',
      tags: ['Course mappings'],
    }),
    validator('param', v.object({ offeringId: v.string(), externalCourseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
