import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  DomainResponseSchema,
  DomainDeleteSchema,
  DomainsResponseSchema,
  DomainsSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_get',
      summary: 'Retrieve a domain',
      description: 'Retrieve details for a single domain.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns domain related details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    describeRoute({
      operationId: 'domain_delete',
      summary: 'Delete a Domain',
      description:
        'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns the deleted link object.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DomainDeleteSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    describeRoute({
      operationId: 'domain_list',
      summary: 'List all domains',
      description: 'Retrieve a list of all created domains.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a list of all domains.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['configured', 'not_configured'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    describeRoute({
      operationId: 'domain_create',
      summary: 'Create Domain',
      description: 'Add a new custom domain that can be used to create custom links.',
      tags: ['URL Shortener'],
      responses: {
        '200': {
          description: 'Returns a domain object with details.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DomainResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                error: { code: 'invalid', message: 'domain is required', status_code: 422 },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DomainsSchema)),
    validator('form', Schema.toStandardSchemaV1(DomainsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
