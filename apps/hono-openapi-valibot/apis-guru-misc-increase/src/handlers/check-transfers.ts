import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
          account_id: v.pipe(
            v.string(),
            v.description(
              'Filter Check Transfers to those that originated from the specified Account.',
            ),
          ),
          'created_at.after': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
          'created_at.before': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
          'created_at.on_or_after': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
          'created_at.on_or_before': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            ),
          ),
        }),
      ),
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
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer.'),
        ),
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
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer to approve.'),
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
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the pending Check Transfer to cancel.'),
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
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
