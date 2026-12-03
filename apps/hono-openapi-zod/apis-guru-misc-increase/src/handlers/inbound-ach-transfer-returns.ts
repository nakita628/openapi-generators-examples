import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      }),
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
      z.object({
        inbound_ach_transfer_return_id: z
          .string()
          .meta({ description: 'The identifier of the Inbound ACH Transfer Return to retrieve.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
