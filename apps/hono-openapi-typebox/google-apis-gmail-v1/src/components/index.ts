import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AutoForwardingSchema = Type.Object(
  {
    disposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('dispositionUnspecified'),
          Type.Literal('leaveInInbox'),
          Type.Literal('archive'),
          Type.Literal('trash'),
          Type.Literal('markRead'),
        ],
        { description: 'The state that a message should be left in after it has been forwarded.' },
      ),
    ),
    emailAddress: Type.Optional(
      Type.String({
        description:
          'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether all incoming mail is automatically forwarded to another address.',
      }),
    ),
  },
  { ref: 'AutoForwarding', description: 'Auto-forwarding settings for an account.' },
)

export type AutoForwarding = Static<typeof AutoForwardingSchema>

export const BatchDeleteMessagesRequestSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(Type.String(), { description: 'The IDs of the messages to delete.' }),
    ),
  },
  { ref: 'BatchDeleteMessagesRequest' },
)

export type BatchDeleteMessagesRequest = Static<typeof BatchDeleteMessagesRequestSchema>

export const BatchModifyMessagesRequestSchema = Type.Object(
  {
    addLabelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of label IDs to add to messages.' }),
    ),
    ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
      }),
    ),
    removeLabelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of label IDs to remove from messages.' }),
    ),
  },
  { ref: 'BatchModifyMessagesRequest' },
)

export type BatchModifyMessagesRequest = Static<typeof BatchModifyMessagesRequestSchema>

export const SignAndEncryptKeyPairsSchema = Type.Object(
  {
    encryptionKeyPairId: Type.Optional(
      Type.String({ description: 'The ID of the CseKeyPair that encrypts signed outgoing mail.' }),
    ),
    signingKeyPairId: Type.Optional(
      Type.String({ description: 'The ID of the CseKeyPair that signs outgoing mail.' }),
    ),
  },
  {
    ref: 'SignAndEncryptKeyPairs',
    description:
      'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
  },
)

export type SignAndEncryptKeyPairs = Static<typeof SignAndEncryptKeyPairsSchema>

export const CseIdentitySchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({
        description:
          'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
      }),
    ),
    primaryKeyPairId: Type.Optional(
      Type.String({
        description: 'If a key pair is associated, the ID of the key pair, CseKeyPair.',
      }),
    ),
    signAndEncryptKeyPairs: Type.Optional(SignAndEncryptKeyPairsSchema),
  },
  {
    ref: 'CseIdentity',
    description:
      'The client-side encryption (CSE) configuration for the email address of an authenticated user. Gmail uses CSE configurations to save drafts of client-side encrypted email messages, and to sign and send encrypted email messages.',
  },
)

export type CseIdentity = Static<typeof CseIdentitySchema>

export const HardwareKeyMetadataSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description about the hardware key.' })),
  },
  { ref: 'HardwareKeyMetadata', description: 'Metadata for hardware keys.' },
)

export type HardwareKeyMetadata = Static<typeof HardwareKeyMetadataSchema>

export const KaclsKeyMetadataSchema = Type.Object(
  {
    kaclsData: Type.Optional(
      Type.String({
        description:
          'Opaque data generated and used by the key access control list service. Maximum size: 8 KiB.',
      }),
    ),
    kaclsUri: Type.Optional(
      Type.String({
        description: 'The URI of the key access control list service that manages the private key.',
      }),
    ),
  },
  {
    ref: 'KaclsKeyMetadata',
    description:
      'Metadata for private keys managed by an external key access control list service. For details about managing key access, see [Google Workspace CSE API Reference](https://developers.google.com/workspace/cse/reference).',
  },
)

export type KaclsKeyMetadata = Static<typeof KaclsKeyMetadataSchema>

export const CsePrivateKeyMetadataSchema = Type.Object(
  {
    hardwareKeyMetadata: Type.Optional(HardwareKeyMetadataSchema),
    kaclsKeyMetadata: Type.Optional(KaclsKeyMetadataSchema),
    privateKeyMetadataId: Type.Optional(
      Type.String({
        description: 'Output only. The immutable ID for the private key metadata instance.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'CsePrivateKeyMetadata', description: 'Metadata for a private key instance.' },
)

export type CsePrivateKeyMetadata = Static<typeof CsePrivateKeyMetadataSchema>

export const CseKeyPairSchema = Type.Object(
  {
    disableTime: Type.Optional(
      Type.String({
        description:
          "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
        readOnly: true,
      }),
    ),
    enablementState: Type.Optional(
      Type.Union(
        [Type.Literal('stateUnspecified'), Type.Literal('enabled'), Type.Literal('disabled')],
        { description: 'Output only. The current state of the key pair.', readOnly: true },
      ),
    ),
    keyPairId: Type.Optional(
      Type.String({
        description:
          'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
        readOnly: true,
      }),
    ),
    pem: Type.Optional(
      Type.String({
        description:
          'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
        readOnly: true,
      }),
    ),
    pkcs7: Type.Optional(
      Type.String({
        description:
          'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
      }),
    ),
    privateKeyMetadata: Type.Optional(
      Type.Array(CsePrivateKeyMetadataSchema, {
        description: "Metadata for instances of this key pair's private key.",
      }),
    ),
    subjectEmailAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. The email address identities that are specified on the leaf certificate.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CseKeyPair',
    description:
      'A client-side encryption S/MIME key pair, which is comprised of a public key, its certificate chain, and metadata for its paired private key. Gmail uses the key pair to complete the following tasks: - Sign outgoing client-side encrypted messages. - Save and reopen drafts of client-side encrypted messages. - Save and reopen sent messages. - Decrypt incoming or archived S/MIME messages.',
  },
)

export type CseKeyPair = Static<typeof CseKeyPairSchema>

export const DelegateSchema = Type.Object(
  {
    delegateEmail: Type.Optional(
      Type.String({ description: 'The email address of the delegate.' }),
    ),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('verificationStatusUnspecified'),
          Type.Literal('accepted'),
          Type.Literal('pending'),
          Type.Literal('rejected'),
          Type.Literal('expired'),
        ],
        {
          description:
            'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
        },
      ),
    ),
  },
  {
    ref: 'Delegate',
    description:
      'Settings for a delegate. Delegates can read, send, and delete messages, as well as view and add contacts, for the delegator\'s account. See "Set up mail delegation" for more information about delegates.',
  },
)

export type Delegate = Static<typeof DelegateSchema>

export const DisableCseKeyPairRequestSchema = Type.Object(
  {},
  {
    ref: 'DisableCseKeyPairRequest',
    description: 'Requests to turn off a client-side encryption key pair.',
  },
)

export type DisableCseKeyPairRequest = Static<typeof DisableCseKeyPairRequestSchema>

export const MessagePartBodySchema = Type.Object(
  {
    attachmentId: Type.Optional(
      Type.String({
        description:
          'When present, contains the ID of an external attachment that can be retrieved in a separate `messages.attachments.get` request. When not present, the entire content of the message part body is contained in the data field.',
      }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'The body data of a MIME message part as a base64url encoded string. May be empty for MIME container types that have no message body or when the body data is sent as a separate attachment. An attachment ID is present if the body data is contained in a separate attachment.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description: 'Number of bytes for the message part data (encoding notwithstanding).',
      }),
    ),
  },
  { ref: 'MessagePartBody', description: 'The body of a single MIME message part.' },
)

export type MessagePartBody = Static<typeof MessagePartBodySchema>

export const MessagePartHeaderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the header before the `:` separator. For example, `To`.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The value of the header after the `:` separator. For example, `someuser@example.com`.',
      }),
    ),
  },
  { ref: 'MessagePartHeader' },
)

export type MessagePartHeader = Static<typeof MessagePartHeaderSchema>

export const MessagePartSchema = Type.Cyclic(
  {
    MessagePartSchema: Type.Object(
      {
        body: Type.Optional(MessagePartBodySchema),
        filename: Type.Optional(
          Type.String({
            description:
              'The filename of the attachment. Only present if this message part represents an attachment.',
          }),
        ),
        headers: Type.Optional(
          Type.Array(MessagePartHeaderSchema, {
            description:
              'List of headers on this message part. For the top-level message part, representing the entire message payload, it will contain the standard RFC 2822 email headers such as `To`, `From`, and `Subject`.',
          }),
        ),
        mimeType: Type.Optional(Type.String({ description: 'The MIME type of the message part.' })),
        partId: Type.Optional(
          Type.String({ description: 'The immutable ID of the message part.' }),
        ),
        parts: Type.Optional(
          Type.Array(Type.Ref('MessagePartSchema'), {
            description:
              'The child MIME message parts of this part. This only applies to container MIME message parts, for example `multipart/*`. For non- container MIME message part types, such as `text/plain`, this field is empty. For more information, see RFC 1521.',
          }),
        ),
      },
      { description: 'A single MIME message part.' },
    ),
  },
  'MessagePartSchema',
  { ref: 'MessagePart' },
)

export type MessagePart = Static<typeof MessagePartSchema>

export const MessageSchema = Type.Object(
  {
    historyId: Type.Optional(
      Type.String({ description: 'The ID of the last history record that modified this message.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The immutable ID of the message.' })),
    internalDate: Type.Optional(
      Type.String({
        description:
          'The internal message creation timestamp (epoch ms), which determines ordering in the inbox. For normal SMTP-received email, this represents the time the message was originally accepted by Google, which is more reliable than the `Date` header. However, for API-migrated mail, it can be configured by client to be based on the `Date` header.',
      }),
    ),
    labelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of IDs of labels applied to this message.' }),
    ),
    payload: Type.Optional(MessagePartSchema),
    raw: Type.Optional(
      Type.String({
        description:
          'The entire email message in an RFC 2822 formatted and base64url encoded string. Returned in `messages.get` and `drafts.get` responses when the `format=RAW` parameter is supplied.',
      }),
    ),
    sizeEstimate: Type.Optional(
      Type.Integer({ description: 'Estimated size in bytes of the message.' }),
    ),
    snippet: Type.Optional(Type.String({ description: 'A short part of the message text.' })),
    threadId: Type.Optional(
      Type.String({
        description:
          'The ID of the thread the message belongs to. To add a message or draft to a thread, the following criteria must be met: 1. The requested `threadId` must be specified on the `Message` or `Draft.Message` you supply with your request. 2. The `References` and `In-Reply-To` headers must be set in compliance with the [RFC 2822](https://tools.ietf.org/html/rfc2822) standard. 3. The `Subject` headers must match. ',
      }),
    ),
  },
  { ref: 'Message', description: 'An email message.' },
)

export type Message = Static<typeof MessageSchema>

export const DraftSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The immutable ID of the draft.' })),
    message: Type.Optional(MessageSchema),
  },
  { ref: 'Draft', description: "A draft email in the user's mailbox." },
)

export type Draft = Static<typeof DraftSchema>

export const EnableCseKeyPairRequestSchema = Type.Object(
  {},
  {
    ref: 'EnableCseKeyPairRequest',
    description: 'Requests to turn on a client-side encryption key pair.',
  },
)

export type EnableCseKeyPairRequest = Static<typeof EnableCseKeyPairRequestSchema>

export const FilterActionSchema = Type.Object(
  {
    addLabelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of labels to add to the message.' }),
    ),
    forward: Type.Optional(
      Type.String({ description: 'Email address that the message should be forwarded to.' }),
    ),
    removeLabelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'List of labels to remove from the message.' }),
    ),
  },
  { ref: 'FilterAction', description: 'A set of actions to perform on a message.' },
)

export type FilterAction = Static<typeof FilterActionSchema>

export const FilterCriteriaSchema = Type.Object(
  {
    excludeChats: Type.Optional(
      Type.Boolean({ description: 'Whether the response should exclude chats.' }),
    ),
    from: Type.Optional(
      Type.String({ description: "The sender's display name or email address." }),
    ),
    hasAttachment: Type.Optional(
      Type.Boolean({ description: 'Whether the message has any attachment.' }),
    ),
    negatedQuery: Type.Optional(
      Type.String({
        description:
          'Only return messages not matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'Only return messages matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'The size of the entire RFC822 message in bytes, including all headers and attachments.',
      }),
    ),
    sizeComparison: Type.Optional(
      Type.Union([Type.Literal('unspecified'), Type.Literal('smaller'), Type.Literal('larger')], {
        description: 'How the message size in bytes should be in relation to the size field.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          "Case-insensitive phrase found in the message's subject. Trailing and leading whitespace are be trimmed and adjacent spaces are collapsed.",
      }),
    ),
    to: Type.Optional(
      Type.String({
        description:
          'The recipient\'s display name or email address. Includes recipients in the "to", "cc", and "bcc" header fields. You can use simply the local part of the email address. For example, "example" and "example@" both match "example@gmail.com". This field is case-insensitive.',
      }),
    ),
  },
  { ref: 'FilterCriteria', description: 'Message matching criteria.' },
)

export type FilterCriteria = Static<typeof FilterCriteriaSchema>

export const FilterSchema = Type.Object(
  {
    action: Type.Optional(FilterActionSchema),
    criteria: Type.Optional(FilterCriteriaSchema),
    id: Type.Optional(Type.String({ description: 'The server assigned ID of the filter.' })),
  },
  {
    ref: 'Filter',
    description:
      'Resource definition for Gmail filters. Filters apply to specific messages instead of an entire email thread.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const ForwardingAddressSchema = Type.Object(
  {
    forwardingEmail: Type.Optional(
      Type.String({ description: 'An email address to which messages can be forwarded.' }),
    ),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('verificationStatusUnspecified'),
          Type.Literal('accepted'),
          Type.Literal('pending'),
        ],
        {
          description:
            'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
        },
      ),
    ),
  },
  { ref: 'ForwardingAddress', description: 'Settings for a forwarding address.' },
)

export type ForwardingAddress = Static<typeof ForwardingAddressSchema>

export const HistoryLabelAddedSchema = Type.Object(
  {
    labelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Label IDs added to the message.' }),
    ),
    message: Type.Optional(MessageSchema),
  },
  { ref: 'HistoryLabelAdded' },
)

export type HistoryLabelAdded = Static<typeof HistoryLabelAddedSchema>

export const HistoryLabelRemovedSchema = Type.Object(
  {
    labelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Label IDs removed from the message.' }),
    ),
    message: Type.Optional(MessageSchema),
  },
  { ref: 'HistoryLabelRemoved' },
)

export type HistoryLabelRemoved = Static<typeof HistoryLabelRemovedSchema>

export const HistoryMessageAddedSchema = Type.Object(
  { message: Type.Optional(MessageSchema) },
  { ref: 'HistoryMessageAdded' },
)

export type HistoryMessageAdded = Static<typeof HistoryMessageAddedSchema>

export const HistoryMessageDeletedSchema = Type.Object(
  { message: Type.Optional(MessageSchema) },
  { ref: 'HistoryMessageDeleted' },
)

export type HistoryMessageDeleted = Static<typeof HistoryMessageDeletedSchema>

export const HistorySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The mailbox sequence ID.' })),
    labelsAdded: Type.Optional(
      Type.Array(HistoryLabelAddedSchema, {
        description: 'Labels added to messages in this history record.',
      }),
    ),
    labelsRemoved: Type.Optional(
      Type.Array(HistoryLabelRemovedSchema, {
        description: 'Labels removed from messages in this history record.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'List of messages changed in this history record. The fields for specific change types, such as `messagesAdded` may duplicate messages in this field. We recommend using the specific change-type fields instead of this.',
      }),
    ),
    messagesAdded: Type.Optional(
      Type.Array(HistoryMessageAddedSchema, {
        description: 'Messages added to the mailbox in this history record.',
      }),
    ),
    messagesDeleted: Type.Optional(
      Type.Array(HistoryMessageDeletedSchema, {
        description: 'Messages deleted (not Trashed) from the mailbox in this history record.',
      }),
    ),
  },
  {
    ref: 'History',
    description:
      "A record of a change to the user's mailbox. Each history change may affect multiple messages in multiple ways.",
  },
)

export type History = Static<typeof HistorySchema>

export const ImapSettingsSchema = Type.Object(
  {
    autoExpunge: Type.Optional(
      Type.Boolean({
        description:
          'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether IMAP is enabled for the account.' }),
    ),
    expungeBehavior: Type.Optional(
      Type.Union(
        [
          Type.Literal('expungeBehaviorUnspecified'),
          Type.Literal('archive'),
          Type.Literal('trash'),
          Type.Literal('deleteForever'),
        ],
        {
          description:
            'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
        },
      ),
    ),
    maxFolderSize: Type.Optional(
      Type.Integer({
        description:
          'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
      }),
    ),
  },
  { ref: 'ImapSettings', description: 'IMAP settings for an account.' },
)

export type ImapSettings = Static<typeof ImapSettingsSchema>

export const LabelColorSchema = Type.Object(
  {
    backgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color represented as hex string #RRGGBB (ex #000000). This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
      }),
    ),
    textColor: Type.Optional(
      Type.String({
        description:
          'The text color of the label, represented as hex string. This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
      }),
    ),
  },
  { ref: 'LabelColor' },
)

export type LabelColor = Static<typeof LabelColorSchema>

export const LabelSchema = Type.Object(
  {
    color: Type.Optional(LabelColorSchema),
    id: Type.Optional(Type.String({ description: 'The immutable ID of the label.' })),
    labelListVisibility: Type.Optional(
      Type.Union(
        [Type.Literal('labelShow'), Type.Literal('labelShowIfUnread'), Type.Literal('labelHide')],
        {
          description: 'The visibility of the label in the label list in the Gmail web interface.',
        },
      ),
    ),
    messageListVisibility: Type.Optional(
      Type.Union([Type.Literal('show'), Type.Literal('hide')], {
        description:
          'The visibility of messages with this label in the message list in the Gmail web interface.',
      }),
    ),
    messagesTotal: Type.Optional(
      Type.Integer({ description: 'The total number of messages with the label.' }),
    ),
    messagesUnread: Type.Optional(
      Type.Integer({ description: 'The number of unread messages with the label.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The display name of the label.' })),
    threadsTotal: Type.Optional(
      Type.Integer({ description: 'The total number of threads with the label.' }),
    ),
    threadsUnread: Type.Optional(
      Type.Integer({ description: 'The number of unread threads with the label.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('system'), Type.Literal('user')], {
        description:
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
      }),
    ),
  },
  {
    ref: 'Label',
    description:
      "Labels are used to categorize messages and threads within the user's mailbox. The maximum number of labels supported for a user's mailbox is 10,000.",
  },
)

export type Label = Static<typeof LabelSchema>

export const LanguageSettingsSchema = Type.Object(
  {
    displayLanguage: Type.Optional(
      Type.String({
        description:
          'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
      }),
    ),
  },
  {
    ref: 'LanguageSettings',
    description:
      'Language settings for an account. These settings correspond to the "Language settings" feature in the web interface.',
  },
)

export type LanguageSettings = Static<typeof LanguageSettingsSchema>

export const ListCseIdentitiesResponseSchema = Type.Object(
  {
    cseIdentities: Type.Optional(
      Type.Array(CseIdentitySchema, {
        description: 'One page of the list of CSE identities configured for the user.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token to be passed to a subsequent ListCseIdentities call in order to retrieve the next page of identities. If this value is not returned or is the empty string, then no further pages remain.',
      }),
    ),
  },
  { ref: 'ListCseIdentitiesResponse' },
)

export type ListCseIdentitiesResponse = Static<typeof ListCseIdentitiesResponseSchema>

export const ListCseKeyPairsResponseSchema = Type.Object(
  {
    cseKeyPairs: Type.Optional(
      Type.Array(CseKeyPairSchema, {
        description: 'One page of the list of CSE key pairs installed for the user.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token to be passed to a subsequent ListCseKeyPairs call in order to retrieve the next page of key pairs. If this value is not returned, then no further pages remain.',
      }),
    ),
  },
  { ref: 'ListCseKeyPairsResponse' },
)

export type ListCseKeyPairsResponse = Static<typeof ListCseKeyPairsResponseSchema>

export const ListDelegatesResponseSchema = Type.Object(
  {
    delegates: Type.Optional(
      Type.Array(DelegateSchema, {
        description:
          "List of the user's delegates (with any verification status). If an account doesn't have delegates, this field doesn't appear.",
      }),
    ),
  },
  { ref: 'ListDelegatesResponse', description: 'Response for the ListDelegates method.' },
)

export type ListDelegatesResponse = Static<typeof ListDelegatesResponseSchema>

export const ListDraftsResponseSchema = Type.Object(
  {
    drafts: Type.Optional(
      Type.Array(DraftSchema, {
        description:
          'List of drafts. Note that the `Message` property in each `Draft` resource only contains an `id` and a `threadId`. The messages.get method can fetch additional message details.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to retrieve the next page of results in the list.' }),
    ),
    resultSizeEstimate: Type.Optional(
      Type.Integer({ description: 'Estimated total number of results.' }),
    ),
  },
  { ref: 'ListDraftsResponse' },
)

export type ListDraftsResponse = Static<typeof ListDraftsResponseSchema>

export const ListFiltersResponseSchema = Type.Object(
  { filter: Type.Optional(Type.Array(FilterSchema, { description: "List of a user's filters." })) },
  { ref: 'ListFiltersResponse', description: 'Response for the ListFilters method.' },
)

export type ListFiltersResponse = Static<typeof ListFiltersResponseSchema>

export const ListForwardingAddressesResponseSchema = Type.Object(
  {
    forwardingAddresses: Type.Optional(
      Type.Array(ForwardingAddressSchema, {
        description: 'List of addresses that may be used for forwarding.',
      }),
    ),
  },
  {
    ref: 'ListForwardingAddressesResponse',
    description: 'Response for the ListForwardingAddresses method.',
  },
)

export type ListForwardingAddressesResponse = Static<typeof ListForwardingAddressesResponseSchema>

export const ListHistoryResponseSchema = Type.Object(
  {
    history: Type.Optional(
      Type.Array(HistorySchema, {
        description:
          'List of history records. Any `messages` contained in the response will typically only have `id` and `threadId` fields populated.',
      }),
    ),
    historyId: Type.Optional(
      Type.String({ description: "The ID of the mailbox's current history record." }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
  },
  { ref: 'ListHistoryResponse' },
)

export type ListHistoryResponse = Static<typeof ListHistoryResponseSchema>

export const ListLabelsResponseSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description:
          'List of labels. Note that each label resource only contains an `id`, `name`, `messageListVisibility`, `labelListVisibility`, and `type`. The labels.get method can fetch additional label details.',
      }),
    ),
  },
  { ref: 'ListLabelsResponse' },
)

export type ListLabelsResponse = Static<typeof ListLabelsResponseSchema>

export const ListMessagesResponseSchema = Type.Object(
  {
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'List of messages. Note that each message resource contains only an `id` and a `threadId`. Additional message details can be fetched using the messages.get method.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to retrieve the next page of results in the list.' }),
    ),
    resultSizeEstimate: Type.Optional(
      Type.Integer({ description: 'Estimated total number of results.' }),
    ),
  },
  { ref: 'ListMessagesResponse' },
)

export type ListMessagesResponse = Static<typeof ListMessagesResponseSchema>

export const SmtpMsaSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({ description: 'The hostname of the SMTP service. Required.' }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'The password that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
      }),
    ),
    port: Type.Optional(Type.Integer({ description: 'The port of the SMTP service. Required.' })),
    securityMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('securityModeUnspecified'),
          Type.Literal('none'),
          Type.Literal('ssl'),
          Type.Literal('starttls'),
        ],
        {
          description:
            'The protocol that will be used to secure communication with the SMTP service. Required.',
        },
      ),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'The username that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
      }),
    ),
  },
  { ref: 'SmtpMsa', description: 'Configuration for communication with an SMTP service.' },
)

export type SmtpMsa = Static<typeof SmtpMsaSchema>

export const SendAsSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
      }),
    ),
    isDefault: Type.Optional(
      Type.Boolean({
        description:
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
      }),
    ),
    isPrimary: Type.Optional(
      Type.Boolean({
        description:
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
      }),
    ),
    replyToAddress: Type.Optional(
      Type.String({
        description:
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
      }),
    ),
    sendAsEmail: Type.Optional(
      Type.String({
        description:
          'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
      }),
    ),
    signature: Type.Optional(
      Type.String({
        description:
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
      }),
    ),
    smtpMsa: Type.Optional(SmtpMsaSchema),
    treatAsAlias: Type.Optional(
      Type.Boolean({
        description:
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
      }),
    ),
    verificationStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('verificationStatusUnspecified'),
          Type.Literal('accepted'),
          Type.Literal('pending'),
        ],
        {
          description:
            'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
        },
      ),
    ),
  },
  {
    ref: 'SendAs',
    description:
      'Settings associated with a send-as alias, which can be either the primary login address associated with the account or a custom "from" address. Send-as aliases correspond to the "Send Mail As" feature in the web interface.',
  },
)

export type SendAs = Static<typeof SendAsSchema>

export const ListSendAsResponseSchema = Type.Object(
  { sendAs: Type.Optional(Type.Array(SendAsSchema, { description: 'List of send-as aliases.' })) },
  { ref: 'ListSendAsResponse', description: 'Response for the ListSendAs method.' },
)

export type ListSendAsResponse = Static<typeof ListSendAsResponseSchema>

export const SmimeInfoSchema = Type.Object(
  {
    encryptedKeyPassword: Type.Optional(
      Type.String({ description: 'Encrypted key password, when key is encrypted.' }),
    ),
    expiration: Type.Optional(
      Type.String({ description: 'When the certificate expires (in milliseconds since epoch).' }),
    ),
    id: Type.Optional(Type.String({ description: 'The immutable ID for the SmimeInfo.' })),
    isDefault: Type.Optional(
      Type.Boolean({
        description: "Whether this SmimeInfo is the default one for this user's send-as address.",
      }),
    ),
    issuerCn: Type.Optional(
      Type.String({ description: "The S/MIME certificate issuer's common name." }),
    ),
    pem: Type.Optional(
      Type.String({
        description:
          'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
      }),
    ),
    pkcs12: Type.Optional(
      Type.String({
        description:
          'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
      }),
    ),
  },
  { ref: 'SmimeInfo', description: 'An S/MIME email config.' },
)

export type SmimeInfo = Static<typeof SmimeInfoSchema>

export const ListSmimeInfoResponseSchema = Type.Object(
  { smimeInfo: Type.Optional(Type.Array(SmimeInfoSchema, { description: 'List of SmimeInfo.' })) },
  { ref: 'ListSmimeInfoResponse' },
)

export type ListSmimeInfoResponse = Static<typeof ListSmimeInfoResponseSchema>

export const ThreadSchema = Type.Object(
  {
    historyId: Type.Optional(
      Type.String({ description: 'The ID of the last history record that modified this thread.' }),
    ),
    id: Type.Optional(Type.String({ description: 'The unique ID of the thread.' })),
    messages: Type.Optional(
      Type.Array(MessageSchema, { description: 'The list of messages in the thread.' }),
    ),
    snippet: Type.Optional(Type.String({ description: 'A short part of the message text.' })),
  },
  { ref: 'Thread', description: 'A collection of messages representing a conversation.' },
)

export type Thread = Static<typeof ThreadSchema>

export const ListThreadsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to retrieve the next page of results in the list.' }),
    ),
    resultSizeEstimate: Type.Optional(
      Type.Integer({ description: 'Estimated total number of results.' }),
    ),
    threads: Type.Optional(
      Type.Array(ThreadSchema, {
        description:
          'List of threads. Note that each thread resource does not contain a list of `messages`. The list of `messages` for a given thread can be fetched using the threads.get method.',
      }),
    ),
  },
  { ref: 'ListThreadsResponse' },
)

export type ListThreadsResponse = Static<typeof ListThreadsResponseSchema>

export const ModifyMessageRequestSchema = Type.Object(
  {
    addLabelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
      }),
    ),
    removeLabelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
      }),
    ),
  },
  { ref: 'ModifyMessageRequest' },
)

export type ModifyMessageRequest = Static<typeof ModifyMessageRequestSchema>

export const ModifyThreadRequestSchema = Type.Object(
  {
    addLabelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
      }),
    ),
    removeLabelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
      }),
    ),
  },
  { ref: 'ModifyThreadRequest' },
)

export type ModifyThreadRequest = Static<typeof ModifyThreadRequestSchema>

export const ObliterateCseKeyPairRequestSchema = Type.Object(
  {},
  { ref: 'ObliterateCseKeyPairRequest', description: 'Request to obliterate a CSE key pair.' },
)

export type ObliterateCseKeyPairRequest = Static<typeof ObliterateCseKeyPairRequestSchema>

export const PopSettingsSchema = Type.Object(
  {
    accessWindow: Type.Optional(
      Type.Union(
        [
          Type.Literal('accessWindowUnspecified'),
          Type.Literal('disabled'),
          Type.Literal('fromNowOn'),
          Type.Literal('allMail'),
        ],
        { description: 'The range of messages which are accessible via POP.' },
      ),
    ),
    disposition: Type.Optional(
      Type.Union(
        [
          Type.Literal('dispositionUnspecified'),
          Type.Literal('leaveInInbox'),
          Type.Literal('archive'),
          Type.Literal('trash'),
          Type.Literal('markRead'),
        ],
        {
          description:
            'The action that will be executed on a message after it has been fetched via POP.',
        },
      ),
    ),
  },
  { ref: 'PopSettings', description: 'POP settings for an account.' },
)

export type PopSettings = Static<typeof PopSettingsSchema>

export const ProfileSchema = Type.Object(
  {
    emailAddress: Type.Optional(Type.String({ description: "The user's email address." })),
    historyId: Type.Optional(
      Type.String({ description: "The ID of the mailbox's current history record." }),
    ),
    messagesTotal: Type.Optional(
      Type.Integer({ description: 'The total number of messages in the mailbox.' }),
    ),
    threadsTotal: Type.Optional(
      Type.Integer({ description: 'The total number of threads in the mailbox.' }),
    ),
  },
  { ref: 'Profile', description: 'Profile for a Gmail user.' },
)

export type Profile = Static<typeof ProfileSchema>

export const VacationSettingsSchema = Type.Object(
  {
    enableAutoReply: Type.Optional(
      Type.Boolean({
        description: 'Flag that controls whether Gmail automatically replies to messages.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      }),
    ),
    responseBodyHtml: Type.Optional(
      Type.String({
        description:
          'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      }),
    ),
    responseBodyPlainText: Type.Optional(
      Type.String({
        description:
          'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      }),
    ),
    responseSubject: Type.Optional(
      Type.String({
        description:
          'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
      }),
    ),
    restrictToContacts: Type.Optional(
      Type.Boolean({
        description:
          "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
      }),
    ),
    restrictToDomain: Type.Optional(
      Type.Boolean({
        description:
          "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      }),
    ),
  },
  {
    ref: 'VacationSettings',
    description:
      'Vacation auto-reply settings for an account. These settings correspond to the "Vacation responder" feature in the web interface.',
  },
)

export type VacationSettings = Static<typeof VacationSettingsSchema>

export const WatchRequestSchema = Type.Object(
  {
    labelFilterAction: Type.Optional(
      Type.Union([Type.Literal('include'), Type.Literal('exclude')], {
        description:
          'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
        deprecated: true,
      }),
    ),
    labelFilterBehavior: Type.Optional(
      Type.Union([Type.Literal('include'), Type.Literal('exclude')], {
        description:
          'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
      }),
    ),
    labelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
      }),
    ),
    topicName: Type.Optional(
      Type.String({
        description:
          'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
      }),
    ),
  },
  {
    ref: 'WatchRequest',
    description: "Set up or update a new push notification watch on this user's mailbox.",
  },
)

export type WatchRequest = Static<typeof WatchRequestSchema>

export const WatchResponseSchema = Type.Object(
  {
    expiration: Type.Optional(
      Type.String({
        description:
          'When Gmail will stop sending notifications for mailbox updates (epoch millis). Call `watch` again before this time to renew the watch.',
      }),
    ),
    historyId: Type.Optional(
      Type.String({ description: "The ID of the mailbox's current history record." }),
    ),
  },
  { ref: 'WatchResponse', description: 'Push notification watch response.' },
)

export type WatchResponse = Static<typeof WatchResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://mail.google.com/':
          'Read, compose, send, and permanently delete all your email from Gmail',
        'https://www.googleapis.com/auth/gmail.addons.current.action.compose':
          'Manage drafts and send emails when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.action':
          'View your email messages when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.metadata':
          'View your email message metadata when the add-on is running',
        'https://www.googleapis.com/auth/gmail.addons.current.message.readonly':
          'View your email messages when the add-on is running',
        'https://www.googleapis.com/auth/gmail.compose': 'Manage drafts and send emails',
        'https://www.googleapis.com/auth/gmail.insert': 'Add emails into your Gmail mailbox',
        'https://www.googleapis.com/auth/gmail.labels': 'See and edit your email labels',
        'https://www.googleapis.com/auth/gmail.metadata':
          'View your email message metadata such as labels and headers, but not the email body',
        'https://www.googleapis.com/auth/gmail.modify':
          'Read, compose, and send emails from your Gmail account',
        'https://www.googleapis.com/auth/gmail.readonly': 'View your email messages and settings',
        'https://www.googleapis.com/auth/gmail.send': 'Send email on your behalf',
        'https://www.googleapis.com/auth/gmail.settings.basic':
          'See, edit, create, or change your email settings and filters in Gmail',
        'https://www.googleapis.com/auth/gmail.settings.sharing':
          'Manage your sensitive mail settings, including who can manage your mail',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://mail.google.com/':
          'Read, compose, send, and permanently delete all your email from Gmail',
        'https://www.googleapis.com/auth/gmail.addons.current.action.compose':
          'Manage drafts and send emails when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.action':
          'View your email messages when you interact with the add-on',
        'https://www.googleapis.com/auth/gmail.addons.current.message.metadata':
          'View your email message metadata when the add-on is running',
        'https://www.googleapis.com/auth/gmail.addons.current.message.readonly':
          'View your email messages when the add-on is running',
        'https://www.googleapis.com/auth/gmail.compose': 'Manage drafts and send emails',
        'https://www.googleapis.com/auth/gmail.insert': 'Add emails into your Gmail mailbox',
        'https://www.googleapis.com/auth/gmail.labels': 'See and edit your email labels',
        'https://www.googleapis.com/auth/gmail.metadata':
          'View your email message metadata such as labels and headers, but not the email body',
        'https://www.googleapis.com/auth/gmail.modify':
          'Read, compose, and send emails from your Gmail account',
        'https://www.googleapis.com/auth/gmail.readonly': 'View your email messages and settings',
        'https://www.googleapis.com/auth/gmail.send': 'Send email on your behalf',
        'https://www.googleapis.com/auth/gmail.settings.basic':
          'See, edit, create, or change your email settings and filters in Gmail',
        'https://www.googleapis.com/auth/gmail.settings.sharing':
          'Manage your sensitive mail settings, including who can manage your mail',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
