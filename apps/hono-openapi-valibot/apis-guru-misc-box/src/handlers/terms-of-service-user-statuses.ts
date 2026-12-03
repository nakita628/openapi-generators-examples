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
    validator('query', v.object({ tos_id: v.string(), user_id: v.optional(v.string()) })),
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
      v.object({
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
        tos: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of terms of service'),
              v.metadata({ examples: ['1232132'] }),
            ),
            type: v.pipe(
              v.literal('terms_of_service'),
              v.description('The type of object.'),
              v.metadata({ examples: ['terms_of_service'] }),
            ),
          }),
          v.description('The terms of service to set the status for.'),
        ),
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of user'),
              v.metadata({ examples: ['3423423'] }),
            ),
            type: v.pipe(
              v.literal('user'),
              v.description('The type of object.'),
              v.metadata({ examples: ['user'] }),
            ),
          }),
          v.description('The user to set the status for.'),
        ),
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
