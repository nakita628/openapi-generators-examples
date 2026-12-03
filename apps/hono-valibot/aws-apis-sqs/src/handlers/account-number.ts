import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Label: v.string(),
        AWSAccountIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Actions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Action: v.literal('AddPermission'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibility',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ReceiptHandle: v.string(),
        VisibilityTimeout: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Action: v.literal('ChangeMessageVisibility'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ChangeMessageVisibilityBatch',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Entries: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.object({
                  Id: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        '<p>An identifier for this particular receipt handle used to communicate the result.</p> <note> <p>The <code>Id</code>s of a batch request need to be unique within a request.</p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_).</p> </note>',
                      ),
                    ),
                  ]),
                  ReceiptHandle: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('A receipt handle.')),
                  ]),
                  VisibilityTimeout: v.optional(
                    v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          "The new value (in seconds) for the message's visibility timeout.",
                        ),
                      ),
                    ]),
                  ),
                }),
                v.description(
                  'Encloses a receipt handle and an entry ID for each message in <code> <a>ChangeMessageVisibilityBatch</a>.</code> ',
                ),
              ),
              v.any(),
            ]),
          ),
        ),
        Action: v.literal('ChangeMessageVisibilityBatch'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessage',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        ReceiptHandle: v.string(),
        Action: v.literal('DeleteMessage'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteMessageBatch',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Entries: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([DeleteMessageBatchRequestEntrySchema, v.any()])),
        ),
        Action: v.literal('DeleteMessageBatch'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=DeleteQueue',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ Action: v.literal('DeleteQueue'), Version: v.literal('2012-11-05') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=GetQueueAttributes',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        AttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([QueueAttributeNameSchema, v.any()])),
          ),
        ),
        Action: v.literal('GetQueueAttributes'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ListDeadLetterSourceQueues',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('ListDeadLetterSourceQueues'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ListQueueTags',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ Action: v.literal('ListQueueTags'), Version: v.literal('2012-11-05') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=PurgeQueue',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({ Action: v.literal('PurgeQueue'), Version: v.literal('2012-11-05') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=ReceiveMessage',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        AttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([QueueAttributeNameSchema, v.any()])),
          ),
        ),
        MessageAttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([MessageAttributeNameSchema, v.any()])),
          ),
        ),
        MaxNumberOfMessages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        VisibilityTimeout: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        WaitTimeSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ReceiveRequestAttemptId: v.optional(v.string()),
        Action: v.literal('ReceiveMessage'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=RemovePermission',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Label: v.string(),
        Action: v.literal('RemovePermission'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SendMessage',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        MessageBody: v.string(),
        DelaySeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MessageAttribute: v.optional(
          v.record(
            v.string(),
            v.pipe(
              v.object({
                StringValue: v.optional(
                  v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                      ),
                    ),
                  ]),
                ),
                BinaryValue: v.optional(
                  v.intersect([
                    BinarySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                      ),
                    ),
                  ]),
                ),
                StringListValues: v.optional(
                  v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.intersect([StringSchema, v.any()])),
                    ),
                    v.pipe(v.any(), v.description('Not implemented. Reserved for future use.')),
                  ]),
                ),
                BinaryListValues: v.optional(
                  v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.intersect([BinarySchema, v.any()])),
                    ),
                    v.pipe(v.any(), v.description('Not implemented. Reserved for future use.')),
                  ]),
                ),
                DataType: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                    ),
                  ),
                ]),
              }),
              v.description(
                '<p>The user-specified message attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null. All parts of the message attribute, including <code>Name</code>, <code>Type</code>, and <code>Value</code>, are part of the message size restriction (256 KiB or 262,144 bytes).</p>',
              ),
            ),
          ),
        ),
        MessageSystemAttribute: v.optional(
          v.record(
            v.string(),
            v.pipe(
              v.object({
                StringValue: v.optional(
                  v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                      ),
                    ),
                  ]),
                ),
                BinaryValue: v.optional(
                  v.intersect([
                    BinarySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                      ),
                    ),
                  ]),
                ),
                StringListValues: v.optional(
                  v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.intersect([StringSchema, v.any()])),
                    ),
                    v.pipe(v.any(), v.description('Not implemented. Reserved for future use.')),
                  ]),
                ),
                BinaryListValues: v.optional(
                  v.intersect([
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.intersect([BinarySchema, v.any()])),
                    ),
                    v.pipe(v.any(), v.description('Not implemented. Reserved for future use.')),
                  ]),
                ),
                DataType: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                    ),
                  ),
                ]),
              }),
              v.description(
                '<p>The user-specified message system attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null.</p>',
              ),
            ),
          ),
        ),
        MessageDeduplicationId: v.optional(v.string()),
        MessageGroupId: v.optional(v.string()),
        Action: v.literal('SendMessage'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SendMessageBatch',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Entries: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.object({
                  Id: v.intersect([
                    StringSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        '<p>An identifier for a message in this batch used to communicate the result.</p> <note> <p>The <code>Id</code>s of a batch request need to be unique within a request.</p> <p>This identifier can have up to 80 characters. The following characters are accepted: alphanumeric characters, hyphens(-), and underscores (_).</p> </note>',
                      ),
                    ),
                  ]),
                  MessageBody: v.intersect([
                    StringSchema,
                    v.pipe(v.any(), v.description('The body of the message.')),
                  ]),
                  DelaySeconds: v.optional(
                    v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>The length of time, in seconds, for which a specific message is delayed. Valid values: 0 to 900. Maximum: 15 minutes. Messages with a positive <code>DelaySeconds</code> value become available for processing after the delay period is finished. If you don't specify a value, the default value for the queue is applied. </p> <note> <p>When you set <code>FifoQueue</code>, you can't set <code>DelaySeconds</code> per message. You can set this parameter only on a queue level.</p> </note>",
                        ),
                      ),
                    ]),
                  ),
                  MessageAttributes: v.optional(
                    v.intersect([
                      v.record(
                        v.string(),
                        v.pipe(
                          v.object({
                            StringValue: v.optional(
                              v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                                  ),
                                ),
                              ]),
                            ),
                            BinaryValue: v.optional(
                              v.intersect([
                                BinarySchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                                  ),
                                ),
                              ]),
                            ),
                            StringListValues: v.optional(
                              v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.intersect([StringSchema, v.any()])),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description('Not implemented. Reserved for future use.'),
                                ),
                              ]),
                            ),
                            BinaryListValues: v.optional(
                              v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.intersect([BinarySchema, v.any()])),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description('Not implemented. Reserved for future use.'),
                                ),
                              ]),
                            ),
                            DataType: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                                ),
                              ),
                            ]),
                          }),
                          v.description(
                            '<p>The user-specified message attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null. All parts of the message attribute, including <code>Name</code>, <code>Type</code>, and <code>Value</code>, are part of the message size restriction (256 KiB or 262,144 bytes).</p>',
                          ),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'Each message attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS message attributes</a> in the <i>Amazon SQS Developer Guide</i>.',
                        ),
                      ),
                    ]),
                  ),
                  MessageSystemAttributes: v.optional(
                    v.intersect([
                      v.record(
                        v.string(),
                        v.pipe(
                          v.object({
                            StringValue: v.optional(
                              v.intersect([
                                StringSchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Strings are Unicode with UTF-8 binary encoding. For a list of code values, see <a href="http://en.wikipedia.org/wiki/ASCII#ASCII_printable_characters">ASCII Printable Characters</a>.',
                                  ),
                                ),
                              ]),
                            ),
                            BinaryValue: v.optional(
                              v.intersect([
                                BinarySchema,
                                v.pipe(
                                  v.any(),
                                  v.description(
                                    'Binary type attributes can store any binary data, such as compressed data, encrypted data, or images.',
                                  ),
                                ),
                              ]),
                            ),
                            StringListValues: v.optional(
                              v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.intersect([StringSchema, v.any()])),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description('Not implemented. Reserved for future use.'),
                                ),
                              ]),
                            ),
                            BinaryListValues: v.optional(
                              v.intersect([
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.intersect([BinarySchema, v.any()])),
                                ),
                                v.pipe(
                                  v.any(),
                                  v.description('Not implemented. Reserved for future use.'),
                                ),
                              ]),
                            ),
                            DataType: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>Amazon SQS supports the following logical data types: <code>String</code>, <code>Number</code>, and <code>Binary</code>. For the <code>Number</code> data type, you must use <code>StringValue</code>.</p> <p>You can also append custom labels. For more information, see <a href="https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-message-metadata.html#sqs-message-attributes">Amazon SQS Message Attributes</a> in the <i>Amazon SQS Developer Guide</i>.</p>',
                                ),
                              ),
                            ]),
                          }),
                          v.description(
                            '<p>The user-specified message system attribute value. For string data types, the <code>Value</code> attribute has the same restrictions on the content as the message body. For more information, see <code> <a>SendMessage</a>.</code> </p> <p> <code>Name</code>, <code>type</code>, <code>value</code> and the message body must not be empty or null.</p>',
                          ),
                        ),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>The message system attribute to send Each message system attribute consists of a <code>Name</code>, <code>Type</code>, and <code>Value</code>.</p> <important> <ul> <li> <p>Currently, the only supported message system attribute is <code>AWSTraceHeader</code>. Its type must be <code>String</code> and its value must be a correctly formatted X-Ray trace header string.</p> </li> <li> <p>The size of a message system attribute doesn't count towards the total size of a message.</p> </li> </ul> </important>",
                        ),
                      ),
                    ]),
                  ),
                  MessageDeduplicationId: v.optional(
                    v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>This parameter applies only to FIFO (first-in-first-out) queues.</p> <p>The token used for deduplication of messages within a 5-minute minimum deduplication interval. If a message with a particular <code>MessageDeduplicationId</code> is sent successfully, subsequent messages with the same <code>MessageDeduplicationId</code> are accepted successfully but aren't delivered. For more information, see <a href=\"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html\"> Exactly-once processing</a> in the <i>Amazon SQS Developer Guide</i>.</p> <ul> <li> <p>Every message must have a unique <code>MessageDeduplicationId</code>,</p> <ul> <li> <p>You may provide a <code>MessageDeduplicationId</code> explicitly.</p> </li> <li> <p>If you aren't able to provide a <code>MessageDeduplicationId</code> and you enable <code>ContentBasedDeduplication</code> for your queue, Amazon SQS uses a SHA-256 hash to generate the <code>MessageDeduplicationId</code> using the body of the message (but not the attributes of the message). </p> </li> <li> <p>If you don't provide a <code>MessageDeduplicationId</code> and the queue doesn't have <code>ContentBasedDeduplication</code> set, the action fails with an error.</p> </li> <li> <p>If the queue has <code>ContentBasedDeduplication</code> set, your <code>MessageDeduplicationId</code> overrides the generated one.</p> </li> </ul> </li> <li> <p>When <code>ContentBasedDeduplication</code> is in effect, messages with identical content sent within the deduplication interval are treated as duplicates and only one copy of the message is delivered.</p> </li> <li> <p>If you send one message with <code>ContentBasedDeduplication</code> enabled and then another message with a <code>MessageDeduplicationId</code> that is the same as the one generated for the first <code>MessageDeduplicationId</code>, the two messages are treated as duplicates and only one copy of the message is delivered. </p> </li> </ul> <note> <p>The <code>MessageDeduplicationId</code> is available to the consumer of the message (this can be useful for troubleshooting delivery issues).</p> <p>If a message is sent successfully but the acknowledgement is lost and the message is resent with the same <code>MessageDeduplicationId</code> after the deduplication interval, Amazon SQS can't detect duplicate messages.</p> <p>Amazon SQS continues to keep track of the message deduplication ID even after the message is received and deleted.</p> </note> <p>The length of <code>MessageDeduplicationId</code> is 128 characters. <code>MessageDeduplicationId</code> can contain alphanumeric characters (<code>a-z</code>, <code>A-Z</code>, <code>0-9</code>) and punctuation (<code>!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~</code>).</p> <p>For best practices of using <code>MessageDeduplicationId</code>, see <a href=\"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html\">Using the MessageDeduplicationId Property</a> in the <i>Amazon SQS Developer Guide</i>.</p>",
                        ),
                      ),
                    ]),
                  ),
                  MessageGroupId: v.optional(
                    v.intersect([
                      StringSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          "<p>This parameter applies only to FIFO (first-in-first-out) queues.</p> <p>The tag that specifies that a message belongs to a specific message group. Messages that belong to the same message group are processed in a FIFO manner (however, messages in different message groups might be processed out of order). To interleave multiple ordered streams within a single queue, use <code>MessageGroupId</code> values (for example, session data for multiple users). In this scenario, multiple consumers can process the queue, but the session data of each user is processed in a FIFO fashion.</p> <ul> <li> <p>You must associate a non-empty <code>MessageGroupId</code> with a message. If you don't provide a <code>MessageGroupId</code>, the action fails.</p> </li> <li> <p> <code>ReceiveMessage</code> might return messages with multiple <code>MessageGroupId</code> values. For each <code>MessageGroupId</code>, the messages are sorted by time sent. The caller can't specify a <code>MessageGroupId</code>.</p> </li> </ul> <p>The length of <code>MessageGroupId</code> is 128 characters. Valid values: alphanumeric characters and punctuation <code>(!\"#$%&amp;'()*+,-./:;&lt;=&gt;?@[\\]^_`{|}~)</code>.</p> <p>For best practices of using <code>MessageGroupId</code>, see <a href=\"https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagegroupid-property.html\">Using the MessageGroupId Property</a> in the <i>Amazon SQS Developer Guide</i>.</p> <important> <p> <code>MessageGroupId</code> is required for FIFO queues. You can't use it for Standard queues.</p> </important>",
                        ),
                      ),
                    ]),
                  ),
                }),
                v.description(
                  'Contains the details of a single Amazon SQS message along with an <code>Id</code>.',
                ),
              ),
              v.any(),
            ]),
          ),
        ),
        Action: v.literal('SendMessageBatch'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=SetQueueAttributes',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Attribute: v.record(v.string(), StringSchema),
        Action: v.literal('SetQueueAttributes'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=TagQueue',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        Tags: v.record(v.string(), TagValueSchema),
        Action: v.literal('TagQueue'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:AccountNumber/:QueueName/#Action=UntagQueue',
    sValidator(
      'param',
      v.object({
        AccountNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        QueueName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagKeySchema, v.any()])),
        ),
        Action: v.literal('UntagQueue'),
        Version: v.literal('2012-11-05'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
