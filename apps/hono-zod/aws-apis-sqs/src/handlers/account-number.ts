import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  StringSchema,
  TagValueSchema,
  DeleteMessageBatchRequestEntrySchema,
  QueueAttributeNameSchema,
  MessageAttributeNameSchema,
  TagKeySchema,
  BinarySchema,
} from '../components'

export const accountNumberHandler = new Hono()
  .get(
    '/:AccountNumber/:QueueName/#Action=AddPermission',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Label: z.string(),
        AWSAccountIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Actions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('AddPermission'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibility',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ReceiptHandle: z.string(),
        VisibilityTimeout: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Action: z.literal('ChangeMessageVisibility'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibilityBatch',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Entries: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  Id: z.intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>An identifier for this particular receipt handle used to communicate the result.</p> <note> <p>The <code>Id</code>s of a batch request need to be unique within a request.</p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_).</p> </note>',
                      }),
                  ),
                  ReceiptHandle: z.intersection(
                    StringSchema,
                    z.any().meta({ description: 'A receipt handle.' }),
                  ),
                  VisibilityTimeout: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            "The new value (in seconds) for the message's visibility timeout.",
                        }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Encloses a receipt handle and an entry ID for each message in <code> <a>ChangeMessageVisibilityBatch</a>.</code> ',
                }),
              z.any(),
            ),
          ),
        ),
        Action: z.literal('ChangeMessageVisibilityBatch'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessage',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ReceiptHandle: z.string(),
        Action: z.literal('DeleteMessage'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessageBatch',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Entries: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(DeleteMessageBatchRequestEntrySchema, z.any())),
        ),
        Action: z.literal('DeleteMessageBatch'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteQueue',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ Action: z.literal('DeleteQueue'), Version: z.literal('2012-11-05') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=GetQueueAttributes',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        AttributeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(QueueAttributeNameSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('GetQueueAttributes'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ListDeadLetterSourceQueues',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('ListDeadLetterSourceQueues'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ListQueueTags',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ Action: z.literal('ListQueueTags'), Version: z.literal('2012-11-05') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=PurgeQueue',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({ Action: z.literal('PurgeQueue'), Version: z.literal('2012-11-05') }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ReceiveMessage',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        AttributeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(QueueAttributeNameSchema, z.any())),
          )
          .exactOptional(),
        MessageAttributeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(MessageAttributeNameSchema, z.any())),
          )
          .exactOptional(),
        MaxNumberOfMessages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        VisibilityTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        WaitTimeSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ReceiveRequestAttemptId: z.string().exactOptional(),
        Action: z.literal('ReceiveMessage'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=RemovePermission',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Label: z.string(),
        Action: z.literal('RemovePermission'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SendMessage',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        MessageBody: z.string(),
        DelaySeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MessageAttribute: z
          .record(
            z.string(),
            z
              .object({
                StringValue: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                      }),
                  )
                  .exactOptional(),
                BinaryValue: z
                  .intersection(
                    BinarySchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                      }),
                  )
                  .exactOptional(),
                StringListValues: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z.any().meta({ description: 'Not implemented. Reserved for future use.' }),
                  )
                  .exactOptional(),
                BinaryListValues: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(BinarySchema, z.any())),
                    ),
                    z.any().meta({ description: 'Not implemented. Reserved for future use.' }),
                  )
                  .exactOptional(),
                DataType: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>The user-specified message attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null. All parts of the message attribute, including <code>Name</code>, <code>Type</code>, and <code>Value</code>, are part of the message size restriction (256 KiB or 262,144 bytes).</p>',
              }),
          )
          .exactOptional(),
        MessageSystemAttribute: z
          .record(
            z.string(),
            z
              .object({
                StringValue: z
                  .intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                      }),
                  )
                  .exactOptional(),
                BinaryValue: z
                  .intersection(
                    BinarySchema,
                    z
                      .any()
                      .meta({
                        description:
                          'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                      }),
                  )
                  .exactOptional(),
                StringListValues: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(StringSchema, z.any())),
                    ),
                    z.any().meta({ description: 'Not implemented. Reserved for future use.' }),
                  )
                  .exactOptional(),
                BinaryListValues: z
                  .intersection(
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.intersection(BinarySchema, z.any())),
                    ),
                    z.any().meta({ description: 'Not implemented. Reserved for future use.' }),
                  )
                  .exactOptional(),
                DataType: z.intersection(
                  StringSchema,
                  z
                    .any()
                    .meta({
                      description:
                        '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                    }),
                ),
              })
              .meta({
                description:
                  '<p>The user-specified message system attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null.</p>',
              }),
          )
          .exactOptional(),
        MessageDeduplicationId: z.string().exactOptional(),
        MessageGroupId: z.string().exactOptional(),
        Action: z.literal('SendMessage'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SendMessageBatch',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Entries: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  Id: z.intersection(
                    StringSchema,
                    z
                      .any()
                      .meta({
                        description:
                          '<p>An identifier for a message in this batch used to communicate the result.</p> <note> <p>The <code>Id</code>s of a batch request need to be unique within a request.</p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_).</p> </note>',
                      }),
                  ),
                  MessageBody: z.intersection(
                    StringSchema,
                    z.any().meta({ description: 'The body of the message.' }),
                  ),
                  DelaySeconds: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            "<p>The length of time, in seconds, for which a specific message is delayed. Valid values: 0 to 900. Maximum: 15 minutes. Messages with a positive <code>DelaySeconds</code> value become available for processing after the delay period is finished. If you don't specify a value, the default value for the queue is applied. </p> <note> <p>When you set <code>FifoQueue</code>, you can't set <code>DelaySeconds</code> per message. You can set this parameter only on a queue level.</p> </note>",
                        }),
                    )
                    .exactOptional(),
                  MessageAttributes: z
                    .intersection(
                      z.record(
                        z.string(),
                        z
                          .object({
                            StringValue: z
                              .intersection(
                                StringSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                                  }),
                              )
                              .exactOptional(),
                            BinaryValue: z
                              .intersection(
                                BinarySchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                                  }),
                              )
                              .exactOptional(),
                            StringListValues: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.intersection(StringSchema, z.any())),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description: 'Not implemented. Reserved for future use.',
                                  }),
                              )
                              .exactOptional(),
                            BinaryListValues: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.intersection(BinarySchema, z.any())),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description: 'Not implemented. Reserved for future use.',
                                  }),
                              )
                              .exactOptional(),
                            DataType: z.intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                                }),
                            ),
                          })
                          .meta({
                            description:
                              '<p>The user-specified message attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null. All parts of the message attribute, including <code>Name</code>, <code>Type</code>, and <code>Value</code>, are part of the message size restriction (256 KiB or 262,144 bytes).</p>',
                          }),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS message attributes</a> in the <i>Amazon SQS Developer Guide</i>.',
                        }),
                    )
                    .exactOptional(),
                  MessageSystemAttributes: z
                    .intersection(
                      z.record(
                        z.string(),
                        z
                          .object({
                            StringValue: z
                              .intersection(
                                StringSchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                                  }),
                              )
                              .exactOptional(),
                            BinaryValue: z
                              .intersection(
                                BinarySchema,
                                z
                                  .any()
                                  .meta({
                                    description:
                                      'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                                  }),
                              )
                              .exactOptional(),
                            StringListValues: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.intersection(StringSchema, z.any())),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description: 'Not implemented. Reserved for future use.',
                                  }),
                              )
                              .exactOptional(),
                            BinaryListValues: z
                              .intersection(
                                z.preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(z.intersection(BinarySchema, z.any())),
                                ),
                                z
                                  .any()
                                  .meta({
                                    description: 'Not implemented. Reserved for future use.',
                                  }),
                              )
                              .exactOptional(),
                            DataType: z.intersection(
                              StringSchema,
                              z
                                .any()
                                .meta({
                                  description:
                                    '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                                }),
                            ),
                          })
                          .meta({
                            description:
                              '<p>The user-specified message system attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null.</p>',
                          }),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            "<p>The message system attribute to send Each message system attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>.</p> <important> <ul> <li> <p>Currently, the only supported message system attribute is <code>AWSTraceHeader</code>. Its type must be <code>String</code> and its value must be a correctly formatted X-Ray trace header string.</p> </li> <li> <p>The size of a message system attribute doesn't count towards the total size of a message.</p> </li> </ul> </important>",
                        }),
                    )
                    .exactOptional(),
                  MessageDeduplicationId: z
                    .intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({
                          description:
                            "<p>This parameter applies only to FIFO (first-in-first-out) queues.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered. For more information, see <a href=\"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html\"> Exactly-once processing</a> in the <i>Amazon SQS Developer Guide</i>.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>,</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your queue, Amazon SQS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message). </p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the queue doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the queue has <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one.</p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SQS can't detect duplicate messages.</p> <p>Amazon SQS continues to keep track of the message deduplication ID even after the message is received and deleted.</p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters. <code>MessageDeduplicationId</code> can contain alphanumeric characters (<code>a-z</code>, <code>A-Z</code>, <code>0-9</code>) and punctuation (<code>!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~</code>).</p> <p>For best practices of using <code>MessageDeduplicationId</code>, see <a href=\"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html\">Using the MessageDeduplicationId Property</a> in the <i>Amazon SQS Developer Guide</i>.</p>",
                        }),
                    )
                    .exactOptional(),
                  MessageGroupId: z
                    .intersection(
                      StringSchema,
                      z
                        .any()
                        .meta({
                          description:
                            "<p>This parameter applies only to FIFO (first-in-first-out) queues.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single queue, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the queue, but the session data of each user is processed in a FIFO fashion.</p> <ul> <li> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails.</p> </li> <li> <p> <code>ReceiveMessage</code> might return messages with multiple <code>MessageGroupId</code> values. For each <code>MessageGroupId</code>, the messages are sorted by time sent. The caller can't specify a <code>MessageGroupId</code>.</p> </li> </ul> <p>The length of <code>MessageGroupId</code> is 128 characters. Valid values: alphanumeric characters and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>For best practices of using <code>MessageGroupId</code>, see <a href=\"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html\">Using the MessageGroupId Property</a> in the <i>Amazon SQS Developer Guide</i>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO queues. You can't use it for Standard queues.</p> </important>",
                        }),
                    )
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Contains the details of a single Amazon SQS message along with an <code>Id</code>.',
                }),
              z.any(),
            ),
          ),
        ),
        Action: z.literal('SendMessageBatch'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SetQueueAttributes',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Attribute: z.record(z.string(), StringSchema),
        Action: z.literal('SetQueueAttributes'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=TagQueue',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        Tags: z.record(z.string(), TagValueSchema),
        Action: z.literal('TagQueue'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=UntagQueue',
    sValidator(
      'param',
      z.object({
        AccountNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        QueueName: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagKeySchema, z.any())),
        ),
        Action: z.literal('UntagQueue'),
        Version: z.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
