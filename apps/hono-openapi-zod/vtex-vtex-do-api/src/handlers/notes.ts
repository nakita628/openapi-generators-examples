import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        'target.id': z
          .string()
          .meta({ description: 'ID of the order.', examples: ['1172452900788-01'] }),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of notes per page. Maximum: 30.', examples: [20] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Number of the page to be retrieved.', examples: [3] })
          .exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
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
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        description: z
          .string()
          .meta({
            description: 'Note description. Maximum number of characters: 2000.',
            examples: ['Order ID in the marketplace is 786-09.'],
          }),
        domain: z.string().meta({ description: 'Note domain.', examples: ['oms'] }),
        target: z
          .object({
            id: z
              .string()
              .meta({ description: 'Target ID.', examples: ['v964735bdev-01'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Target type.', examples: ['order'] })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'Target URL.',
                examples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              })
              .exactOptional(),
          })
          .meta({ description: 'Target.' }),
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
      z.object({ noteId: z.string().meta({ description: "Note's ID.", examples: ['654321cba'] }) }),
    ),
    validator(
      'query',
      z.object({
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
