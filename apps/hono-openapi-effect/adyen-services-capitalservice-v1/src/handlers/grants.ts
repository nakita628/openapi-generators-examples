import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GrantsSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ counterpartyAccountHolderId: Schema.String })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GrantSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GrantInfoSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GrantSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisbursementsSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DisbursementSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ grantId: Schema.String, disbursementId: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DisbursementSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          disbursementId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisbursementInfoUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
