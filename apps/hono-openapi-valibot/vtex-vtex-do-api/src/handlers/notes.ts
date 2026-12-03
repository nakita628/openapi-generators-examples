import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        'target.id': v.pipe(
          v.string(),
          v.description('ID of the order.'),
          v.metadata({ examples: ['1172452900788-01'] }),
        ),
        perPage: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of notes per page. Maximum: 30.'),
            v.metadata({ examples: [20] }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Number of the page to be retrieved.'),
            v.metadata({ examples: [3] }),
          ),
        ),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Note description. Maximum number of characters: 2000.'),
          v.metadata({ examples: ['Order ID in the marketplace is 786-09.'] }),
        ),
        domain: v.pipe(
          v.string(),
          v.description('Note domain.'),
          v.metadata({ examples: ['oms'] }),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Target ID.'),
                v.metadata({ examples: ['v964735bdev-01'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('Target type.'),
                v.metadata({ examples: ['order'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('Target URL.'),
                v.metadata({
                  examples: [
                    'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                  ],
                }),
              ),
            }),
          ),
          v.description('Target.'),
        ),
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
    validator(
      'param',
      v.object({
        noteId: v.pipe(
          v.string(),
          v.description("Note's ID."),
          v.metadata({ examples: ['654321cba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
