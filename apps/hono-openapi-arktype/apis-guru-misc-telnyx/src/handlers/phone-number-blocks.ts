import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PhoneNumberBlocksJobSchema,
  PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema,
  GenericErrorResponseResponse,
  ListPhoneNumberBlocksJobsResponseResponse,
} from '../components'

export const phoneNumberBlocksHandler = new Hono()
  .get(
    '/phone_number_blocks/jobs',
    describeRoute({
      operationId: 'listPhoneNumberBlocksJobs',
      responses: {
        '200': ListPhoneNumberBlocksJobsResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Lists the phone number blocks jobs',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator(
      'query',
      type({
        'filter[type]?': type("'delete_phone_number_block'").describe(
          'Identifies the type of the background job.',
        ),
        'filter[status]?': type("'pending' | 'in_progress' | 'completed' | 'failed'").describe(
          'Identifies the status of the background job.',
        ),
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'sort?': "'created_at'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_number_blocks/jobs/delete_phone_number_block',
    describeRoute({
      description:
        'Creates a new background job to delete all the phone numbers associated with the given block. We will only consider the phone number block as deleted after all phone numbers associated with it are removed, so multiple executions of this job may be necessary in case some of the phone numbers present errors during the deletion process.',
      operationId: 'createPhoneNumberBlocksJobDeletePhoneNumberBlock',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': PhoneNumberBlocksJobSchema })) },
          },
          description: 'Phone number blocks job delete phone numbers requested.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Deletes all numbers associated with a phone number block',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator('json', PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_number_blocks/jobs/:id',
    describeRoute({
      operationId: 'retrievePhoneNumberBlocksJob',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': PhoneNumberBlocksJobSchema })) },
          },
          description: 'Phone number blocks job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieves a phone number blocks job',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
