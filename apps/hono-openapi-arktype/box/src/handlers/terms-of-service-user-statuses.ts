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
      operationId: 'get_terms_of_service_user_statuses',
      summary: 'List terms of service user statuses',
      description:
        'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
      responses: {
        '200': {
          description: 'Returns a list of terms of service statuses.',
          content: { 'application/json': { schema: resolver(TermsOfServiceUserStatusesSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator('query', type({ tos_id: 'string', 'user_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    describeRoute({
      operationId: 'post_terms_of_service_user_statuses',
      summary: 'Create terms of service status for new user',
      description: 'Sets the status for a terms of service for a user.',
      responses: {
        '201': {
          description: 'Returns a terms of service status object.',
          content: { 'application/json': { schema: resolver(TermsOfServiceUserStatusSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'json',
      type({
        tos: type({
          type: type("'terms_of_service'").describe('The type of object.'),
          id: type('string').describe('The ID of terms of service.'),
        }).describe('The terms of service to set the status for.'),
        user: type({
          type: type("'user'").describe('The type of object.'),
          id: type('string').describe('The ID of user.'),
        }).describe('The user to set the status for.'),
        is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    describeRoute({
      operationId: 'put_terms_of_service_user_statuses_id',
      summary: 'Update terms of service status for existing user',
      description: 'Updates the status for a terms of service for a user.',
      responses: {
        '200': {
          description: 'Returns the updated terms of service status object.',
          content: { 'application/json': { schema: resolver(TermsOfServiceUserStatusSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator('param', type({ terms_of_service_user_status_id: 'string' })),
    validator(
      'json',
      type({ is_accepted: type('boolean').describe('Whether the user has accepted the terms.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
