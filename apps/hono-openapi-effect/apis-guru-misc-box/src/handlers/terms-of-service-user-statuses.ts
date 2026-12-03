import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceUserStatusesSchema)),
            },
          },
          description: 'Returns a list of terms of service statuses.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List terms of service user statuses',
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tos_id: Schema.String, user_id: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    describeRoute({
      description: 'Sets the status for a terms of service for a user.',
      operationId: 'post_terms_of_service_user_statuses',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceUserStatusSchema)),
            },
          },
          description: 'Returns a terms of service status object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create terms of service status for new user',
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
          tos: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of terms of service',
              jsonSchemaExamples: ['1232132'],
            }),
            type: Schema.Literal('terms_of_service').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['terms_of_service'],
            }),
          }).annotate({ description: 'The terms of service to set the status for.' }),
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of user',
              jsonSchemaExamples: ['3423423'],
            }),
            type: Schema.Literal('user').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['user'],
            }),
          }).annotate({ description: 'The user to set the status for.' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceUserStatusSchema)),
            },
          },
          description: 'Returns the updated terms of service status object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update terms of service status for existing user',
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_user_status_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
