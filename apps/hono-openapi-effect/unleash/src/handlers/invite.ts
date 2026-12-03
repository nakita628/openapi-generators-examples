import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateInvitedUserSchemaSchema, UserSchemaSchema } from '../components'

export const inviteHandler = new Hono()
  .get(
    '/invite/:token/validate',
    describeRoute({
      tags: ['Public signup tokens'],
      operationId: 'validatePublicSignupToken',
      summary: 'Validate signup token',
      description:
        'Check whether the provided public sign-up token exists, has not expired and is enabled',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ValidationError'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/invite/:token/signup',
    describeRoute({
      tags: ['Public signup tokens'],
      operationId: 'addPublicSignupTokenUser',
      summary: 'Add a user via a signup token',
      description:
        'Create a user with the viewer root role and link them to the provided signup token',
      responses: {
        '200': {
          description: 'userSchema',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
          },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['ValidationError'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          "The request payload you provided doesn't conform to the schema. The .parameters property should be object. You sent [].",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'The provided resource can not be created or updated because it would conflict with the current state of the resource or with an already existing resource, respectively.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The ID of the error instance',
                        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the error kind',
                        jsonSchemaExamples: ['NameExistsError'],
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A description of what went wrong.',
                        jsonSchemaExamples: [
                          'There is already a feature called "my-awesome-feature".',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateInvitedUserSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
