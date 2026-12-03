import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'account_id?': type('string').describe(
          'Filter Check Transfers to those that originated from the specified Account.',
        ),
        'created_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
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
      type({ check_transfer_id: type('string').describe('The identifier of the Check Transfer.') }),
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
      type({
        check_transfer_id: type('string').describe(
          'The identifier of the Check Transfer to approve.',
        ),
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
      type({
        check_transfer_id: type('string').describe(
          'The identifier of the pending Check Transfer to cancel.',
        ),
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
      type({ check_transfer_id: type('string').describe('The identifier of the Check Transfer.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
