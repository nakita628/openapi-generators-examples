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
      operationId: 'get_terms_of_service_user_statuses',
      summary: 'List terms of service user statuses',
      description:
        'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
      responses: {
        '200': {
          description: 'Returns a list of terms of service statuses.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceUserStatusesSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'post_terms_of_service_user_statuses',
      summary: 'Create terms of service status for new user',
      description: 'Sets the status for a terms of service for a user.',
      responses: {
        '201': {
          description: 'Returns a terms of service status object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceUserStatusSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tos: Schema.Struct({
            type: Schema.Literal('terms_of_service').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['terms_of_service'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of terms of service.',
              jsonSchemaExamples: ['1232132'],
            }),
          }).annotate({ description: 'The terms of service to set the status for.' }),
          user: Schema.Struct({
            type: Schema.Literal('user').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['user'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of user.',
              jsonSchemaExamples: ['3423423'],
            }),
          }).annotate({ description: 'The user to set the status for.' }),
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceUserStatusSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
