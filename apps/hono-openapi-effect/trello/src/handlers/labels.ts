import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { TrelloIDSchema, ColorSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Label',
      description: 'Get information about a single Label.',
      operationId: 'get-labels-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Label',
      description: 'Update a label by ID.',
      operationId: 'put-labels-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(ColorSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Label',
      description: 'Delete a label by ID.',
      operationId: 'delete-labels-id',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Update a field on a label',
      description: 'Update a field on a label.',
      operationId: 'put-labels-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, field: Schema.Literals(['color', 'name']) }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels',
    describeRoute({
      tags: [],
      summary: 'Create a Label',
      description: 'Create a new Label on a Board.',
      operationId: 'post-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, color: ColorSchema, idBoard: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
