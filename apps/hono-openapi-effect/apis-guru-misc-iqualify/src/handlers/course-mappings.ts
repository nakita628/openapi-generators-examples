import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
              ),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find course mappings by externalCourseId',
      tags: ['Course mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ externalCourseId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    describeRoute({
      description: 'Responds with course mapping details by offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Find course mappings by offeringId',
      tags: ['Course mappings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ offeringId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    describeRoute({
      description: 'Creates a mapping between the offering and the externalCourseId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Add course mapping',
      tags: ['Course mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/course-mappings/:offeringId/:externalCourseId',
    describeRoute({
      description: 'Removes the course mapping between the offering and the externalCourseId.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Course Mapping',
        },
        '401': NotAuthorizedErrorResponse,
        '403': AccessDeniedErrorResponse,
        '404': ObjectNotFoundErrorResponse,
      },
      summary: 'Remove course mapping',
      tags: ['Course mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ offeringId: Schema.String, externalCourseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
