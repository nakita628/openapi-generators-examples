import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The ID of the error instance'),
                      v.metadata({ examples: ['9c40958a-daac-400e-98fb-3bb438567008'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the error kind'),
                      v.metadata({ examples: ['ValidationError'] }),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description('A description of what went wrong.'),
                      v.metadata({
                        examples: [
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
    validator('param', v.object({ token: v.string() })),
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The ID of the error instance'),
                      v.metadata({ examples: ['9c40958a-daac-400e-98fb-3bb438567008'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the error kind'),
                      v.metadata({ examples: ['ValidationError'] }),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description('A description of what went wrong.'),
                      v.metadata({
                        examples: [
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
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('The ID of the error instance'),
                      v.metadata({ examples: ['9c40958a-daac-400e-98fb-3bb438567008'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the error kind'),
                      v.metadata({ examples: ['NameExistsError'] }),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description('A description of what went wrong.'),
                      v.metadata({
                        examples: ['There is already a feature called "my-awesome-feature".'],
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
    validator('param', v.object({ token: v.string() })),
    validator('json', CreateInvitedUserSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
