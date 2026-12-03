import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountTransferSchema,
  AccountTransferListSchema,
  CreateAnAccountTransferParametersSchema,
  ErrorSchema,
} from '../components'

export const accountTransfersHandler = new Hono()
  .get(
    '/account_transfers',
    describeRoute({
      operationId: 'list_account_transfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTransferListSchema) } },
          description: 'Account Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Account Transfers',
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
              'Filter Account Transfers to those that originated from the specified Account.',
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
    '/account_transfers',
    describeRoute({
      operationId: 'create_an_account_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTransferSchema) } },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an Account Transfer',
    }),
    validator('json', CreateAnAccountTransferParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_transfers/:account_transfer_id',
    describeRoute({
      operationId: 'retrieve_an_account_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTransferSchema) } },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account Transfer',
    }),
    validator(
      'param',
      z.object({
        account_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Account Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_transfers/:account_transfer_id/approve',
    describeRoute({
      operationId: 'approve_an_account_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTransferSchema) } },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Approve an Account Transfer',
    }),
    validator(
      'param',
      z.object({
        account_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Account Transfer to approve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_transfers/:account_transfer_id/cancel',
    describeRoute({
      operationId: 'cancel_an_account_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTransferSchema) } },
          description: 'Account Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Cancel an Account Transfer',
    }),
    validator(
      'param',
      z.object({
        account_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Account Transfer to cancel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
