import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefaultErrorResponseEntitySchema,
  DisbursementSchema,
  DisbursementInfoUpdateSchema,
  DisbursementsSchema,
  GrantSchema,
  GrantInfoSchema,
  GrantsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GrantsSchema)) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ counterpartyAccountHolderId: Type.String() })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GrantSchema)) } },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(GrantInfoSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GrantSchema)) } },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ grantId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DisbursementsSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ grantId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DisbursementSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ grantId: Type.String(), disbursementId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DisbursementSchema)) },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          grantId: Type.String({ minLength: 1 }),
          disbursementId: Type.String({ minLength: 1 }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DisbursementInfoUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
