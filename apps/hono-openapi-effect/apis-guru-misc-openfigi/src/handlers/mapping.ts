import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BulkMappingJobSchema, BulkMappingJobResultSchema } from '../components'

export const mappingHandler = new Hono()
  .post(
    '/mapping',
    describeRoute({
      description: 'Allows mapping from third-party identifiers to FIGIs.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BulkMappingJobResultSchema)),
            },
          },
          description: 'A list of FIGIs and their metadata.',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Invalid request (body).',
        },
        '401': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'API Key is invalid.',
        },
        '406': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: "Unsupported 'Accept' type.",
        },
        '413': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Too many mapping jobs in request.',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Internal server error.',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BulkMappingJobSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mapping/values/:key',
    describeRoute({
      description: 'Get values for enum-like fields.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ values: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
            },
          },
          description: 'The list of values.',
        },
        '400': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Invalid request (key).',
        },
        '500': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Internal server error.',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.Literals([
            'idType',
            'exchCode',
            'micCode',
            'currency',
            'marketSecDes',
            'securityType',
            'securityType2',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
