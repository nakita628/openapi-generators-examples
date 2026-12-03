import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/vnd.kafka.v2+json': { schema: resolver(type('string[]')) } },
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
    validator('param', type({ topicname: 'string' })),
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
    validator('param', type({ topicname: 'string' })),
    validator(
      'query',
      type({
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
            'application/vnd.kafka.v2+json': {
              schema: resolver(type(PartitionMetadataSchema).array()),
            },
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
    validator('param', type({ topicname: 'string' })),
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
      type({
        topicname: 'string',
        partitionid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
      type({
        topicname: 'string',
        partitionid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    validator(
      'query',
      type({
        'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        topicname: 'string',
        partitionid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
