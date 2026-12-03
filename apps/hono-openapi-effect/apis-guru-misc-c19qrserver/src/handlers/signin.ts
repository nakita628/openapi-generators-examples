import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SigninSchema,
  SigninResponseSchema,
  UserRecordSchema,
  KeyFailureResponse,
  UnauthorizedResponse,
} from '../components'

export const signinHandler = new Hono()
  .post(
    '/signin',
    describeRoute({
      description: 'Create a new signin record',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SigninResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '503': KeyFailureResponse,
      },
      tags: ['Attendees signins'],
    }),
    validator('json', Schema.toStandardSchemaV1(SigninSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signin/:signinId',
    describeRoute({
      description: 'Retrieve the information associated with a signin record\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SigninSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Retrieve the information associated with a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    describeRoute({
      description: 'Update a signin record\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserRecordSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Update a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SigninSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signin/:signinId',
    describeRoute({
      description: 'Delete a signin record      \n',
      responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
      summary: 'Delete a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
