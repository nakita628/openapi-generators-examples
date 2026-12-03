import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreateUserResponseSchema, UserRecordSchema, UnauthorizedResponse } from '../components'

export const userHandler = new Hono()
  .post(
    '/user',
    describeRoute({
      description: 'Use this endpoint to create a team member (user) record',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CreateUserResponseSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Create a user',
      tags: ['Team Members'],
    }),
    validator(
      'json',
      z.object({
        admin: z
          .boolean()
          .meta({
            description:
              'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address of the user record you want to create',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the user record you want to create',
            examples: ['Jane Doe'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description: 'Not used in this version of the API. For future use.',
            examples: [false],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId',
    describeRoute({
      description: "Retrieve the information associated with a user's account\n",
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRecordSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: "Retrieve the information associated with a team member's user record",
      tags: ['Team Members'],
    }),
    validator(
      'param',
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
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
      z.object({
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
