import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  ReimbursementsSchema,
  ReimbursementObjectSchema,
  ReimbursementSchema,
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

export const reimbursementsHandler = new Hono()
  .get(
    '/Reimbursements',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getReimbursements',
      summary: 'Retrieves reimbursements',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReimbursementsSchema)),
              example: {
                id: 'eea19a1d-a714-41c0-8730-94b6d4fbac84',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T00:17:27.1947108',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 5 },
                problem: null,
                reimbursements: [
                  {
                    reimbursementID: 'fef6115f-1606-4a74-be54-312d46b0eb0e',
                    name: 'Travel Allowance',
                    accountID: 'c7b73345-7f25-428a-bb97-7b20a1470a53',
                    currentRecord: true,
                  },
                  {
                    reimbursementID: '8e8d7849-26e1-41d1-a41f-7e1d0bfa147b',
                    name: 'Mileage',
                    accountID: '0be1631e-cc7e-4c27-951f-308c3307c0fe',
                    currentRecord: true,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reimbursements',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createReimbursement',
      summary: 'Creates a new reimbursement',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReimbursementObjectSchema)),
              example: {
                id: '310ecff7-8577-4e05-98a3-3ce7ecb2868a',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T00:43:39.0988382',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                reimbursement: {
                  reimbursementID: '2b1b587a-39f6-43f8-9dd9-a858314333c8',
                  name: 'My new Reimburse',
                  accountID: '9ee28149-32a9-4661-8eab-a28738696983',
                  currentRecord: true,
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReimbursementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reimbursements/:ReimbursementID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getReimbursement',
      summary: 'Retrieves a specific reimbursement by using a unique reimbursement id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReimbursementObjectSchema)),
              example: {
                id: '9c727a87-a96b-4998-b7e7-6b79347915cc',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-21T03:05:16.5248369',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                reimbursement: {
                  reimbursementID: 'fef6115f-1606-4a74-be54-312d46b0eb0e',
                  name: 'Travel Allowance',
                  accountID: 'c7b73345-7f25-428a-bb97-7b20a1470a53',
                  currentRecord: true,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ReimbursementID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
