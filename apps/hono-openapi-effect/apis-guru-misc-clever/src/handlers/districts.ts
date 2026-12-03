import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
  NotFoundResponse,
} from '../components'

export const districtsHandler = new Hono()
  .get(
    '/districts',
    describeRoute({
      description:
        'Returns a list of districts. In practice this will only return the one district associated with the bearer token',
      operationId: 'getDistricts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
      },
      tags: ['Districts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id',
    describeRoute({
      description: 'Returns a specific district',
      operationId: 'getDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/admins',
    describeRoute({
      description: 'Returns the admins for a district',
      operationId: 'getAdminsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictAdminsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/schools',
    describeRoute({
      description: 'Returns the schools for a district',
      operationId: 'getSchoolsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchoolsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/sections',
    describeRoute({
      description: 'Returns the sections for a district',
      operationId: 'getSectionsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SectionsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/status',
    describeRoute({
      description: 'Returns the status of the district',
      operationId: 'getDistrictStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistrictStatusResponsesSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/students',
    describeRoute({
      description: 'Returns the students for a district',
      operationId: 'getStudentsForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StudentsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/districts/:id/teachers',
    describeRoute({
      description: 'Returns the teachers for a district',
      operationId: 'getTeachersForDistrict',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TeachersResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Districts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          where: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
