import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateAnExternalAccountParametersSchema,
  ErrorSchema,
  ExternalAccountSchema,
  ExternalAccountListSchema,
  UpdateAnExternalAccountParametersSchema,
} from '../components'

export const externalAccountsHandler = new Hono()
  .get(
    '/external_accounts',
    describeRoute({
      operationId: 'list_external_accounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalAccountListSchema)),
            },
          },
          description: 'External Account List',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'List External Accounts',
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
          'status.in': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['active', 'archived']))),
            ).annotate({
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/external_accounts',
    describeRoute({
      operationId: 'create_an_external_account',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalAccountSchema)),
            },
          },
          description: 'External Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Create an External Account',
    }),
    validator('json', Schema.toStandardSchemaV1(CreateAnExternalAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/external_accounts/:external_account_id',
    describeRoute({
      operationId: 'retrieve_an_external_account',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalAccountSchema)),
            },
          },
          description: 'External Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve an External Account',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_account_id: Schema.String.annotate({
            description: 'The identifier of the External Account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/external_accounts/:external_account_id',
    describeRoute({
      operationId: 'update_an_external_account',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ExternalAccountSchema)),
            },
          },
          description: 'External Account',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Update an External Account',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_account_id: Schema.String.annotate({
            description: 'The external account identifier.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAnExternalAccountParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
