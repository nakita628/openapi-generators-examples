import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const notesHandler = new Hono()
  .get(
    '/notes',
    describeRoute({
      deprecated: false,
      description: 'Retrieves notes related to a specific `orderId`.',
      operationId: 'GetNotesbyorderId',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Get Notes by orderId',
      tags: ['Note'],
    }),
    validator(
      'query',
      type({
        'target.id': type('string').describe('ID of the order.'),
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of notes per page. Maximum: 30.'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of the page to be retrieved.'),
        'reason?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notes',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint creates a new note in VTEX DO. Be aware of the following limitations:\r\n\n\r- The maximum number of notes for an order is 30.\r\n\n\r- The maximum number of characters in a note's description is 2000.",
      operationId: 'NewNote',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                createdBy: {
                  email: 'pedro.costa@vtex.com.br',
                  id: 'fb542e51-5488-4c34-8d17-ed8fcf597a94',
                  key: null,
                  name: 'pedro.costa@vtex.com.br',
                },
                creationDate: '2022-01-11T15:49:17.8785392Z',
                description: "The order's ID in the marketplace is 786-09",
                domain: 'oms',
                id: 'A08CDB2519AC4FA49EB6099CF72C3642',
                lastUpdate: '2022-01-11T15:49:17.8785392Z',
                owner: 'c97ef6c8491a439f927cf9918644329f',
                target: {
                  id: 'v964735bdev-01',
                  type: 'order',
                  url: 'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                },
              },
              schema: {},
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Note',
      tags: ['Note'],
    }),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    validator(
      'json',
      type({
        description: type('string').describe(
          'Note description. Maximum number of characters: 2000.',
        ),
        domain: type('string').describe('Note domain.'),
        target: type({
          'id?': type('string').describe('Target ID.'),
          'type?': type('string').describe('Target type.'),
          'url?': type('string').describe('Target URL.'),
        }).describe('Target.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notes/:noteId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a given note in VTEX DO, filtering by `noteId`.',
      operationId: 'GetNote',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Retrieve Note',
      tags: ['Note'],
    }),
    validator('param', type({ noteId: type('string').describe("Note's ID.") })),
    validator('query', type({ 'reason?': 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
