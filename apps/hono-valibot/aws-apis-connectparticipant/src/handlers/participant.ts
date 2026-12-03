import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ArtifactIdSchema,
  ConnectionTypeSchema,
  ChatItemIdSchema,
  InstantSchema,
  MostRecentSchema,
} from '../components'

export const participantHandler = new Hono()
  .post(
    '/participant/complete-attachment-upload#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AttachmentIds: v.pipe(
          v.pipe(v.array(ArtifactIdSchema), v.length(1)),
          v.description('A list of unique identifiers for the attachments.'),
        ),
        ClientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/connection#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Type: v.pipe(
            v.pipe(v.array(ConnectionTypeSchema), v.minLength(1)),
            v.description(
              'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
            ),
          ),
          ConnectParticipant: v.pipe(
            v.boolean(),
            v.description(
              'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/disconnect#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ClientToken: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/attachment#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        AttachmentId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A unique identifier for the attachment.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/transcript#X-Amz-Bearer',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          ContactId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'The contactId from the current contact chain for which transcript is needed.',
            ),
          ),
          MaxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description('The maximum number of results to return in the page. Default: 10. '),
          ),
          NextToken: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(
              'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
            ),
          ),
          ScanDirection: v.pipe(
            v.picklist(['FORWARD', 'BACKWARD']),
            v.description(
              'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
            ),
          ),
          SortOrder: v.pipe(
            v.picklist(['DESCENDING', 'ASCENDING']),
            v.description('The sort order for the records. Default: DESCENDING.'),
          ),
          StartPosition: v.pipe(
            v.partial(
              v.object({
                Id: v.intersect([
                  ChatItemIdSchema,
                  v.pipe(v.any(), v.description('The ID of the message or event where to start. ')),
                ]),
                AbsoluteTime: v.intersect([
                  InstantSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
                    ),
                  ),
                ]),
                MostRecent: v.intersect([
                  MostRecentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The start position of the most recent message where you want to start. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/event#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ContentType: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
          ),
        ),
        Content: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
            v.description(
              '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
            ),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/message#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ContentType: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(
            'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
          ),
        ),
        Content: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
          v.description(
            '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/start-attachment-upload#X-Amz-Bearer',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-bearer': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      }),
    ),
    sValidator(
      'json',
      v.object({
        ContentType: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
          ),
        ),
        AttachmentSizeInBytes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The size of the attachment in bytes.'),
        ),
        AttachmentName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('A case-sensitive name of the attachment being uploaded.'),
        ),
        ClientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
