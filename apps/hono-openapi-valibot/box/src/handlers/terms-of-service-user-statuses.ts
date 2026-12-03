import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ tos_id: v.string(), user_id: v.optional(v.string()) })),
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
      v.object({
        tos: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('terms_of_service'),
              v.description('The type of object.'),
              v.metadata({ examples: ['terms_of_service'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of terms of service.'),
              v.metadata({ examples: ['1232132'] }),
            ),
          }),
          v.description('The terms of service to set the status for.'),
        ),
        user: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('user'),
              v.description('The type of object.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of user.'),
              v.metadata({ examples: ['3423423'] }),
            ),
          }),
          v.description('The user to set the status for.'),
        ),
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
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
    validator('param', v.object({ terms_of_service_user_status_id: v.string() })),
    validator(
      'json',
      v.object({
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
