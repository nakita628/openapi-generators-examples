import { t, type UnwrapSchema } from 'elysia'
import {
  ArtifactIdSchema,
  ChatItemIdSchema,
  ConnectionTypeSchema,
  InstantSchema,
  MostRecentSchema,
} from '../../components/schemas'

export const ParticipantModel = {
  CompleteAttachmentUploadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  CompleteAttachmentUploadBody: t.Object({
    AttachmentIds: t.Array(ArtifactIdSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'A list of unique identifiers for the attachments.',
    }),
    ClientToken: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    }),
  }),
  CreateParticipantConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  CreateParticipantConnectionBody: t.Object({
    Type: t.Optional(
      t.Array(ConnectionTypeSchema, {
        minItems: 1,
        description:
          'Type of connection information required. This can be omitted if <code>ConnectParticipant</code> is <code>true</code>.',
      }),
    ),
    ConnectParticipant: t.Optional(
      t.Boolean({
        description:
          'Amazon Connect Participant is used to mark the participant as connected for customer participant in message streaming, as well as for agent or manager participant in non-streaming chats.',
      }),
    ),
  }),
  DisconnectParticipantHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  DisconnectParticipantBody: t.Object({
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  GetAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  GetAttachmentBody: t.Object({
    AttachmentId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'A unique identifier for the attachment.',
    }),
  }),
  GetTranscriptQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetTranscriptHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  GetTranscriptBody: t.Object({
    ContactId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        description: 'The contactId from the current contact chain for which transcript is needed.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The maximum number of results to return in the page. Default: 10. ',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1000,
        description:
          'The pagination token. Use the value returned previously in the next subsequent request to retrieve the next set of results.',
      }),
    ),
    ScanDirection: t.Optional(
      t.UnionEnum(['FORWARD', 'BACKWARD'], {
        description:
          'The direction from StartPosition from which to retrieve message. Default: BACKWARD when no StartPosition is provided, FORWARD with StartPosition. ',
        default: undefined,
      }),
    ),
    SortOrder: t.Optional(
      t.UnionEnum(['DESCENDING', 'ASCENDING'], {
        description: 'The sort order for the records. Default: DESCENDING.',
        default: undefined,
      }),
    ),
    StartPosition: t.Optional(
      t.Object(
        {
          Id: t.Optional(t.Intersect([ChatItemIdSchema, t.Unknown()])),
          AbsoluteTime: t.Optional(t.Intersect([InstantSchema, t.Unknown()])),
          MostRecent: t.Optional(t.Intersect([MostRecentSchema, t.Unknown()])),
        },
        {
          description:
            'A filtering option for where to start. For example, if you sent 100 messages, start with message 50. ',
        },
      ),
    ),
  }),
  SendEventHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  SendEventBody: t.Object({
    ContentType: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        '<p>The content type of the request. Supported types are:</p> <ul> <li> <p>application/vnd.amazonaws.connect.event.typing</p> </li> <li> <p>application/vnd.amazonaws.connect.event.connection.acknowledged</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.delivered</p> </li> <li> <p>application/vnd.amazonaws.connect.event.message.read</p> </li> </ul>',
    }),
    Content: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 16384,
        description:
          '<p>The content of the event to be sent (for example, message text). For content related to message receipts, this is supported in the form of a JSON string.</p> <p>Sample Content: "{\\"messageId\\":\\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\\"}"</p>',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  SendMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  SendMessageBody: t.Object({
    ContentType: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
    }),
    Content: t.String({
      minLength: 1,
      maxLength: 16384,
      description:
        '<p>The content of the message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
    }),
    ClientToken: t.Optional(
      t.String({
        maxLength: 500,
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
      }),
    ),
  }),
  StartAttachmentUploadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-bearer': t.String({ minLength: 1, maxLength: 1000 }),
  }),
  StartAttachmentUploadBody: t.Object({
    ContentType: t.String({
      minLength: 1,
      maxLength: 255,
      description:
        'Describes the MIME file type of the attachment. For a list of supported file types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/feature-limits.html">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>.',
    }),
    AttachmentSizeInBytes: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The size of the attachment in bytes.',
    }),
    AttachmentName: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'A case-sensitive name of the attachment being uploaded.',
    }),
    ClientToken: t.String({
      minLength: 1,
      maxLength: 500,
      description:
        'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
    }),
  }),
} as const

export type ParticipantModel = {
  [k in keyof typeof ParticipantModel]: UnwrapSchema<(typeof ParticipantModel)[k]>
}
