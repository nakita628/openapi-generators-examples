import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  StackSchema,
  ErrorSchema,
  AuthorizationErrorResponse,
  InternalServerErrorResponse,
} from '../components'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    describeRoute({
      operationId: 'ListStacks',
      tags: ['Templates'],
      summary: 'List installed stacks',
      description:
        'Lists installed InfluxDB stacks.\n\nTo limit stacks in the response, pass query parameters in your request.\nIf no query parameters are passed, InfluxDB returns all installed stacks\nfor the organization.\n\n#### Related guides\n\n- [View InfluxDB stacks](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/).\n',
      responses: {
        '200': {
          description: 'Success. The response body contains the list of stacks.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ stacks: Schema.optionalKey(Schema.Array(StackSchema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request.\nThe response body contains detail about the error.\n\n#### InfluxDB OSS\n\n- Returns this error if an incorrect value is passed in the `org` parameter or `orgID` parameter.\n',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                orgIdMissing: {
                  summary: 'The orgID query parameter is missing',
                  value: {
                    code: 'invalid',
                    message: 'organization id[""] is invalid: id must have a length of 16 bytes',
                  },
                },
                orgProvidedNotFound: {
                  summary: "The org or orgID passed doesn't own the token passed in the header",
                  value: {
                    code: 'invalid',
                    message: 'failed to decode request body: organization not found',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          stackID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    describeRoute({
      operationId: 'CreateStack',
      tags: ['Templates'],
      summary: 'Create a stack',
      description:
        'Creates or initializes a stack.\n\nUse this endpoint to _manually_ initialize a new stack with the following\noptional information:\n\n  - Stack name\n  - Stack description\n  - URLs for template manifest files\n\nTo automatically create a stack when applying templates,\nuse the [/api/v2/templates/apply endpoint](#operation/ApplyTemplate).\n\n#### Required permissions\n\n- `write` permission for the organization\n\n#### Related guides\n\n- [Initialize an InfluxDB stack](https://docs.influxdata.com/influxdb/latest/influxdb-templates/stacks/init/).\n- [Use InfluxDB templates](https://docs.influxdata.com/influxdb/latest/influxdb-templates/use/#apply-templates-to-an-influxdb-instance).\n',
      responses: {
        '201': {
          description: 'Success. Returns the newly created stack.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
        },
        '401': AuthorizationErrorResponse,
        '422': {
          description:
            "Unprocessable entity.\n\nThe error may indicate one of the following problems:\n\n- The request body isn't valid--the request is well-formed, but InfluxDB can't process it due to semantic errors.\n- You passed a parameter combination that InfluxDB doesn't support.\n",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': InternalServerErrorResponse,
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          urls: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'ReadStack',
      tags: ['Templates'],
      summary: 'Retrieve a stack',
      responses: {
        '200': {
          description: 'Returns the stack.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'DeleteStack',
      tags: ['Templates'],
      summary: 'Delete a stack and associated resources',
      responses: {
        '204': { description: 'The stack and its associated resources were deleted.' },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    describeRoute({
      operationId: 'UpdateStack',
      tags: ['Templates'],
      summary: 'Update a stack',
      responses: {
        '200': {
          description: 'Returns the updated stack.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          templateURLs: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          additionalResources: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                resourceID: Schema.String,
                kind: Schema.String,
                templateMetaName: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    describeRoute({
      operationId: 'UninstallStack',
      tags: ['Templates'],
      summary: 'Uninstall a stack',
      responses: {
        '200': {
          description: 'Returns the uninstalled stack.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StackSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stack_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
