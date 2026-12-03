import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttachmentIds: Schema.Array(ArtifactIdSchema)
            .check(Schema.isBetweenLength(1, 1))
            .annotate({ description: 'A list of unique identifiers for the attachments.' }),
          ClientToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/connection#X-Amz-Bearer',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.optionalKey(
            Schema.Array(ConnectionTypeSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
              }),
          ),
          ConnectParticipant: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttachmentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'A unique identifier for the attachment.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/transcript#X-Amz-Bearer',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContactId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The contactId from the current contact chain for which transcript is needed.',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description: 'The maximum number of results to return in the page. Default: 10. ',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
            }),
          ),
          ScanDirection: Schema.optionalKey(
            Schema.Literals(['FORWARD', 'BACKWARD']).annotate({
              description:
                'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
            }),
          ),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['DESCENDING', 'ASCENDING']).annotate({
              description: 'The sort order for the records. Default: DESCENDING.',
            }),
          ),
          StartPosition: Schema.optionalKey(
            Schema.Struct({
              Id: Schema.optionalKey(
                (() => {
                  const M0 = ChatItemIdSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The ID of the message or event where to start. ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              AbsoluteTime: Schema.optionalKey(
                (() => {
                  const M0 = InstantSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      "<p>The time in ISO format where to start.</p> <p>It's specified in ISO 8601 format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.</p>",
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              MostRecent: Schema.optionalKey(
                (() => {
                  const M0 = MostRecentSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The start position of the most recent message where you want to start. ',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
          }),
          Content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ).annotate({
              description:
                '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
            }),
          ),
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/message#X-Amz-Bearer',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
          }),
          Content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ).annotate({
            description:
              '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
          }),
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/participant/start-attachment-upload#X-Amz-Bearer',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-bearer': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContentType: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
          }),
          AttachmentSizeInBytes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'The size of the attachment in bytes.' }),
          AttachmentName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'A case-sensitive name of the attachment being uploaded.' }),
          ClientToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
