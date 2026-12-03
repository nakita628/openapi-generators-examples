import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CurrencySchema,
  FeesPaginatedSchema,
  FeeSchema,
  FeeUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
} from '../components'

export const feesHandler = new Hono()
  .get(
    '/fees',
    describeRoute({
      tags: ['fees'],
      summary: 'List all fees',
      description:
        'This endpoint is used for retrieving all fees that have been issued. Fees are returned from the oldest to the most recent.',
      operationId: 'findAllFees',
      responses: {
        '200': {
          description: 'Successful response',
          content: { 'application/json': { schema: resolver(FeesPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        external_subscription_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        event_transaction_id: z
          .string()
          .meta({ examples: ['et_12345678'] })
          .exactOptional(),
        currency: z
          .intersection(CurrencySchema, z.any().meta({ examples: ['USD'] }))
          .exactOptional(),
        fee_type: z
          .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
          .meta({ examples: ['charge'] })
          .exactOptional(),
        billable_metric_code: z
          .string()
          .meta({ examples: ['bm_code'] })
          .exactOptional(),
        payment_status: z
          .enum(['pending', 'succeeded', 'failed', 'refunded'])
          .meta({ examples: ['succeeded'] })
          .exactOptional(),
        created_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        created_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        succeeded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        failed_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_from: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
        refunded_at_to: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2023-03-28T12:21:51Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fees/:lago_id',
    describeRoute({
      tags: ['fees'],
      summary: 'Retrieve a specific fee',
      description: 'This endpoint is used for retrieving a specific fee that has been issued.',
      operationId: 'findFee',
      responses: {
        '200': {
          description: 'Fee',
          content: { 'application/json': { schema: resolver(FeeSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fees/:lago_id',
    describeRoute({
      tags: ['fees'],
      summary: 'Update a fee',
      description:
        'This endpoint is used for updating the payment status of a specific fee. Only a fee that is not attached to an invoice can be updated; once the fee is on an invoice, its payment status follows the invoice and the endpoint returns a `405` error.',
      operationId: 'updateFee',
      responses: {
        '200': {
          description: 'Fee updated',
          content: { 'application/json': { schema: resolver(FeeSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator('json', FeeUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fees/:lago_id',
    describeRoute({
      tags: ['fees'],
      summary: 'Delete a fee',
      description:
        'This endpoint is used for deleting a specific fee that has not yet been invoiced',
      operationId: 'deleteFee',
      responses: {
        '200': {
          description: 'Fee deleted',
          content: { 'application/json': { schema: resolver(FeeSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
