import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CreateUserResponseSchema, UserRecordSchema, UnauthorizedResponse } from '../components'

export const userHandler = new Hono()
  .post(
    '/user',
    describeRoute({
      description: 'Use this endpoint to create a team member (user) record',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateUserResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Create a user',
      tags: ['Team Members'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
              jsonSchemaExamples: [true],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address of the user record you want to create',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user record you want to create',
              jsonSchemaExamples: ['Jane Doe'],
            }),
          ),
          read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Not used in this version of the API. For future use.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    describeRoute({
      description: "Retrieve the information associated with a user's account\n",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserRecordSchema)) },
          },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: "Retrieve the information associated with a team member's user record",
      tags: ['Team Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .delete(
    '/user/:userId',
    describeRoute({
      description:
        'To preserve referential integrity in the database, the user account  will not be deleted from the database. Rather, the password will be set to the empty string, effectively preventing that user from logging in. Furthermore, all active sessions for that user will be deleted, as will any password reset tokens. \n',
      responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
      summary: "Delete a team member's user record",
      tags: ['Team Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
