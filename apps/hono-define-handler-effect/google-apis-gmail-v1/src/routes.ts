import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AutoForwardingSchema = Schema.Struct({
  disposition: Schema.optionalKey(
    Schema.Literals([
      'dispositionUnspecified',
      'leaveInInbox',
      'archive',
      'trash',
      'markRead',
    ]).annotate({
      description: 'The state that a message should be left in after it has been forwarded.',
    }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether all incoming mail is automatically forwarded to another address.',
    }),
  ),
}).annotate({ description: 'Auto-forwarding settings for an account.' })

export type AutoForwarding = Schema.Schema.Type<typeof AutoForwardingSchema>

export const BatchDeleteMessagesRequestSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The IDs of the messages to delete.' }),
  ),
})

export type BatchDeleteMessagesRequest = Schema.Schema.Type<typeof BatchDeleteMessagesRequestSchema>

export const BatchModifyMessagesRequestSchema = Schema.Struct({
  addLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of label IDs to add to messages.',
    }),
  ),
  ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
    }),
  ),
  removeLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of label IDs to remove from messages.',
    }),
  ),
})

export type BatchModifyMessagesRequest = Schema.Schema.Type<typeof BatchModifyMessagesRequestSchema>

export const SignAndEncryptKeyPairsSchema = Schema.Struct({
  encryptionKeyPairId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the CseKeyPair that encrypts signed outgoing mail.',
    }),
  ),
  signingKeyPairId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the CseKeyPair that signs outgoing mail.' }),
  ),
}).annotate({
  description:
    'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
})

export type SignAndEncryptKeyPairs = Schema.Schema.Type<typeof SignAndEncryptKeyPairsSchema>

export const CseIdentitySchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
    }),
  ),
  primaryKeyPairId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If a key pair is associated, the ID of the key pair, CseKeyPair.',
    }),
  ),
  signAndEncryptKeyPairs: Schema.optionalKey(
    SignAndEncryptKeyPairsSchema.annotate({
      description:
        'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
    }),
  ),
}).annotate({
  description:
    'The client-side encryption (CSE) configuration for the email address of an authenticated user. Gmail uses CSE configurations to save drafts of client-side encrypted email messages, and to sign and send encrypted email messages.',
})

export type CseIdentity = Schema.Schema.Type<typeof CseIdentitySchema>

export const HardwareKeyMetadataSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description about the hardware key.' }),
  ),
}).annotate({ description: 'Metadata for hardware keys.' })

export type HardwareKeyMetadata = Schema.Schema.Type<typeof HardwareKeyMetadataSchema>

export const KaclsKeyMetadataSchema = Schema.Struct({
  kaclsData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque data generated and used by the key access control list service. Maximum size: 8 KiB.',
    }),
  ),
  kaclsUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the key access control list service that manages the private key.',
    }),
  ),
}).annotate({
  description:
    'Metadata for private keys managed by an external key access control list service. For details about managing key access, see [Google Workspace CSE API Reference](https://developers.google.com/workspace/cse/reference).',
})

export type KaclsKeyMetadata = Schema.Schema.Type<typeof KaclsKeyMetadataSchema>

export const CsePrivateKeyMetadataSchema = Schema.Struct({
  hardwareKeyMetadata: Schema.optionalKey(
    HardwareKeyMetadataSchema.annotate({ description: 'Metadata for hardware keys.' }),
  ),
  kaclsKeyMetadata: Schema.optionalKey(
    KaclsKeyMetadataSchema.annotate({
      description:
        'Metadata for a private key instance managed by an external key access control list service.',
    }),
  ),
  privateKeyMetadataId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The immutable ID for the private key metadata instance.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Metadata for a private key instance.' })

export type CsePrivateKeyMetadata = Schema.Schema.Type<typeof CsePrivateKeyMetadataSchema>

export const CseKeyPairSchema = Schema.Struct({
  disableTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
      readOnly: true,
    }),
  ),
  enablementState: Schema.optionalKey(
    Schema.Literals(['stateUnspecified', 'enabled', 'disabled']).annotate({
      description: 'Output only. The current state of the key pair.',
      readOnly: true,
    }),
  ),
  keyPairId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
      readOnly: true,
    }),
  ),
  pem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
      readOnly: true,
    }),
  ),
  pkcs7: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
    }),
  ),
  privateKeyMetadata: Schema.optionalKey(
    Schema.Array(CsePrivateKeyMetadataSchema).annotate({
      description: "Metadata for instances of this key pair's private key.",
    }),
  ),
  subjectEmailAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. The email address identities that are specified on the leaf certificate.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'A client-side encryption S/MIME key pair, which is comprised of a public key, its certificate chain, and metadata for its paired private key. Gmail uses the key pair to complete the following tasks: - Sign outgoing client-side encrypted messages. - Save and reopen drafts of client-side encrypted messages. - Save and reopen sent messages. - Decrypt incoming or archived S/MIME messages.',
})

export type CseKeyPair = Schema.Schema.Type<typeof CseKeyPairSchema>

export const DelegateSchema = Schema.Struct({
  delegateEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the delegate.' }),
  ),
  verificationStatus: Schema.optionalKey(
    Schema.Literals([
      'verificationStatusUnspecified',
      'accepted',
      'pending',
      'rejected',
      'expired',
    ]).annotate({
      description:
        'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
    }),
  ),
}).annotate({
  description:
    'Settings for a delegate. Delegates can read, send, and delete messages, as well as view and add contacts, for the delegator\'s account. See "Set up mail delegation" for more information about delegates.',
})

export type Delegate = Schema.Schema.Type<typeof DelegateSchema>

export const DisableCseKeyPairRequestSchema = Schema.Struct({}).annotate({
  description: 'Requests to turn off a client-side encryption key pair.',
})

export type DisableCseKeyPairRequest = Schema.Schema.Type<typeof DisableCseKeyPairRequestSchema>

export const MessagePartBodySchema = Schema.Struct({
  attachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When present, contains the ID of an external attachment that can be retrieved in a separate `messages.attachments.get` request. When not present, the entire content of the message part body is contained in the data field.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body data of a MIME message part as a base64url encoded string. May be empty for MIME container types that have no message body or when the body data is sent as a separate attachment. An attachment ID is present if the body data is contained in a separate attachment.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of bytes for the message part data (encoding notwithstanding).',
    }),
  ),
}).annotate({ description: 'The body of a single MIME message part.' })

export type MessagePartBody = Schema.Schema.Type<typeof MessagePartBodySchema>

export const MessagePartHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the header before the `:` separator. For example, `To`.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of the header after the `:` separator. For example, `someuser@example.com`.',
    }),
  ),
})

export type MessagePartHeader = Schema.Schema.Type<typeof MessagePartHeaderSchema>

type MessagePartType = {
  body?: Schema.Schema.Type<typeof MessagePartBodySchema>
  filename?: string
  headers?: readonly Schema.Schema.Type<typeof MessagePartHeaderSchema>[]
  mimeType?: string
  partId?: string
  parts?: readonly MessagePartType[]
}

export const MessagePartSchema: Schema.Codec<MessagePartType, unknown> = Schema.Struct({
  body: Schema.optionalKey(
    MessagePartBodySchema.annotate({
      description:
        'The message part body for this part, which may be empty for container MIME message parts.',
    }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filename of the attachment. Only present if this message part represents an attachment.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(MessagePartHeaderSchema).annotate({
      description:
        'List of headers on this message part. For the top-level message part, representing the entire message payload, it will contain the standard RFC 2822 email headers such as `To`, `From`, and `Subject`.',
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MIME type of the message part.' }),
  ),
  partId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The immutable ID of the message part.' }),
  ),
  parts: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => MessagePartSchema)).annotate({
      description:
        'The child MIME message parts of this part. This only applies to container MIME message parts, for example `multipart/*`. For non- container MIME message part types, such as `text/plain`, this field is empty. For more information, see RFC 1521.',
    }),
  ),
}).annotate({ description: 'A single MIME message part.' })

export type MessagePart = Schema.Schema.Type<typeof MessagePartSchema>

export const MessageSchema = Schema.Struct({
  historyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the last history record that modified this message.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The immutable ID of the message.' }),
  ),
  internalDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The internal message creation timestamp (epoch ms), which determines ordering in the inbox. For normal SMTP-received email, this represents the time the message was originally accepted by Google, which is more reliable than the `Date` header. However, for API-migrated mail, it can be configured by client to be based on the `Date` header.',
    }),
  ),
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of IDs of labels applied to this message.',
    }),
  ),
  payload: Schema.optionalKey(
    MessagePartSchema.annotate({ description: 'The parsed email structure in the message parts.' }),
  ),
  raw: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The entire email message in an RFC 2822 formatted and base64url encoded string. Returned in `messages.get` and `drafts.get` responses when the `format=RAW` parameter is supplied.',
    }),
  ),
  sizeEstimate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Estimated size in bytes of the message.',
    }),
  ),
  snippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short part of the message text.' }),
  ),
  threadId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the thread the message belongs to. To add a message or draft to a thread, the following criteria must be met: 1. The requested `threadId` must be specified on the `Message` or `Draft.Message` you supply with your request. 2. The `References` and `In-Reply-To` headers must be set in compliance with the [RFC 2822](https://tools.ietf.org/html/rfc2822) standard. 3. The `Subject` headers must match. ',
    }),
  ),
}).annotate({ description: 'An email message.' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const DraftSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The immutable ID of the draft.' })),
  message: Schema.optionalKey(
    MessageSchema.annotate({ description: 'The message content of the draft.' }),
  ),
}).annotate({ description: "A draft email in the user's mailbox." })

export type Draft = Schema.Schema.Type<typeof DraftSchema>

export const EnableCseKeyPairRequestSchema = Schema.Struct({}).annotate({
  description: 'Requests to turn on a client-side encryption key pair.',
})

export type EnableCseKeyPairRequest = Schema.Schema.Type<typeof EnableCseKeyPairRequestSchema>

export const FilterActionSchema = Schema.Struct({
  addLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of labels to add to the message.' }),
  ),
  forward: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address that the message should be forwarded to.',
    }),
  ),
  removeLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of labels to remove from the message.',
    }),
  ),
}).annotate({ description: 'A set of actions to perform on a message.' })

export type FilterAction = Schema.Schema.Type<typeof FilterActionSchema>

export const FilterCriteriaSchema = Schema.Struct({
  excludeChats: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the response should exclude chats.' }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({ description: "The sender's display name or email address." }),
  ),
  hasAttachment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the message has any attachment.' }),
  ),
  negatedQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only return messages not matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only return messages matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The size of the entire RFC822 message in bytes, including all headers and attachments.',
    }),
  ),
  sizeComparison: Schema.optionalKey(
    Schema.Literals(['unspecified', 'smaller', 'larger']).annotate({
      description: 'How the message size in bytes should be in relation to the size field.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Case-insensitive phrase found in the message's subject. Trailing and leading whitespace are be trimmed and adjacent spaces are collapsed.",
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The recipient\'s display name or email address. Includes recipients in the "to", "cc", and "bcc" header fields. You can use simply the local part of the email address. For example, "example" and "example@" both match "example@gmail.com". This field is case-insensitive.',
    }),
  ),
}).annotate({ description: 'Message matching criteria.' })

export type FilterCriteria = Schema.Schema.Type<typeof FilterCriteriaSchema>

export const FilterSchema = Schema.Struct({
  action: Schema.optionalKey(
    FilterActionSchema.annotate({ description: 'Action that the filter performs.' }),
  ),
  criteria: Schema.optionalKey(
    FilterCriteriaSchema.annotate({ description: 'Matching criteria for the filter.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The server assigned ID of the filter.' }),
  ),
}).annotate({
  description:
    'Resource definition for Gmail filters. Filters apply to specific messages instead of an entire email thread.',
})

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const ForwardingAddressSchema = Schema.Struct({
  forwardingEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'An email address to which messages can be forwarded.' }),
  ),
  verificationStatus: Schema.optionalKey(
    Schema.Literals(['verificationStatusUnspecified', 'accepted', 'pending']).annotate({
      description:
        'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
    }),
  ),
}).annotate({ description: 'Settings for a forwarding address.' })

export type ForwardingAddress = Schema.Schema.Type<typeof ForwardingAddressSchema>

export const HistoryLabelAddedSchema = Schema.Struct({
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Label IDs added to the message.' }),
  ),
  message: Schema.optionalKey(MessageSchema),
})

export type HistoryLabelAdded = Schema.Schema.Type<typeof HistoryLabelAddedSchema>

export const HistoryLabelRemovedSchema = Schema.Struct({
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Label IDs removed from the message.' }),
  ),
  message: Schema.optionalKey(MessageSchema),
})

export type HistoryLabelRemoved = Schema.Schema.Type<typeof HistoryLabelRemovedSchema>

export const HistoryMessageAddedSchema = Schema.Struct({
  message: Schema.optionalKey(MessageSchema),
})

export type HistoryMessageAdded = Schema.Schema.Type<typeof HistoryMessageAddedSchema>

export const HistoryMessageDeletedSchema = Schema.Struct({
  message: Schema.optionalKey(MessageSchema),
})

export type HistoryMessageDeleted = Schema.Schema.Type<typeof HistoryMessageDeletedSchema>

export const HistorySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The mailbox sequence ID.' })),
  labelsAdded: Schema.optionalKey(
    Schema.Array(HistoryLabelAddedSchema).annotate({
      description: 'Labels added to messages in this history record.',
    }),
  ),
  labelsRemoved: Schema.optionalKey(
    Schema.Array(HistoryLabelRemovedSchema).annotate({
      description: 'Labels removed from messages in this history record.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'List of messages changed in this history record. The fields for specific change types, such as `messagesAdded` may duplicate messages in this field. We recommend using the specific change-type fields instead of this.',
    }),
  ),
  messagesAdded: Schema.optionalKey(
    Schema.Array(HistoryMessageAddedSchema).annotate({
      description: 'Messages added to the mailbox in this history record.',
    }),
  ),
  messagesDeleted: Schema.optionalKey(
    Schema.Array(HistoryMessageDeletedSchema).annotate({
      description: 'Messages deleted (not Trashed) from the mailbox in this history record.',
    }),
  ),
}).annotate({
  description:
    "A record of a change to the user's mailbox. Each history change may affect multiple messages in multiple ways.",
})

export type History = Schema.Schema.Type<typeof HistorySchema>

export const ImapSettingsSchema = Schema.Struct({
  autoExpunge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether IMAP is enabled for the account.' }),
  ),
  expungeBehavior: Schema.optionalKey(
    Schema.Literals(['expungeBehaviorUnspecified', 'archive', 'trash', 'deleteForever']).annotate({
      description:
        'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
    }),
  ),
  maxFolderSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
    }),
  ),
}).annotate({ description: 'IMAP settings for an account.' })

export type ImapSettings = Schema.Schema.Type<typeof ImapSettingsSchema>

export const LabelColorSchema = Schema.Struct({
  backgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color represented as hex string #RRGGBB (ex #000000). This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
    }),
  ),
  textColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text color of the label, represented as hex string. This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
    }),
  ),
})

export type LabelColor = Schema.Schema.Type<typeof LabelColorSchema>

export const LabelSchema = Schema.Struct({
  color: Schema.optionalKey(
    LabelColorSchema.annotate({
      description:
        'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The immutable ID of the label.' })),
  labelListVisibility: Schema.optionalKey(
    Schema.Literals(['labelShow', 'labelShowIfUnread', 'labelHide']).annotate({
      description: 'The visibility of the label in the label list in the Gmail web interface.',
    }),
  ),
  messageListVisibility: Schema.optionalKey(
    Schema.Literals(['show', 'hide']).annotate({
      description:
        'The visibility of messages with this label in the message list in the Gmail web interface.',
    }),
  ),
  messagesTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of messages with the label.',
    }),
  ),
  messagesUnread: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of unread messages with the label.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the label.' }),
  ),
  threadsTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of threads with the label.',
    }),
  ),
  threadsUnread: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of unread threads with the label.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['system', 'user']).annotate({
      description:
        'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
    }),
  ),
}).annotate({
  description:
    "Labels are used to categorize messages and threads within the user's mailbox. The maximum number of labels supported for a user's mailbox is 10,000.",
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LanguageSettingsSchema = Schema.Struct({
  displayLanguage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
    }),
  ),
}).annotate({
  description:
    'Language settings for an account. These settings correspond to the "Language settings" feature in the web interface.',
})

export type LanguageSettings = Schema.Schema.Type<typeof LanguageSettingsSchema>

export const ListCseIdentitiesResponseSchema = Schema.Struct({
  cseIdentities: Schema.optionalKey(
    Schema.Array(CseIdentitySchema).annotate({
      description: 'One page of the list of CSE identities configured for the user.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pagination token to be passed to a subsequent ListCseIdentities call in order to retrieve the next page of identities. If this value is not returned or is the empty string, then no further pages remain.',
    }),
  ),
})

export type ListCseIdentitiesResponse = Schema.Schema.Type<typeof ListCseIdentitiesResponseSchema>

export const ListCseKeyPairsResponseSchema = Schema.Struct({
  cseKeyPairs: Schema.optionalKey(
    Schema.Array(CseKeyPairSchema).annotate({
      description: 'One page of the list of CSE key pairs installed for the user.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pagination token to be passed to a subsequent ListCseKeyPairs call in order to retrieve the next page of key pairs. If this value is not returned, then no further pages remain.',
    }),
  ),
})

export type ListCseKeyPairsResponse = Schema.Schema.Type<typeof ListCseKeyPairsResponseSchema>

export const ListDelegatesResponseSchema = Schema.Struct({
  delegates: Schema.optionalKey(
    Schema.Array(DelegateSchema).annotate({
      description:
        "List of the user's delegates (with any verification status). If an account doesn't have delegates, this field doesn't appear.",
    }),
  ),
}).annotate({ description: 'Response for the ListDelegates method.' })

export type ListDelegatesResponse = Schema.Schema.Type<typeof ListDelegatesResponseSchema>

export const ListDraftsResponseSchema = Schema.Struct({
  drafts: Schema.optionalKey(
    Schema.Array(DraftSchema).annotate({
      description:
        'List of drafts. Note that the `Message` property in each `Draft` resource only contains an `id` and a `threadId`. The messages.get method can fetch additional message details.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to retrieve the next page of results in the list.',
    }),
  ),
  resultSizeEstimate: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Estimated total number of results.',
    }),
  ),
})

export type ListDraftsResponse = Schema.Schema.Type<typeof ListDraftsResponseSchema>

export const ListFiltersResponseSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.Array(FilterSchema).annotate({ description: "List of a user's filters." }),
  ),
}).annotate({ description: 'Response for the ListFilters method.' })

export type ListFiltersResponse = Schema.Schema.Type<typeof ListFiltersResponseSchema>

export const ListForwardingAddressesResponseSchema = Schema.Struct({
  forwardingAddresses: Schema.optionalKey(
    Schema.Array(ForwardingAddressSchema).annotate({
      description: 'List of addresses that may be used for forwarding.',
    }),
  ),
}).annotate({ description: 'Response for the ListForwardingAddresses method.' })

export type ListForwardingAddressesResponse = Schema.Schema.Type<
  typeof ListForwardingAddressesResponseSchema
>

export const ListHistoryResponseSchema = Schema.Struct({
  history: Schema.optionalKey(
    Schema.Array(HistorySchema).annotate({
      description:
        'List of history records. Any `messages` contained in the response will typically only have `id` and `threadId` fields populated.',
    }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the mailbox's current history record." }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token to retrieve the next page of results in the list.',
    }),
  ),
})

export type ListHistoryResponse = Schema.Schema.Type<typeof ListHistoryResponseSchema>

export const ListLabelsResponseSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description:
        'List of labels. Note that each label resource only contains an `id`, `name`, `messageListVisibility`, `labelListVisibility`, and `type`. The labels.get method can fetch additional label details.',
    }),
  ),
})

export type ListLabelsResponse = Schema.Schema.Type<typeof ListLabelsResponseSchema>

export const ListMessagesResponseSchema = Schema.Struct({
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'List of messages. Note that each message resource contains only an `id` and a `threadId`. Additional message details can be fetched using the messages.get method.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to retrieve the next page of results in the list.',
    }),
  ),
  resultSizeEstimate: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Estimated total number of results.',
    }),
  ),
})

export type ListMessagesResponse = Schema.Schema.Type<typeof ListMessagesResponseSchema>

export const SmtpMsaSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname of the SMTP service. Required.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The port of the SMTP service. Required.',
    }),
  ),
  securityMode: Schema.optionalKey(
    Schema.Literals(['securityModeUnspecified', 'none', 'ssl', 'starttls']).annotate({
      description:
        'The protocol that will be used to secure communication with the SMTP service. Required.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
    }),
  ),
}).annotate({ description: 'Configuration for communication with an SMTP service.' })

export type SmtpMsa = Schema.Schema.Type<typeof SmtpMsaSchema>

export const SendAsSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
    }),
  ),
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
    }),
  ),
  isPrimary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
    }),
  ),
  replyToAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
    }),
  ),
  sendAsEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
    }),
  ),
  smtpMsa: Schema.optionalKey(
    SmtpMsaSchema.annotate({
      description:
        'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
    }),
  ),
  treatAsAlias: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
    }),
  ),
  verificationStatus: Schema.optionalKey(
    Schema.Literals(['verificationStatusUnspecified', 'accepted', 'pending']).annotate({
      description:
        'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
    }),
  ),
}).annotate({
  description:
    'Settings associated with a send-as alias, which can be either the primary login address associated with the account or a custom "from" address. Send-as aliases correspond to the "Send Mail As" feature in the web interface.',
})

export type SendAs = Schema.Schema.Type<typeof SendAsSchema>

export const ListSendAsResponseSchema = Schema.Struct({
  sendAs: Schema.optionalKey(
    Schema.Array(SendAsSchema).annotate({ description: 'List of send-as aliases.' }),
  ),
}).annotate({ description: 'Response for the ListSendAs method.' })

export type ListSendAsResponse = Schema.Schema.Type<typeof ListSendAsResponseSchema>

export const SmimeInfoSchema = Schema.Struct({
  encryptedKeyPassword: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encrypted key password, when key is encrypted.' }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the certificate expires (in milliseconds since epoch).',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The immutable ID for the SmimeInfo.' }),
  ),
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether this SmimeInfo is the default one for this user's send-as address.",
    }),
  ),
  issuerCn: Schema.optionalKey(
    Schema.String.annotate({ description: "The S/MIME certificate issuer's common name." }),
  ),
  pem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
    }),
  ),
  pkcs12: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
    }),
  ),
}).annotate({ description: 'An S/MIME email config.' })

export type SmimeInfo = Schema.Schema.Type<typeof SmimeInfoSchema>

export const ListSmimeInfoResponseSchema = Schema.Struct({
  smimeInfo: Schema.optionalKey(
    Schema.Array(SmimeInfoSchema).annotate({ description: 'List of SmimeInfo.' }),
  ),
})

export type ListSmimeInfoResponse = Schema.Schema.Type<typeof ListSmimeInfoResponseSchema>

export const ThreadSchema = Schema.Struct({
  historyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the last history record that modified this thread.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique ID of the thread.' })),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({ description: 'The list of messages in the thread.' }),
  ),
  snippet: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short part of the message text.' }),
  ),
}).annotate({ description: 'A collection of messages representing a conversation.' })

export type Thread = Schema.Schema.Type<typeof ThreadSchema>

export const ListThreadsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page token to retrieve the next page of results in the list.',
    }),
  ),
  resultSizeEstimate: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'Estimated total number of results.',
    }),
  ),
  threads: Schema.optionalKey(
    Schema.Array(ThreadSchema).annotate({
      description:
        'List of threads. Note that each thread resource does not contain a list of `messages`. The list of `messages` for a given thread can be fetched using the threads.get method.',
    }),
  ),
})

export type ListThreadsResponse = Schema.Schema.Type<typeof ListThreadsResponseSchema>

export const ModifyMessageRequestSchema = Schema.Struct({
  addLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
    }),
  ),
  removeLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
    }),
  ),
})

export type ModifyMessageRequest = Schema.Schema.Type<typeof ModifyMessageRequestSchema>

export const ModifyThreadRequestSchema = Schema.Struct({
  addLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
    }),
  ),
  removeLabelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
    }),
  ),
})

export type ModifyThreadRequest = Schema.Schema.Type<typeof ModifyThreadRequestSchema>

export const ObliterateCseKeyPairRequestSchema = Schema.Struct({}).annotate({
  description: 'Request to obliterate a CSE key pair.',
})

export type ObliterateCseKeyPairRequest = Schema.Schema.Type<
  typeof ObliterateCseKeyPairRequestSchema
>

export const PopSettingsSchema = Schema.Struct({
  accessWindow: Schema.optionalKey(
    Schema.Literals(['accessWindowUnspecified', 'disabled', 'fromNowOn', 'allMail']).annotate({
      description: 'The range of messages which are accessible via POP.',
    }),
  ),
  disposition: Schema.optionalKey(
    Schema.Literals([
      'dispositionUnspecified',
      'leaveInInbox',
      'archive',
      'trash',
      'markRead',
    ]).annotate({
      description:
        'The action that will be executed on a message after it has been fetched via POP.',
    }),
  ),
}).annotate({ description: 'POP settings for an account.' })

export type PopSettings = Schema.Schema.Type<typeof PopSettingsSchema>

export const ProfileSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's email address." }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the mailbox's current history record." }),
  ),
  messagesTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of messages in the mailbox.',
    }),
  ),
  threadsTotal: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of threads in the mailbox.',
    }),
  ),
}).annotate({ description: 'Profile for a Gmail user.' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const VacationSettingsSchema = Schema.Struct({
  enableAutoReply: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag that controls whether Gmail automatically replies to messages.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
    }),
  ),
  responseBodyHtml: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
    }),
  ),
  responseBodyPlainText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
    }),
  ),
  responseSubject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
    }),
  ),
  restrictToContacts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
    }),
  ),
  restrictToDomain: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
    }),
  ),
}).annotate({
  description:
    'Vacation auto-reply settings for an account. These settings correspond to the "Vacation responder" feature in the web interface.',
})

export type VacationSettings = Schema.Schema.Type<typeof VacationSettingsSchema>

export const WatchRequestSchema = Schema.Struct({
  labelFilterAction: Schema.optionalKey(
    Schema.Literals(['include', 'exclude']).annotate({
      description:
        'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labelFilterBehavior: Schema.optionalKey(
    Schema.Literals(['include', 'exclude']).annotate({
      description:
        'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
    }),
  ),
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
    }),
  ),
  topicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
    }),
  ),
}).annotate({
  description: "Set up or update a new push notification watch on this user's mailbox.",
})

export type WatchRequest = Schema.Schema.Type<typeof WatchRequestSchema>

export const WatchResponseSchema = Schema.Struct({
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When Gmail will stop sending notifications for mailbox updates (epoch millis). Call `watch` again before this time to renew the watch.',
    }),
  ),
  historyId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the mailbox's current history record." }),
  ),
}).annotate({ description: 'Push notification watch response.' })

export type WatchResponse = Schema.Schema.Type<typeof WatchResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const getGmailV1UsersUserIdDraftsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeSpamTrash: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDraftsResponseSchema),
})

export const postGmailV1UsersUserIdDraftsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DraftSchema),
})

export const postGmailV1UsersUserIdDraftsSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['minimal', 'full', 'raw', 'metadata'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(DraftSchema),
})

export const putGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DraftSchema),
})

export const deleteGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGmailV1UsersUserIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      historyTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['messageAdded', 'messageDeleted', 'labelAdded', 'labelRemoved']),
            ),
          ),
        ),
      ),
      labelId: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      startHistoryId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListHistoryResponseSchema),
})

export const getGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLabelsResponseSchema),
})

export const postGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LabelSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const putGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LabelSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const deleteGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LabelSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeSpamTrash: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      labelIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessagesResponseSchema),
})

export const postGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      internalDateSource: Schema.optionalKey(Schema.Literals(['receivedTime', 'dateHeader'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postGmailV1UsersUserIdMessagesBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchDeleteMessagesRequestSchema),
})

export const postGmailV1UsersUserIdMessagesBatchModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchModifyMessagesRequestSchema),
})

export const postGmailV1UsersUserIdMessagesImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      internalDateSource: Schema.optionalKey(Schema.Literals(['receivedTime', 'dateHeader'])),
      neverMarkSpam: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      processForCalendar: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postGmailV1UsersUserIdMessagesSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['minimal', 'full', 'raw', 'metadata'])),
      metadataHeaders: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const deleteGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postGmailV1UsersUserIdMessagesIdModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyMessageRequestSchema),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postGmailV1UsersUserIdMessagesIdTrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postGmailV1UsersUserIdMessagesIdUntrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, messageId: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessagePartBodySchema),
})

export const getGmailV1UsersUserIdProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileSchema),
})

export const getGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AutoForwardingSchema),
})

export const putGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AutoForwardingSchema),
  response: Schema.toStandardSchemaV1(AutoForwardingSchema),
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCseIdentitiesResponseSchema),
})

export const postGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CseIdentitySchema),
  response: Schema.toStandardSchemaV1(CseIdentitySchema),
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, cseEmailAddress: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CseIdentitySchema),
})

export const deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, cseEmailAddress: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, emailAddress: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CseIdentitySchema),
  response: Schema.toStandardSchemaV1(CseIdentitySchema),
})

export const getGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCseKeyPairsResponseSchema),
})

export const postGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CseKeyPairSchema),
  response: Schema.toStandardSchemaV1(CseKeyPairSchema),
})

export const getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, keyPairId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CseKeyPairSchema),
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, keyPairId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DisableCseKeyPairRequestSchema),
  response: Schema.toStandardSchemaV1(CseKeyPairSchema),
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, keyPairId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnableCseKeyPairRequestSchema),
  response: Schema.toStandardSchemaV1(CseKeyPairSchema),
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, keyPairId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ObliterateCseKeyPairRequestSchema),
})

export const getGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListDelegatesResponseSchema),
})

export const postGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DelegateSchema),
  response: Schema.toStandardSchemaV1(DelegateSchema),
})

export const getGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, delegateEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DelegateSchema),
})

export const deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, delegateEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFiltersResponseSchema),
})

export const postGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterSchema),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const getGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const deleteGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListForwardingAddressesResponseSchema),
})

export const postGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ForwardingAddressSchema),
  response: Schema.toStandardSchemaV1(ForwardingAddressSchema),
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ userId: Schema.String, forwardingEmail: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ForwardingAddressSchema),
  },
)

export const deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ userId: Schema.String, forwardingEmail: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImapSettingsSchema),
})

export const putGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImapSettingsSchema),
  response: Schema.toStandardSchemaV1(ImapSettingsSchema),
})

export const getGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LanguageSettingsSchema),
})

export const putGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LanguageSettingsSchema),
  response: Schema.toStandardSchemaV1(LanguageSettingsSchema),
})

export const getGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PopSettingsSchema),
})

export const putGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PopSettingsSchema),
  response: Schema.toStandardSchemaV1(PopSettingsSchema),
})

export const getGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSendAsResponseSchema),
})

export const postGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendAsSchema),
  response: Schema.toStandardSchemaV1(SendAsSchema),
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SendAsSchema),
})

export const putGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendAsSchema),
  response: Schema.toStandardSchemaV1(SendAsSchema),
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendAsSchema),
  response: Schema.toStandardSchemaV1(SendAsSchema),
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSmimeInfoResponseSchema),
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SmimeInfoSchema),
  response: Schema.toStandardSchemaV1(SmimeInfoSchema),
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SmimeInfoSchema),
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String, id: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String, sendAsEmail: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VacationSettingsSchema),
})

export const putGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VacationSettingsSchema),
  response: Schema.toStandardSchemaV1(VacationSettingsSchema),
})

export const postGmailV1UsersUserIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGmailV1UsersUserIdThreadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeSpamTrash: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      labelIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListThreadsResponseSchema),
})

export const getGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['full', 'metadata', 'minimal'])),
      metadataHeaders: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThreadSchema),
})

export const deleteGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postGmailV1UsersUserIdThreadsIdModifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ModifyThreadRequestSchema),
  response: Schema.toStandardSchemaV1(ThreadSchema),
})

export const postGmailV1UsersUserIdThreadsIdTrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThreadSchema),
})

export const postGmailV1UsersUserIdThreadsIdUntrashHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ThreadSchema),
})

export const postGmailV1UsersUserIdWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WatchRequestSchema),
  response: Schema.toStandardSchemaV1(WatchResponseSchema),
})
