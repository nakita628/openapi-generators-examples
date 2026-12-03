import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConsumerRecordListSchema,
  CreatedConsumerSchema,
  ErrorSchema,
  ConsumerSchema,
  OffsetCommitSeekListSchema,
  PartitionsSchema,
  TopicsSchema,
  SubscribedTopicListSchema,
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

export const consumersHandler = new Hono()
  .post(
    '/consumers/:groupid',
    describeRoute({
      tags: ['Consumers'],
      description:
        'Creates a consumer instance in the given consumer group. You can optionally specify a consumer name and supported configuration options. It returns a base URI which must be used to construct URLs for subsequent requests against this consumer instance.',
      operationId: 'createConsumer',
      responses: {
        '200': {
          description: 'Consumer created successfully.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(CreatedConsumerSchema)),
              examples: {
                response: {
                  value: {
                    instance_id: 'consumer1',
                    base_uri: 'http://localhost:8080/consumers/my-group/instances/consumer1',
                  },
                },
              },
            },
          },
        },
        '409': {
          description:
            'A consumer instance with the specified name already exists in the HTTP Bridge.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 409,
                    message:
                      'A consumer instance with the specified name already exists in the HTTP Bridge.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'One or more consumer configuration options have invalid values.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 422,
                    message: 'One or more consumer configuration options have invalid values.',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupid: Type.String() }))),
    validator('json', toStandardSchemaV1(ConsumerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/beginning',
    describeRoute({
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to seek (and subsequently read from) the first offset in one or more given topic partitions.',
      operationId: 'seekToBeginning',
      responses: {
        '204': { description: 'Seek to the beginning performed successfully.' },
        '404': {
          description:
            'The specified consumer instance was not found, or the specified consumer instance did not have one of the specified partitions assigned.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PartitionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions/end',
    describeRoute({
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to seek (and subsequently read from) the offset at the end of one or more of the given topic partitions.',
      operationId: 'seekToEnd',
      responses: {
        '204': { description: 'Seek to the end performed successfully.' },
        '404': {
          description:
            'The specified consumer instance was not found, or the specified consumer instance did not have one of the specified partitions assigned.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PartitionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/subscription',
    describeRoute({
      tags: ['Consumers'],
      responses: {
        '200': {
          description: 'List of subscribed topics and partitions.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(SubscribedTopicListSchema)),
            },
          },
        },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
                  },
                },
              },
            },
          },
        },
      },
      operationId: 'listSubscriptions',
      description: 'Retrieves a list of the topics to which the consumer is subscribed.',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/subscription',
    describeRoute({
      tags: ['Consumers'],
      description:
        'Subscribes a consumer to one or more topics. You can describe the topics to which the consumer will subscribe in a list (of `Topics` type) or as a `topic_pattern` field. Each call replaces the subscriptions for the subscriber.',
      operationId: 'subscribe',
      responses: {
        '204': { description: 'Consumer subscribed successfully.' },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Subscriptions to topics, partitions, and patterns are mutually exclusive.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 409,
                    message:
                      'Subscriptions to topics, partitions, and patterns are mutually exclusive.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'A list (of `Topics` type) or a `topic_pattern` must be specified.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 422,
                    message: 'A list (of Topics type) or a topic_pattern must be specified.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(TopicsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name/subscription',
    describeRoute({
      tags: ['Consumers'],
      description: 'Unsubscribes a consumer from all topics.',
      operationId: 'unsubscribe',
      responses: {
        '204': { description: 'Consumer unsubscribed successfully.' },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/positions',
    describeRoute({
      tags: ['Seek', 'Consumers'],
      description:
        'Configures a subscribed consumer to fetch offsets from a particular offset the next time it fetches a set of records from a given topic partition. This overrides the default fetch behavior for consumers. You can specify one or more topic partitions.',
      operationId: 'seek',
      responses: {
        '204': { description: 'Seek performed successfully.' },
        '404': {
          description:
            'The specified consumer instance was not found, or the specified consumer instance did not have one of the specified partitions assigned.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OffsetCommitSeekListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/assignments',
    describeRoute({
      tags: ['Consumers'],
      description: 'Assigns one or more topic partitions to a consumer.',
      operationId: 'assign',
      responses: {
        '204': { description: 'Partitions assigned successfully.' },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
                  },
                },
              },
            },
          },
        },
        '409': {
          description: 'Subscriptions to topics, partitions, and patterns are mutually exclusive.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 409,
                    message:
                      'Subscriptions to topics, partitions, and patterns are mutually exclusive.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PartitionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/consumers/:groupid/instances/:name/records',
    describeRoute({
      tags: ['Consumers'],
      description:
        'Retrieves records for a subscribed consumer, including message values, topics, and partitions. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
      operationId: 'poll',
      responses: {
        '200': {
          description: 'Poll request executed successfully.',
          content: {
            'application/vnd.kafka.json.v2+json': {
              schema: resolver(toStandardSchemaV1(ConsumerRecordListSchema)),
              examples: {
                response: {
                  value: [
                    {
                      topic: 'topic',
                      key: 'key1',
                      value: { foo: 'bar' },
                      partition: 0,
                      offset: 2,
                      timestamp: 1591897790000,
                    },
                    {
                      topic: 'topic',
                      key: 'key2',
                      value: ['foo2', 'bar2'],
                      partition: 1,
                      offset: 3,
                      timestamp: 1591897790002,
                    },
                  ],
                },
              },
            },
            'application/vnd.kafka.binary.v2+json': {
              schema: resolver(toStandardSchemaV1(ConsumerRecordListSchema)),
              examples: {
                response: {
                  value:
                    '[\n  {\n    "topic": "test",\n    "key": "a2V5",\n    "value": "Y29uZmx1ZW50",\n    "partition": 1,\n    "offset": 100,\n  },\n  {\n    "topic": "test",\n    "key": "a2V5",\n    "value": "a2Fma2E=",\n    "partition": 2,\n    "offset": 101,\n  }\n]',
                },
              },
            },
            'application/vnd.kafka.text.v2+json': {
              schema: resolver(toStandardSchemaV1(ConsumerRecordListSchema)),
            },
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ConsumerRecordListSchema)),
            },
          },
        },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/vnd.kafka.json.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.binary.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.text.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
                  },
                },
              },
            },
          },
        },
        '406': {
          description:
            'The `format` used in the consumer creation request does not match the embedded format in the Accept header of this request or the bridge got a message from the topic which is not JSON encoded.',
          content: {
            'application/vnd.kafka.json.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.binary.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.text.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 406,
                    message:
                      'The `format` used in the consumer creation request does not match the embedded format in the Accept header of this request.',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Response exceeds the maximum number of bytes the consumer can receive.',
          content: {
            'application/vnd.kafka.json.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.binary.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.text.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 422,
                    message:
                      'Response exceeds the maximum number of bytes the consumer can receive',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_bytes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/consumers/:groupid/instances/:name',
    describeRoute({
      tags: ['Consumers'],
      description:
        'Deletes a specified consumer instance. The request for this operation MUST use the base URL (including the host and port) returned in the response from the `POST` request to `/consumers/{groupid}` that was used to create this consumer.',
      operationId: 'deleteConsumer',
      responses: {
        '204': { description: 'Consumer removed successfully.' },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/consumers/:groupid/instances/:name/offsets',
    describeRoute({
      tags: ['Consumers'],
      description:
        'Commits a list of consumer offsets. To commit offsets for all records fetched by the consumer, leave the request body empty.',
      operationId: 'commit',
      responses: {
        '204': { description: 'Commit made successfully.' },
        '404': {
          description: 'The specified consumer instance was not found.',
          content: {
            'application/vnd.kafka.v2+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                response: {
                  value: {
                    error_code: 404,
                    message: 'The specified consumer instance was not found.',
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
      toStandardSchemaV1(Type.Object({ groupid: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OffsetCommitSeekListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
