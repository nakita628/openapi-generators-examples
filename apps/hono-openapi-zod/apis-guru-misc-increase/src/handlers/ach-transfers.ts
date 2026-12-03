import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AchTransferSchema,
  AchTransferListSchema,
  CreateAnAchTransferParametersSchema,
  ErrorSchema,
} from '../components'

export const achTransfersHandler = new Hono()
  .get(
    '/ach_transfers',
    describeRoute({
      operationId: 'list_ach_transfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchTransferListSchema) } },
          description: 'ACH Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List ACH Transfers',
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
              'Filter ACH Transfers to those that originated from the specified Account.',
          })
          .exactOptional(),
        external_account_id: z
          .string()
          .meta({
            description: 'Filter ACH Transfers to those made to the specified External Account.',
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
    '/ach_transfers',
    describeRoute({
      operationId: 'create_an_ach_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchTransferSchema) } },
          description: 'ACH Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an ACH Transfer',
    }),
    validator('json', CreateAnAchTransferParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ach_transfers/:ach_transfer_id',
    describeRoute({
      operationId: 'retrieve_an_ach_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchTransferSchema) } },
          description: 'ACH Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an ACH Transfer',
    }),
    validator(
      'param',
      z.object({
        ach_transfer_id: z.string().meta({ description: 'The identifier of the ACH Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ach_transfers/:ach_transfer_id/approve',
    describeRoute({
      description: 'Approves an ACH Transfer in a pending_approval state.',
      operationId: 'approve_an_ach_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchTransferSchema) } },
          description: 'ACH Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Approve an ACH Transfer',
    }),
    validator(
      'param',
      z.object({
        ach_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the ACH Transfer to approve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ach_transfers/:ach_transfer_id/cancel',
    describeRoute({
      description: 'Cancels an ACH Transfer in a pending_approval state.',
      operationId: 'cancel_a_pending_ach_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AchTransferSchema) } },
          description: 'ACH Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Cancel a pending ACH Transfer',
    }),
    validator(
      'param',
      z.object({
        ach_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending ACH Transfer to cancel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
