import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClientErrorSchema,
  SignRequestSchema,
  SignRequestCancelRequestSchema,
  SignRequestCreateRequestSchema,
  SignRequestsSchema,
} from '../components'

export const signRequestsHandler = new Hono()
  .post(
    '/sign_requests/:sign_request_id/cancel',
    describeRoute({
      operationId: 'post_sign_requests_id_cancel',
      summary: 'Cancel Box Sign request',
      description: 'Cancels a sign request.',
      responses: {
        '200': {
          description: 'Returns a Sign Request object.',
          content: { 'application/json': { schema: resolver(SignRequestSchema) } },
        },
        '404': {
          description:
            'Returns an error when the sign request cannot be found or the user does\nnot have access to the sign request.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('param', v.object({ sign_request_id: v.string() })),
    validator('json', SignRequestCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests/:sign_request_id/resend',
    describeRoute({
      operationId: 'post_sign_requests_id_resend',
      summary: 'Resend Box Sign request',
      description: 'Resends a signature request email to all outstanding signers.',
      responses: {
        '202': {
          description:
            'Returns an empty response when the API call was successful.\nThe email notifications will be sent asynchronously.',
        },
        '404': {
          description:
            'Returns an error when the signature request cannot be found or the user does\nnot have access to the signature request.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('param', v.object({ sign_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests/:sign_request_id',
    describeRoute({
      operationId: 'get_sign_requests_id',
      summary: 'Get Box Sign request by ID',
      description: 'Gets a sign request by ID.',
      responses: {
        '200': {
          description: 'Returns a signature request.',
          content: { 'application/json': { schema: resolver(SignRequestSchema) } },
        },
        '404': {
          description:
            'Returns an error when the signature request cannot be found, the user does\nnot have access to the signature request, or `sign_files` and/or\n`parent_folder` is deleted.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('param', v.object({ sign_request_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_requests',
    describeRoute({
      operationId: 'get_sign_requests',
      summary: 'List Box Sign requests',
      description:
        'Gets signature requests created by a user. If the `sign_files` and/or\n`parent_folder` are deleted, the signature request will not return in the list.',
      responses: {
        '200': {
          description: 'Returns a collection of sign requests.',
          content: { 'application/json': { schema: resolver(SignRequestsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator(
      'query',
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        senders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        shared_requests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sign_requests',
    describeRoute({
      operationId: 'post_sign_requests',
      summary: 'Create Box Sign request',
      description:
        'Creates a signature request. This involves preparing a document for signing and\nsending the signature request to signers.',
      responses: {
        '201': {
          description: 'Returns a Box Sign request object.',
          content: { 'application/json': { schema: resolver(SignRequestSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Sign requests'],
    }),
    validator('json', SignRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
