import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
  NotFoundResponse,
} from '../components'

export const schoolsHandler = new Hono()
  .get(
    '/schools',
    describeRoute({
      description: 'Returns a list of schools',
      operationId: 'getSchools',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchoolsResponseSchema)),
            },
          },
          description: 'OK Response',
        },
      },
      tags: ['Schools'],
    }),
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
    '/schools/:id',
    describeRoute({
      description: 'Returns a specific school',
      operationId: 'getSchool',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchoolResponseSchema)),
            },
          },
          description: 'OK Response',
        },
        '404': NotFoundResponse,
      },
      tags: ['Schools'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id/district',
    describeRoute({
      description: 'Returns the district for a school',
      operationId: 'getDistrictForSchool',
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
      tags: ['Schools'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schools/:id/sections',
    describeRoute({
      description: 'Returns the sections for a school',
      operationId: 'getSectionsForSchool',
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
      tags: ['Schools'],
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
    '/schools/:id/students',
    describeRoute({
      description: 'Returns the students for a school',
      operationId: 'getStudentsForSchool',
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
      tags: ['Schools'],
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
    '/schools/:id/teachers',
    describeRoute({
      description: 'Returns the teachers for a school',
      operationId: 'getTeachersForSchool',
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
      tags: ['Schools'],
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
