import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DefaultErrorResponseEntitySchema,
  DisbursementSchema,
  DisbursementInfoUpdateSchema,
  DisbursementsSchema,
  GrantSchema,
  GrantInfoSchema,
  GrantsSchema,
} from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    describeRoute({
      tags: ['Grants'],
      summary: 'Get all the grants of an account holder',
      description: 'Returns a list of all the grants of a specific account holder.',
      operationId: 'get-grants',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(GrantsSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('query', type({ counterpartyAccountHolderId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/grants',
    describeRoute({
      tags: ['Grants'],
      summary: 'Make a request for a grant',
      description: 'Make a request for a grant on behalf of an account holder.',
      operationId: 'post-grants',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(GrantSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('json', GrantInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId',
    describeRoute({
      tags: ['Grants'],
      summary: 'Get the details of a grant',
      description: 'Returns the details of the specified grant.',
      operationId: 'get-grants-grantId',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(GrantSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', type({ grantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements',
    describeRoute({
      tags: ['Grants'],
      summary: 'Get all the disbursements of a grant',
      description: 'Returns the disbursements of a specified grant.',
      operationId: 'get-grants-grantId-disbursements',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(DisbursementsSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', type({ grantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    describeRoute({
      tags: ['Grants'],
      summary: 'Get disbursement details',
      description: 'Returns the details of a disbursement specified in the path.',
      operationId: 'get-grants-grantId-disbursements-disbursementId',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(DisbursementSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', type({ grantId: 'string', disbursementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    describeRoute({
      tags: ['Grants'],
      summary: 'Update the repayment configuration of a disbursement',
      description:
        "Update the percentage of your user's net income that is deducted for repaying the grant.",
      operationId: 'patch-grants-grantId-disbursements-disbursementId',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: { 'application/json': { schema: resolver(DisbursementSchema) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        grantId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        disbursementId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    validator('json', DisbursementInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
