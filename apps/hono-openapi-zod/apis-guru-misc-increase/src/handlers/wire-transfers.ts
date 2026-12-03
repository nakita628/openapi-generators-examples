import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CreateAWireTransferParametersSchema,
  ErrorSchema,
  WireTransferSchema,
  WireTransferListSchema,
} from '../components'

export const wireTransfersHandler = new Hono()
  .get(
    '/wire_transfers',
    describeRoute({
      operationId: 'list_wire_transfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireTransferListSchema) } },
          description: 'Wire Transfer List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Wire Transfers',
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
            description: 'Filter Wire Transfers to those belonging to the specified Account.',
          })
          .exactOptional(),
        external_account_id: z
          .string()
          .meta({
            description: 'Filter Wire Transfers to those made to the specified External Account.',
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
    '/wire_transfers',
    describeRoute({
      operationId: 'create_a_wire_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireTransferSchema) } },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Wire Transfer',
    }),
    validator('json', CreateAWireTransferParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wire_transfers/:wire_transfer_id',
    describeRoute({
      operationId: 'retrieve_a_wire_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireTransferSchema) } },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Wire Transfer',
    }),
    validator(
      'param',
      z.object({
        wire_transfer_id: z.string().meta({ description: 'The identifier of the Wire Transfer.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_transfers/:wire_transfer_id/approve',
    describeRoute({
      operationId: 'approve_a_wire_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireTransferSchema) } },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Approve a Wire Transfer',
    }),
    validator(
      'param',
      z.object({
        wire_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the Wire Transfer to approve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wire_transfers/:wire_transfer_id/cancel',
    describeRoute({
      operationId: 'cancel_a_pending_wire_transfer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WireTransferSchema) } },
          description: 'Wire Transfer',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Cancel a pending Wire Transfer',
    }),
    validator(
      'param',
      z.object({
        wire_transfer_id: z
          .string()
          .meta({ description: 'The identifier of the pending Wire Transfer to cancel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
