import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[type]': z
          .literal('delete_phone_number_block')
          .meta({
            description: 'Identifies the type of the background job.',
            examples: ['delete_phone_number_block'],
          })
          .exactOptional(),
        'filter[status]': z
          .enum(['pending', 'in_progress', 'completed', 'failed'])
          .meta({
            description: 'Identifies the status of the background job.',
            examples: ['in_progress'],
          })
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .literal('created_at')
          .meta({ examples: ['created_at'] })
          .exactOptional(),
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
              schema: resolver(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() })),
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
              schema: resolver(z.object({ data: PhoneNumberBlocksJobSchema.exactOptional() })),
            },
          },
          description: 'Phone number blocks job details.',
        },
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieves a phone number blocks job',
      tags: ['Number Blocks Background Jobs'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
