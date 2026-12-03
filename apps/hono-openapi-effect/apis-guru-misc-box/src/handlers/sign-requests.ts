import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  SignRequestSchema,
  SignRequestCreateRequestSchema,
  SignRequestsSchema,
} from '../components'

export const signRequestsHandler = new Hono()
  .get(
    '/sign_requests',
    describeRoute({
      description:
        'Gets sign requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the sign request will not return in the list.',
      operationId: 'get_sign_requests',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignRequestsSchema)) },
          },
          description: 'Returns a collection of sign requests',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List sign requests',
      tags: ['Box Sign'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests',
    describeRoute({
      description:
        'Creates a sign request. This involves preparing a document for signing and\nsending the sign request to signers.',
      operationId: 'post_sign_requests',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignRequestSchema)) },
          },
          description: 'Returns a Sign Request object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create sign request',
      tags: ['Box Sign'],
    }),
    validator('json', Schema.toStandardSchemaV1(SignRequestCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests/:sign_request_id',
    describeRoute({
      description: 'Gets a sign request by ID.',
      operationId: 'get_sign_requests_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignRequestSchema)) },
          },
          description: 'Returns a sign request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the sign request cannot be found, the user does\nnot have access to the sign request, or `sign_files` and/or\n`parent_folder` is deleted.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get sign request by ID',
      tags: ['Box Sign'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/cancel',
    describeRoute({
      description: 'Cancels a sign request.',
      operationId: 'post_sign_requests_id_cancel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignRequestSchema)) },
          },
          description: 'Returns a Sign Request object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the sign request cannot be found or the user does\nnot have access to the sign request.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Cancel sign request',
      tags: ['Box Sign'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    describeRoute({
      description: 'Resends a sign request email to all outstanding signers.',
      operationId: 'post_sign_requests_id_resend',
      responses: {
        '202': {
          description:
            'Returns an empty response when the API call was successful.\nThe email notifications will be sent asynchronously.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description:
            'Returns an error when the sign request cannot be found or the user does\nnot have access to the sign request.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Resend sign request',
      tags: ['Box Sign'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sign_request_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
