import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CheckTransferSchema,
  CheckTransferListSchema,
  CreateACheckTransferParametersSchema,
  ErrorSchema,
} from '../components'

export const checkTransfersHandler = new Hono()
  .get(
    '/check_transfers',
    describeRoute({
      operationId: 'list_check_transfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckTransferListSchema) } },
          description: 'Check Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Check Transfers',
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
            description:
              'Filter Check Transfers to those that originated from the specified Account.',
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
    '/check_transfers',
    describeRoute({
      operationId: 'create_a_check_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckTransferSchema) } },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Check Transfer',
    }),
    validator('json', CreateACheckTransferParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/check_transfers/:check_transfer_id',
    describeRoute({
      operationId: 'retrieve_a_check_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckTransferSchema) } },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Check Transfer',
    }),
    validator(
      'param',
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Check Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_transfers/:check_transfer_id/approve',
    describeRoute({
      operationId: 'approve_a_check_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckTransferSchema) } },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Approve a Check Transfer',
    }),
    validator(
      'param',
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Check Transfer to approve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_transfers/:check_transfer_id/cancel',
    describeRoute({
      operationId: 'cancel_a_pending_check_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckTransferSchema) } },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Cancel a pending Check Transfer',
    }),
    validator(
      'param',
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Check Transfer to cancel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/check_transfers/:check_transfer_id/stop_payment',
    describeRoute({
      operationId: 'request_a_stop_payment_on_a_check_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckTransferSchema) } },
          description: 'Check Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Request a stop payment on a Check Transfer',
    }),
    validator(
      'param',
      z.object({
        check_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Check Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
