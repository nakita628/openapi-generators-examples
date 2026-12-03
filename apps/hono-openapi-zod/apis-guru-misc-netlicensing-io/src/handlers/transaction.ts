import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

export const transactionHandler = new Hono()
  .get(
    '/transaction',
    describeRoute({
      description: 'Return a list of all Transactions for the current Vendor',
      operationId: 'listTransactions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NetlicensingSchema)) },
            'application/xml': { schema: resolver(z.array(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Transactions',
      tags: ['Transaction'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction',
    describeRoute({
      description: 'Creates a new Transaction',
      operationId: 'createTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'form',
      z.object({
        active: z.stringbool().meta({ description: "Always 'true' for Transactions" }),
        dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
        licenseeNumber: z.string().exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Transaction',
          })
          .exactOptional(),
        paymentMethod: z.string().exactOptional(),
        source: z.literal('SHOP').meta({ description: 'AUTO Transaction for internal use only' }),
        status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:transactionNumber',
    describeRoute({
      description: "Return a Transaction by 'transactionNumber'",
      operationId: 'getTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get Transaction ',
      tags: ['Transaction'],
    }),
    validator('param', z.object({ transactionNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction/:transactionNumber',
    describeRoute({
      description: 'Sets the provided properties to a Transaction. Return an updated Transaction',
      operationId: 'updateTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(NetlicensingSchema) },
            'application/xml': { schema: resolver(NetlicensingSchema) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update Transaction',
      tags: ['Transaction'],
    }),
    validator('param', z.object({ transactionNumber: z.string() })),
    validator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({ description: "Always 'true' for Transactions" })
          .exactOptional(),
        dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Transaction',
          })
          .exactOptional(),
        paymentMethod: z.string().exactOptional(),
        source: z
          .literal('SHOP')
          .meta({ description: 'AUTO Transaction for internal use only' })
          .exactOptional(),
        status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
