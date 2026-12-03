import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'filter[type]': v.optional(
          v.pipe(
            v.literal('delete_phone_number_block'),
            v.description('Identifies the type of the background job.'),
            v.metadata({ examples: ['delete_phone_number_block'] }),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(
            v.picklist(['pending', 'in_progress', 'completed', 'failed']),
            v.description('Identifies the status of the background job.'),
            v.metadata({ examples: ['in_progress'] }),
          ),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        sort: v.optional(v.pipe(v.literal('created_at'), v.metadata({ examples: ['created_at'] }))),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumberBlocksJobSchema }))),
            },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: PhoneNumberBlocksJobSchema }))),
            },
          },
          description: 'Phone number blocks job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieves a phone number blocks job',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
