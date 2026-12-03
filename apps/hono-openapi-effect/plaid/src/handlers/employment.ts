import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PlaidErrorSchema,
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
} from '../components'

export const employmentHandler = new Hono().post(
  '/employment/verification/get',
  describeRoute({
    deprecated: true,
    summary: "(Deprecated) Retrieve a summary of an individual's employment information",
    tags: ['plaid'],
    operationId: 'employmentVerificationGet',
    externalDocs: { url: '/api/products/income/#employmentverificationget' },
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EmploymentVerificationGetResponseSchema)),
            examples: {
              'example-1': {
                value: {
                  employments: [
                    {
                      status: 'EMPLOYMENT_STATUS_ACTIVE',
                      start_date: '2020-01-01',
                      end_date: null,
                      employer: { name: 'Plaid Inc' },
                      title: 'Software Engineer',
                      platform_ids: {
                        employee_id: '1234567',
                        position_id: '8888',
                        payroll_id: '1234567',
                      },
                    },
                  ],
                  request_id: 'LhQf0THi8SH1yJm',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error response',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
        },
      },
    },
    description:
      '`/employment/verification/get` returns a list of employments through a user payroll that was verified by an end user.\n\nThis endpoint has been deprecated; new integrations should use `/credit/employment/get` instead.',
  }),
  validator('json', Schema.toStandardSchemaV1(EmploymentVerificationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
