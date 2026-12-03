import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccountSchema,
  AccountListSchema,
  CreateAnAccountParametersSchema,
  ErrorSchema,
  UpdateAnAccountParametersSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'list_accounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountListSchema)) },
          },
          description: 'Account List',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'List Accounts',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
          entity_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter Accounts for those belonging to the specified Entity.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description: 'Filter Accounts for those with the specified status.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      operationId: 'create_an_account',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Create an Account',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAnAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'retrieve_an_account',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The identifier of the Account to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:account_id',
    describeRoute({
      operationId: 'update_an_account',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Update an Account',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The identifier of the Account to update.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAnAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/close',
    describeRoute({
      operationId: 'close_an_account',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Close an Account',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.annotate({
            description: 'The identifier of the Account to close.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
