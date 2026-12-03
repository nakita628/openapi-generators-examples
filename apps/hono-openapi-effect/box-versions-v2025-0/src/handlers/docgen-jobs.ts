import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, DocGenJobSchema, DocGenJobsFullSchema } from '../components'

export const docgenJobsHandler = new Hono()
  .get(
    '/docgen_jobs/:job_id',
    describeRoute({
      operationId: 'get_docgen_jobs_id_v2025.0',
      summary: 'Get Box Doc Gen job by ID',
      description: 'Get details of the Box Doc Gen job.',
      responses: {
        '200': {
          description: 'Details of the Box Doc Gen job.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocGenJobSchema)) },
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
            'Returned if the job is not found or the user does not\nhave access to the associated job.',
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
      tags: ['Box Doc Gen'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docgen_jobs',
    describeRoute({
      operationId: 'get_docgen_jobs_v2025.0',
      summary: 'List all Box Doc Gen jobs',
      description: 'Lists all Box Doc Gen jobs for a user.',
      responses: {
        '200': {
          description: 'A list of Box Doc Gen jobs.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocGenJobsFullSchema)),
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
      tags: ['Box Doc Gen'],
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
