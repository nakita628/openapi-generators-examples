import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { PosStringOrNumberSchema, CustomFieldSchema, TrelloIDSchema } from '../components'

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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CustomFieldSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idModel: TrelloIDSchema.annotate({
            description:
              'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
          }),
          modelType: Schema.Literal('board').annotate({
            description:
              'The type of model that the Custom Field is being defined on. This should always be `board`.',
          }),
          name: Schema.String.annotate({ description: 'The name of the Custom Field' }),
          type: Schema.Literals(['checkbox', 'list', 'number', 'text', 'date']).annotate({
            description: 'The type of Custom Field to create.',
          }),
          options: Schema.optionalKey(
            Schema.String.annotate({ description: 'If the type is `checkbox` ' }),
          ),
          pos: PosStringOrNumberSchema.annotate({ description: '' }),
          display_cardFront: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Whether this Custom Field should be shown on the front of Cards',
          }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CustomFieldSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CustomFieldSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the Custom Field' }),
          ),
          pos: Schema.optionalKey(PosStringOrNumberSchema),
          'display/cardFront': Schema.optionalKey(
            Schema.Boolean.annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
