import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedErrorResponse,
  NotAuthorizedErrorResponse,
  ObjectNotFoundErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const courseMappingsHandler = new Hono()
  .get(
    '/course-mappings',
    describeRoute({
      description: 'Returns all course mappings for course offerings.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ externalCourseId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/course-mappings/:offeringId',
    describeRoute({
      description: 'Responds with course mapping details by offeringId.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
    validator('param', toStandardSchemaV1(Type.Object({ offeringId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/course-mappings/:offeringId/:externalCourseId',
    describeRoute({
      description: 'Creates a mapping between the offering and the externalCourseId.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
      toStandardSchemaV1(
        Type.Object({ offeringId: Type.String(), externalCourseId: Type.String() }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
      toStandardSchemaV1(
        Type.Object({ offeringId: Type.String(), externalCourseId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
