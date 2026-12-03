import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UpdateNumberOrderPhoneNumberRequestSchema,
  GenericErrorResponseResponse,
  ListNumberOrderPhoneNumbersResponseResponse,
  NumberOrderPhoneNumberResponseResponse,
} from '../components'

export const numberOrderPhoneNumbersHandler = new Hono()
  .get(
    '/number_order_phone_numbers',
    describeRoute({
      description: 'Get a list of phone numbers associated to orders.',
      operationId: 'retrieveNumberOrderPhoneNumbers',
      responses: {
        '200': ListNumberOrderPhoneNumbersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a list of phone numbers associated to orders',
      tags: ['Number Orders'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    describeRoute({
      description: 'Get an existing number order phone number.',
      operationId: 'retrieveNumberOrderPhoneNumber',
      responses: {
        '200': NumberOrderPhoneNumberResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a number order phone number.',
      tags: ['Number Orders'],
    }),
    validator('param', v.object({ number_order_phone_number_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    describeRoute({
      description: 'Updates a number order phone number.',
      operationId: 'updateNumberOrderPhoneNumber',
      responses: {
        '200': NumberOrderPhoneNumberResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Update a number order phone number.',
      tags: ['Number Orders'],
    }),
    validator('param', v.object({ number_order_phone_number_id: v.string() })),
    validator('json', UpdateNumberOrderPhoneNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
