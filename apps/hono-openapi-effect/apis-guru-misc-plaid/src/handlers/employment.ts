import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
} from '../components'

export const employmentHandler = new Hono().post(
  '/employment/verification/get',
  describeRoute({
    deprecated: true,
    description:
      '`/employment/verification/get` returns a list of employments through a user payroll that was verified by an end user.\n\nThis endpoint has been deprecated; new integrations should use `/credit/employment/get` instead.',
    externalDocs: { url: '/api/products/income/#employmentverificationget' },
    operationId: 'employmentVerificationGet',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': {
                value: {
                  employments: [
                    {
                      employer: { name: 'Plaid Inc' },
                      end_date: null,
                      platform_ids: {
                        employee_id: '1234567',
                        payroll_id: '1234567',
                        position_id: '8888',
                      },
                      start_date: '2020-01-01',
                      status: 'EMPLOYMENT_STATUS_ACTIVE',
                      title: 'Software Engineer',
                    },
                  ],
                  request_id: 'LhQf0THi8SH1yJm',
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(EmploymentVerificationGetResponseSchema)),
          },
        },
        description: 'OK',
      },
    },
    summary: "(Deprecated) Retrieve a summary of an individual's employment information",
    tags: ['plaid'],
  }),
  validator('json', Schema.toStandardSchemaV1(EmploymentVerificationGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
