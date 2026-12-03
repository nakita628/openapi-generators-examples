import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CapitalGrantSchema,
  CapitalGrantInfoSchema,
  CapitalGrantsSchema,
  RestServiceErrorSchema,
} from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    describeRoute({
      tags: ['Capital'],
      summary: 'Get a capital account',
      description: 'Returns a list of grants with status and outstanding balances.',
      operationId: 'get-grants',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(CapitalGrantsSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('query', z.object({ counterpartyAccountHolderId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    describeRoute({
      tags: ['Capital'],
      summary: 'Request a grant payout',
      description: 'Requests the payout of the selected grant offer.',
      operationId: 'post-grants',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: {
            'application/json': {
              schema: resolver(CapitalGrantSchema),
              examples: {
                requestGrant: { $ref: '#/components/examples/post-grants-requestGrant-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          headers: { 'Idempotency-Key': { $ref: '#/components/headers/Idempotency-Key' } },
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    validator('json', CapitalGrantInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:id',
    describeRoute({
      tags: ['Capital'],
      summary: 'Get grant reference details',
      description: 'Returns the details of a capital account specified in the path.',
      operationId: 'get-grants-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(CapitalGrantSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '404': {
          description: 'Not Found - the payment was not found',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(RestServiceErrorSchema) } },
        },
      },
      deprecated: true,
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
