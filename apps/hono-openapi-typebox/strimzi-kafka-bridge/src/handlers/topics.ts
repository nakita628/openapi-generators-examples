import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OffsetRecordSentListSchema,
  OffsetsSummarySchema,
  ErrorSchema,
  ProducerRecordListSchema,
  ProducerRecordToPartitionListSchema,
  TopicMetadataSchema,
  PartitionMetadataSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const topicsHandler = new Hono()
  .get(
    '/topics',
    describeRoute({
      tags: ['Topics'],
      description: 'Retrieves a list of all topics.',
      operationId: 'listTopics',
      responses: {
        '200': {
          description: 'List of topics.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname',
    describeRoute({
      tags: ['Topics'],
      description: 'Retrieves the metadata about a given topic.',
      operationId: 'getTopic',
      responses: {
        '200': {
          description: 'Topic metadata.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(TopicMetadataSchema)),
            },
          },
        },
        '404': {
          description: 'The specified topic was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: { error_code: 404, message: 'The specified topic was not found.' },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ topicname: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topics/:topicname',
    describeRoute({
      tags: ['Topics', 'Producer'],
      description:
        'Sends one or more records to a given topic, optionally specifying a partition, key, or both.',
      operationId: 'send',
      responses: {
        '200': {
          description:
            'Records sent. The response is returned with this status code even if some records failed to be delivered. Check each entry in the offsets array: a delivered record has partition and offset properties, and a record that failed to be delivered has error_code and message properties.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(OffsetRecordSentListSchema)),
              examples: {
                response: {
                  value: {
                    offsets: [
                      { partition: 2, offset: 0 },
                      { partition: 1, offset: 1 },
                      { partition: 2, offset: 2 },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'The record list is not valid.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: { error_code: 422, message: 'The record list contains invalid records.' },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ topicname: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          async: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProducerRecordListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions',
    describeRoute({
      tags: ['Topics'],
      description: 'Retrieves a list of partitions for the topic.',
      operationId: 'listPartitions',
      responses: {
        '200': {
          description: 'List of partitions.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PartitionMetadataSchema))),
            },
          },
        },
        '404': {
          description: 'The specified topic was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: { error_code: 404, message: 'The specified topic was not found.' },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ topicname: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid',
    describeRoute({
      tags: ['Topics'],
      description: 'Retrieves partition metadata for the topic partition.',
      operationId: 'getPartition',
      responses: {
        '200': {
          description: 'Partition metadata.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(PartitionMetadataSchema)),
            },
          },
        },
        '404': {
          description: 'The specified partition was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: { error_code: 404, message: 'The specified partition was not found.' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          topicname: Type.String(),
          partitionid: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topics/:topicname/partitions/:partitionid',
    describeRoute({
      tags: ['Topics', 'Producer'],
      description:
        'Sends one or more records to a given topic partition, optionally specifying a key.',
      operationId: 'sendToPartition',
      responses: {
        '200': {
          description:
            'Records sent. The response is returned with this status code even if some records failed to be delivered. Check each entry in the offsets array: a delivered record has partition and offset properties, and a record that failed to be delivered has error_code and message properties.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(OffsetRecordSentListSchema)),
              examples: {
                response: {
                  value: {
                    offsets: [
                      { partition: 2, offset: 0 },
                      { partition: 1, offset: 1 },
                      { partition: 2, offset: 2 },
                    ],
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'The record is not valid.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: { value: { error_code: 422, message: 'The record is not valid.' } },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          topicname: Type.String(),
          partitionid: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          async: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProducerRecordToPartitionListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:topicname/partitions/:partitionid/offsets',
    describeRoute({
      tags: ['Topics'],
      description: 'Retrieves a summary of the offsets for the topic partition.',
      operationId: 'getOffsets',
      responses: {
        '200': {
          description: 'A summary of the offsets of the topic partition.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(OffsetsSummarySchema)),
            },
          },
        },
        '404': {
          description: 'The specified topic partition was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified topic partition was not found.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          topicname: Type.String(),
          partitionid: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
