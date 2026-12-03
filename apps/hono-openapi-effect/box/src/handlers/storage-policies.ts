import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ClientErrorSchema, StoragePoliciesSchema, StoragePolicySchema } from '../components'

export const storagePoliciesHandler = new Hono()
  .get(
    '/storage_policies',
    describeRoute({
      operationId: 'get_storage_policies',
      summary: 'List storage policies',
      description: 'Fetches all the storage policies in the enterprise.',
      responses: {
        '200': {
          description: 'Returns a collection of storage policies.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoragePoliciesSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Standard and Zones Storage Policies'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
    '/storage_policies/:storage_policy_id',
    describeRoute({
      operationId: 'get_storage_policies_id',
      summary: 'Get storage policy',
      description: 'Fetches a specific storage policy.',
      responses: {
        '200': {
          description: 'Returns a storage policy object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StoragePolicySchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Standard and Zones Storage Policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ storage_policy_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
