import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              'Filter ACH Transfers to those that originated from the specified Account.',
            ),
          ),
          external_account_id: v.pipe(
            v.string(),
            v.description('Filter ACH Transfers to those made to the specified External Account.'),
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
      v.object({
        ach_transfer_id: v.pipe(v.string(), v.description('The identifier of the ACH Transfer.')),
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
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer to approve.'),
        ),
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
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the pending ACH Transfer to cancel.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
