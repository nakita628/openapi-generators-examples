import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ tos_id: z.string(), user_id: z.string().exactOptional() })),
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
      z.object({
        is_accepted: z
          .boolean()
          .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
        tos: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of terms of service', examples: ['1232132'] }),
            type: z
              .literal('terms_of_service')
              .meta({ description: 'The type of object.', examples: ['terms_of_service'] }),
          })
          .meta({ description: 'The terms of service to set the status for.' }),
        user: z
          .object({
            id: z.string().meta({ description: 'The ID of user', examples: ['3423423'] }),
            type: z
              .literal('user')
              .meta({ description: 'The type of object.', examples: ['user'] }),
          })
          .meta({ description: 'The user to set the status for.' }),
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
    validator('param', z.object({ terms_of_service_user_status_id: z.string() })),
    validator(
      'json',
      z.object({
        is_accepted: z
          .boolean()
          .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
