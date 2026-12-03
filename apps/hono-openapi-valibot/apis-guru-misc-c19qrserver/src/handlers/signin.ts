import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(SigninResponseSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
        '503': KeyFailureResponse,
      },
      tags: ['Attendees signins'],
    }),
    validator('json', SigninSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/signin/:signinId',
    describeRoute({
      description: 'Retrieve the information associated with a signin record\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SigninSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Retrieve the information associated with a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    describeRoute({
      description: 'Update a signin record\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserRecordSchema) } },
          description: 'Success',
        },
        '401': UnauthorizedResponse,
      },
      summary: 'Update a signin record',
      tags: ['Attendees signins'],
    }),
    validator(
      'param',
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    validator('json', SigninSchema),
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
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
