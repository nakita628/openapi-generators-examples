import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateAnAchReturnParametersSchema,
  ErrorSchema,
  InboundAchTransferReturnSchema,
  InboundAchTransferReturnListSchema,
} from '../components'

export const inboundAchTransferReturnsHandler = new Hono()
  .get(
    '/inbound_ach_transfer_returns',
    describeRoute({
      operationId: 'list_inbound_ach_transfer_returns',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InboundAchTransferReturnListSchema) } },
          description: 'Inbound ACH Transfer Return List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Inbound ACH Transfer Returns',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound_ach_transfer_returns',
    describeRoute({
      operationId: 'create_an_ach_return',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InboundAchTransferReturnSchema) } },
          description: 'Inbound ACH Transfer Return',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create an ACH Return',
    }),
    validator('json', CreateAnAchReturnParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound_ach_transfer_returns/:inbound_ach_transfer_return_id',
    describeRoute({
      operationId: 'retrieve_an_inbound_ach_transfer_return',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InboundAchTransferReturnSchema) } },
          description: 'Inbound ACH Transfer Return',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Inbound ACH Transfer Return',
    }),
    validator(
      'param',
      v.object({
        inbound_ach_transfer_return_id: v.pipe(
          v.string(),
          v.description('The identifier of the Inbound ACH Transfer Return to retrieve.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
