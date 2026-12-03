import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          'target.id': Type.String({
            description: 'ID of the order.',
            examples: ['1172452900788-01'],
          }),
          perPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          reason: Type.Optional(Type.String({ examples: ['data-validation'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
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
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          description: Type.String({
            description: 'Note description. Maximum number of characters: 2000.',
            examples: ['Order ID in the marketplace is 786-09.'],
          }),
          domain: Type.String({ description: 'Note domain.', examples: ['oms'] }),
          target: Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'Target ID.', examples: ['v964735bdev-01'] }),
              ),
              type: Type.Optional(
                Type.String({ description: 'Target type.', examples: ['order'] }),
              ),
              url: Type.Optional(
                Type.String({
                  description: 'Target URL.',
                  examples: [
                    'https://basedevmkp.vtexcommercebeta.com.br/admin/checkout/#/orders/v964741bdev-01',
                  ],
                }),
              ),
            },
            { description: 'Target.' },
          ),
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
      toStandardSchemaV1(
        Type.Object({
          noteId: Type.String({ description: "Note's ID.", examples: ['654321cba'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ reason: Type.Optional(Type.String({ examples: ['data-validation'] })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
