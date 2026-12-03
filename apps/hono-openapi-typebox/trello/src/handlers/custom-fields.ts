import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PosStringOrNumberSchema, CustomFieldSchema, TrelloIDSchema } from '../components'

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

export const customFieldsHandler = new Hono()
  .post(
    '/customFields',
    describeRoute({
      tags: [],
      summary: 'Create a new Custom Field on a Board',
      description: 'Create a new Custom Field on a board.',
      operationId: 'post-customfields',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          idModel: TrelloIDSchema,
          modelType: Type.Literal('board', {
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
          name: Type.String({ description: 'The name of the Custom Field' }),
          type: Type.Union(
            [
              Type.Literal('checkbox'),
              Type.Literal('list'),
              Type.Literal('number'),
              Type.Literal('text'),
              Type.Literal('date'),
            ],
            { description: 'The type of Custom Field to create.' },
          ),
          options: Type.Optional(Type.String({ description: 'If the type is `checkbox` ' })),
          pos: PosStringOrNumberSchema,
          display_cardFront: Type.Optional(
            Type.Boolean({
              description: 'Whether this Custom Field should be shown on the front of Cards',
              default: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Custom Field',
      description: '',
      operationId: 'get-customfields-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customFields/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Custom Field definition',
      description: 'Update a Custom Field definition.',
      operationId: 'put-customfields-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'The name of the Custom Field' })),
          pos: Type.Optional(PosStringOrNumberSchema),
          'display/cardFront': Type.Optional(
            Type.Boolean({
              description: 'Whether to display this custom field on the front of cards',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Custom Field definition',
      description: 'Delete a Custom Field from a board.',
      operationId: 'delete-customfields-id',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options',
    describeRoute({
      tags: [],
      summary: 'Get Options of Custom Field drop down',
      description: 'Get the options of a drop down Custom Field',
      operationId: 'post-customfields-id-options',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customFields/:id/options',
    describeRoute({
      tags: [],
      summary: 'Add Option to Custom Field dropdown',
      description: 'Add an option to a dropdown Custom Field',
      operationId: 'get-customfields-id-options',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customFields/:id/options/:idCustomFieldOption',
    describeRoute({
      tags: [],
      summary: 'Get Option of Custom Field dropdown',
      description: 'Retrieve a specific, existing Option on a given dropdown-type Custom Field',
      operationId: 'get-customfields-options-idcustomfieldoption',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customFields/:id/options/:idCustomFieldOption',
    describeRoute({
      tags: [],
      summary: 'Delete Option of Custom Field dropdown',
      description: 'Delete an option from a Custom Field dropdown.',
      operationId: 'delete-customfields-options-idcustomfieldoption',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
