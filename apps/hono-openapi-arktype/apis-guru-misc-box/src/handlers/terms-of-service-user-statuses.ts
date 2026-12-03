import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  TermsOfServiceUserStatusSchema,
  TermsOfServiceUserStatusesSchema,
} from '../components'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    describeRoute({
      description:
        'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
      operationId: 'get_terms_of_service_user_statuses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TermsOfServiceUserStatusesSchema) } },
          description: 'Returns a list of terms of service statuses.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List terms of service user statuses',
      tags: ['Terms of service user statuses'],
    }),
    validator('query', type({ tos_id: 'string', 'user_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    describeRoute({
      description: 'Sets the status for a terms of service for a user.',
      operationId: 'post_terms_of_service_user_statuses',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TermsOfServiceUserStatusSchema) } },
          description: 'Returns a terms of service status object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create terms of service status for new user',
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'json',
      type({
        is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
        tos: type({
          id: type('string').describe('The ID of terms of service'),
          type: type("'terms_of_service'").describe('The type of object.'),
        }).describe('The terms of service to set the status for.'),
        user: type({
          id: type('string').describe('The ID of user'),
          type: type("'user'").describe('The type of object.'),
        }).describe('The user to set the status for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    describeRoute({
      description: 'Updates the status for a terms of service for a user.',
      operationId: 'put_terms_of_service_user_statuses_id',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TermsOfServiceUserStatusSchema) } },
          description: 'Returns the updated terms of service status object.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update terms of service status for existing user',
      tags: ['Terms of service user statuses'],
    }),
    validator('param', type({ terms_of_service_user_status_id: 'string' })),
    validator(
      'json',
      type({ is_accepted: type('boolean').describe('Whether the user has accepted the terms.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
