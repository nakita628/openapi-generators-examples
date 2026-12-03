import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ token: 'string' })),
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
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
        },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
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
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ token: 'string' })),
    validator('json', CreateInvitedUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
