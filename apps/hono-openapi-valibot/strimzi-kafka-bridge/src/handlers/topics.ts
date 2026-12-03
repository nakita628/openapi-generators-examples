import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OffsetRecordSentListSchema,
  OffsetsSummarySchema,
  ErrorSchema,
  ProducerRecordListSchema,
  ProducerRecordToPartitionListSchema,
  TopicMetadataSchema,
  PartitionMetadataSchema,
} from '../components'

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
          content: { 'application/vnd.kafka.v2+json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/vnd.kafka.v2+json': { schema: resolver(TopicMetadataSchema) } },
        },
        '404': {
          description: 'The specified topic was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(ErrorSchema),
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
    validator('param', v.object({ topicname: v.string() })),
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
              schema: resolver(OffsetRecordSentListSchema),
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
              schema: resolver(ErrorSchema),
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
    validator('param', v.object({ topicname: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          async: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', ProducerRecordListSchema),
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
            'application/vnd.kafka.v2+json': { schema: resolver(v.array(PartitionMetadataSchema)) },
          },
        },
        '404': {
          description: 'The specified topic was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(ErrorSchema),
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
    validator('param', v.object({ topicname: v.string() })),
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
            'application/vnd.kafka.v2+json': { schema: resolver(PartitionMetadataSchema) },
          },
        },
        '404': {
          description: 'The specified partition was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(ErrorSchema),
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
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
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
              schema: resolver(OffsetRecordSentListSchema),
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
              schema: resolver(ErrorSchema),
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
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          async: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', ProducerRecordToPartitionListSchema),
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
          content: { 'application/vnd.kafka.v2+json': { schema: resolver(OffsetsSummarySchema) } },
        },
        '404': {
          description: 'The specified topic partition was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(ErrorSchema),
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
      v.object({
        topicname: v.string(),
        partitionid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
