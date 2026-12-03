import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'target.id': Schema.String.annotate({
            description: 'ID of the order.',
            jsonSchemaExamples: ['1172452900788-01'],
          }),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Number of notes per page. Maximum: 30.',
                jsonSchemaExamples: [20],
              }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'Number of the page to be retrieved.',
                jsonSchemaExamples: [3],
              }),
          ),
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String.annotate({
            description: 'Note description. Maximum number of characters: 2000.',
            jsonSchemaExamples: ['Order ID in the marketplace is 786-09.'],
          }),
          domain: Schema.String.annotate({
            description: 'Note domain.',
            jsonSchemaExamples: ['oms'],
          }),
          target: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target ID.',
                jsonSchemaExamples: ['v964735bdev-01'],
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target type.',
                jsonSchemaExamples: ['order'],
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target URL.',
                jsonSchemaExamples: [
                  'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                ],
              }),
            ),
          }).annotate({ description: 'Target.' }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          noteId: Schema.String.annotate({
            description: "Note's ID.",
            jsonSchemaExamples: ['654321cba'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
