import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, TransferRequestSchema } from '../components'

export const transfersHandler = new Hono()
  .get(
    '/transfers/:id',
    describeRoute({
      description: 'Returns a single transfer request.',
      operationId: 'findTransferRequestById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransferRequestSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'View a transfer request',
      tags: ['TransferRequests'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transfers/:id',
    describeRoute({
      description: 'Accept a transfer request.',
      operationId: 'acceptTransferRequest',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Accept a transfer request',
      tags: ['TransferRequests'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transfers/:id',
    describeRoute({
      description: 'Decline a transfer request.',
      operationId: 'declineTransferRequest',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Decline a transfer request',
      tags: ['TransferRequests'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
