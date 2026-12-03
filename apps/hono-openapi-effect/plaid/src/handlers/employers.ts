import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PlaidErrorSchema,
  EmployersSearchRequestSchema,
  EmployersSearchResponseSchema,
} from '../components'

export const employersHandler = new Hono().post(
  '/employers/search',
  describeRoute({
    tags: ['plaid'],
    externalDocs: { url: '/api/employers/#employerssearch' },
    operationId: 'employersSearch',
    summary: '(Deprecated) Search employer database',
    deprecated: true,
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EmployersSearchResponseSchema)),
            examples: {
              'example-1': {
                value: {
                  employers: [
                    {
                      name: 'Plaid Inc.',
                      address: {
                        city: 'San Francisco',
                        country: 'US',
                        postal_code: '94103',
                        region: 'CA',
                        street: '1098 Harrison St',
                      },
                      confidence_score: 1,
                      employer_id: 'emp_1',
                    },
                  ],
                  request_id: 'ixTBLZGvhD4NnmB',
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
      "`/employers/search` allows you the ability to search Plaid's database of known employers, for use with Deposit Switch. You can use this endpoint to look up a user's employer in order to confirm that they are supported. Users with non-supported employers can then be routed out of the Deposit Switch flow.\n\nThe data in the employer database is currently limited. As the Deposit Switch and Income products progress through their respective beta periods, more employers are being regularly added. Because the employer database is frequently updated, we recommend that you do not cache or store data from this endpoint for more than a day.",
  }),
  validator('json', Schema.toStandardSchemaV1(EmployersSearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
