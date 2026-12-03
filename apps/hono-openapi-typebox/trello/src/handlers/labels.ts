import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TrelloIDSchema, ColorSchema } from '../components'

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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.String({ default: 'all' })) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ name: Type.Optional(Type.String()), color: Type.Optional(ColorSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          field: Type.Union([Type.Literal('color'), Type.Literal('name')]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ value: TrelloIDSchema }))),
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
      toStandardSchemaV1(
        Type.Object({ name: Type.String(), color: ColorSchema, idBoard: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
