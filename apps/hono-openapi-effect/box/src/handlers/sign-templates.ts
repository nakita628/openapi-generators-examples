import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, SignTemplateSchema, SignTemplatesSchema } from '../components'

export const signTemplatesHandler = new Hono()
  .get(
    '/sign_templates',
    describeRoute({
      operationId: 'get_sign_templates',
      summary: 'List Box Sign templates',
      description: 'Gets Box Sign templates created by a user.',
      responses: {
        '200': {
          description: 'Returns a collection of templates.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SignTemplatesSchema)),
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
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Sign templates'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sign_templates/:template_id',
    describeRoute({
      operationId: 'get_sign_templates_id',
      summary: 'Get Box Sign template by ID',
      description: 'Fetches details of a specific Box Sign template.',
      responses: {
        '200': {
          description: 'Returns details of a template.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SignTemplateSchema)) },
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
      tags: ['Box Sign templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
