import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  DocGenTagsSchema,
  DocGenTagsProcessingMessageSchema,
  DocGenTemplateSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplatesSchema,
} from '../components'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    describeRoute({
      operationId: 'get_docgen_templates_v2025.0',
      summary: 'List Box Doc Gen templates',
      description: 'Lists Box Doc Gen templates on which the user is a collaborator.',
      responses: {
        '200': {
          description: 'Returns a collection of templates.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocGenTemplatesSchema)),
            },
          },
        },
        '400': {
          description: 'Returned if the user has passed in a malformed marker or limit value.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/docgen_templates',
    describeRoute({
      operationId: 'post_docgen_templates_v2025.0',
      summary: 'Create Box Doc Gen template',
      description: 'Marks a file as a Box Doc Gen template.',
      responses: {
        '201': {
          description: 'The file which has now been marked as a Box Doc Gen template.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocGenTemplateBaseSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the request due to an apparent client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(DocGenTemplateCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id',
    describeRoute({
      operationId: 'get_docgen_templates_id_v2025.0',
      summary: 'Get Box Doc Gen template by ID',
      description: 'Lists details of a specific Box Doc Gen template.',
      responses: {
        '200': {
          description: 'Returns a template.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocGenTemplateSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the template is not found or the user does not\nhave access to the associated template.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/docgen_templates/:template_id',
    describeRoute({
      operationId: 'delete_docgen_templates_id_v2025.0',
      summary: 'Delete Box Doc Gen template',
      description: 'Unmarks file as Box Doc Gen template.',
      responses: {
        '204': {
          description:
            'Returns an empty response when a file is no longer marked as a Box Doc Gen template.',
        },
        '400': {
          description:
            'The server cannot or will not process the request due to an apparent client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the template is not found or the user does not\nhave access to the associated template.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_templates/:template_id/tags',
    describeRoute({
      operationId: 'get_docgen_templates_id_tags_v2025.0',
      summary: 'List all Box Doc Gen template tags in template',
      description: 'Lists all tags in a Box Doc Gen template.',
      responses: {
        '200': {
          description: 'A list of document generation template tags.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocGenTagsSchema)) },
          },
        },
        '202': {
          description: 'Processing tags for the file.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocGenTagsProcessingMessageSchema)),
            },
          },
        },
        '400': {
          description: 'Returned if the user has passed in a malformed marker or limit value.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'The client does not have access rights to the content or resource requested.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'The requested resource could not be found but may be available in the future.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '429': {
          description: 'The user has sent too many requests in a given amount of time.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected condition was encountered on the server.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Doc Gen templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_version_id: Schema.optionalKey(Schema.String),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
