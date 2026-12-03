import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CheckDepositSchema,
  CheckDepositListSchema,
  CreateACheckDepositParametersSchema,
  ErrorSchema,
} from '../components'

export const checkDepositsHandler = new Hono()
  .get(
    '/check_deposits',
    describeRoute({
      operationId: 'list_check_deposits',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckDepositListSchema) } },
          description: 'Check Deposit List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Check Deposits',
    }),
    validator(
      'query',
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
        account_id: z
          .string()
          .meta({
            description: 'Filter Check Deposits to those belonging to the specified Account.',
          })
          .exactOptional(),
        'created_at.after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_after': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
        'created_at.on_or_before': z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_deposits',
    describeRoute({
      operationId: 'create_a_check_deposit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckDepositSchema) } },
          description: 'Check Deposit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Check Deposit',
    }),
    validator('json', CreateACheckDepositParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/check_deposits/:check_deposit_id',
    describeRoute({
      operationId: 'retrieve_a_check_deposit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckDepositSchema) } },
          description: 'Check Deposit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Check Deposit',
    }),
    validator(
      'param',
      z.object({
        check_deposit_id: z
          .string()
          .meta({ description: 'The identifier of the Check Deposit to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
