import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AutoForwardingSchema = v.pipe(
  v.partial(
    v.object({
      disposition: v.pipe(
        v.picklist(['dispositionUnspecified', 'leaveInInbox', 'archive', 'trash', 'markRead']),
        v.description('The state that a message should be left in after it has been forwarded.'),
      ),
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether all incoming mail is automatically forwarded to another address.'),
      ),
    }),
  ),
  v.description('Auto-forwarding settings for an account.'),
)

export type AutoForwarding = v.InferOutput<typeof AutoForwardingSchema>

export const BatchDeleteMessagesRequestSchema = v.partial(
  v.object({
    ids: v.pipe(v.array(v.string()), v.description('The IDs of the messages to delete.')),
  }),
)

export type BatchDeleteMessagesRequest = v.InferOutput<typeof BatchDeleteMessagesRequestSchema>

export const BatchModifyMessagesRequestSchema = v.partial(
  v.object({
    addLabelIds: v.pipe(
      v.array(v.string()),
      v.description('A list of label IDs to add to messages.'),
    ),
    ids: v.pipe(
      v.array(v.string()),
      v.description('The IDs of the messages to modify. There is a limit of 1000 ids per request.'),
    ),
    removeLabelIds: v.pipe(
      v.array(v.string()),
      v.description('A list of label IDs to remove from messages.'),
    ),
  }),
)

export type BatchModifyMessagesRequest = v.InferOutput<typeof BatchModifyMessagesRequestSchema>

export const SignAndEncryptKeyPairsSchema = v.pipe(
  v.partial(
    v.object({
      encryptionKeyPairId: v.pipe(
        v.string(),
        v.description('The ID of the CseKeyPair that encrypts signed outgoing mail.'),
      ),
      signingKeyPairId: v.pipe(
        v.string(),
        v.description('The ID of the CseKeyPair that signs outgoing mail.'),
      ),
    }),
  ),
  v.description(
    'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
  ),
)

export type SignAndEncryptKeyPairs = v.InferOutput<typeof SignAndEncryptKeyPairsSchema>

export const CseIdentitySchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(
        v.string(),
        v.description(
          'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
        ),
      ),
      primaryKeyPairId: v.pipe(
        v.string(),
        v.description('If a key pair is associated, the ID of the key pair, CseKeyPair.'),
      ),
      signAndEncryptKeyPairs: v.pipe(
        SignAndEncryptKeyPairsSchema,
        v.description(
          'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
        ),
      ),
    }),
  ),
  v.description(
    'The client-side encryption (CSE) configuration for the email address of an authenticated user. Gmail uses CSE configurations to save drafts of client-side encrypted email messages, and to sign and send encrypted email messages.',
  ),
)

export type CseIdentity = v.InferOutput<typeof CseIdentitySchema>

export const HardwareKeyMetadataSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description about the hardware key.')),
    }),
  ),
  v.description('Metadata for hardware keys.'),
)

export type HardwareKeyMetadata = v.InferOutput<typeof HardwareKeyMetadataSchema>

export const KaclsKeyMetadataSchema = v.pipe(
  v.partial(
    v.object({
      kaclsData: v.pipe(
        v.string(),
        v.description(
          'Opaque data generated and used by the key access control list service. Maximum size: 8 KiB.',
        ),
      ),
      kaclsUri: v.pipe(
        v.string(),
        v.description(
          'The URI of the key access control list service that manages the private key.',
        ),
      ),
    }),
  ),
  v.description(
    'Metadata for private keys managed by an external key access control list service. For details about managing key access, see [Google Workspace CSE API Reference](https://developers.google.com/workspace/cse/reference).',
  ),
)

export type KaclsKeyMetadata = v.InferOutput<typeof KaclsKeyMetadataSchema>

export const CsePrivateKeyMetadataSchema = v.pipe(
  v.partial(
    v.object({
      hardwareKeyMetadata: v.pipe(
        HardwareKeyMetadataSchema,
        v.description('Metadata for hardware keys.'),
      ),
      kaclsKeyMetadata: v.pipe(
        KaclsKeyMetadataSchema,
        v.description(
          'Metadata for a private key instance managed by an external key access control list service.',
        ),
      ),
      privateKeyMetadataId: v.pipe(
        v.string(),
        v.description('Output only. The immutable ID for the private key metadata instance.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Metadata for a private key instance.'),
)

export type CsePrivateKeyMetadata = v.InferOutput<typeof CsePrivateKeyMetadataSchema>

export const CseKeyPairSchema = v.pipe(
  v.partial(
    v.object({
      disableTime: v.pipe(
        v.string(),
        v.description(
          "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
        ),
        v.metadata({ readOnly: true }),
      ),
      enablementState: v.pipe(
        v.picklist(['stateUnspecified', 'enabled', 'disabled']),
        v.description('Output only. The current state of the key pair.'),
        v.metadata({ readOnly: true }),
      ),
      keyPairId: v.pipe(
        v.string(),
        v.description(
          'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
        ),
        v.metadata({ readOnly: true }),
      ),
      pem: v.pipe(
        v.string(),
        v.description(
          'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
        ),
        v.metadata({ readOnly: true }),
      ),
      pkcs7: v.pipe(
        v.string(),
        v.description(
          'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
        ),
      ),
      privateKeyMetadata: v.pipe(
        v.array(CsePrivateKeyMetadataSchema),
        v.description("Metadata for instances of this key pair's private key."),
      ),
      subjectEmailAddresses: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. The email address identities that are specified on the leaf certificate.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A client-side encryption S/MIME key pair, which is comprised of a public key, its certificate chain, and metadata for its paired private key. Gmail uses the key pair to complete the following tasks: - Sign outgoing client-side encrypted messages. - Save and reopen drafts of client-side encrypted messages. - Save and reopen sent messages. - Decrypt incoming or archived S/MIME messages.',
  ),
)

export type CseKeyPair = v.InferOutput<typeof CseKeyPairSchema>

export const DelegateSchema = v.pipe(
  v.partial(
    v.object({
      delegateEmail: v.pipe(v.string(), v.description('The email address of the delegate.')),
      verificationStatus: v.pipe(
        v.picklist(['verificationStatusUnspecified', 'accepted', 'pending', 'rejected', 'expired']),
        v.description(
          'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings for a delegate. Delegates can read, send, and delete messages, as well as view and add contacts, for the delegator\'s account. See "Set up mail delegation" for more information about delegates.',
  ),
)

export type Delegate = v.InferOutput<typeof DelegateSchema>

export const DisableCseKeyPairRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests to turn off a client-side encryption key pair.'),
)

export type DisableCseKeyPairRequest = v.InferOutput<typeof DisableCseKeyPairRequestSchema>

export const MessagePartBodySchema = v.pipe(
  v.partial(
    v.object({
      attachmentId: v.pipe(
        v.string(),
        v.description(
          'When present, contains the ID of an external attachment that can be retrieved in a separate `messages.attachments.get` request. When not present, the entire content of the message part body is contained in the data field.',
        ),
      ),
      data: v.pipe(
        v.string(),
        v.description(
          'The body data of a MIME message part as a base64url encoded string. May be empty for MIME container types that have no message body or when the body data is sent as a separate attachment. An attachment ID is present if the body data is contained in a separate attachment.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of bytes for the message part data (encoding notwithstanding).'),
      ),
    }),
  ),
  v.description('The body of a single MIME message part.'),
)

export type MessagePartBody = v.InferOutput<typeof MessagePartBodySchema>

export const MessagePartHeaderSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the header before the `:` separator. For example, `To`.'),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The value of the header after the `:` separator. For example, `someuser@example.com`.',
      ),
    ),
  }),
)

export type MessagePartHeader = v.InferOutput<typeof MessagePartHeaderSchema>

type MessagePartType = {
  body?: v.InferOutput<typeof MessagePartBodySchema> | undefined
  filename?: string | undefined
  headers?: v.InferOutput<typeof MessagePartHeaderSchema>[] | undefined
  mimeType?: string | undefined
  partId?: string | undefined
  parts?: MessagePartType[] | undefined
}

export const MessagePartSchema: v.GenericSchema<MessagePartType> = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        MessagePartBodySchema,
        v.description(
          'The message part body for this part, which may be empty for container MIME message parts.',
        ),
      ),
      filename: v.pipe(
        v.string(),
        v.description(
          'The filename of the attachment. Only present if this message part represents an attachment.',
        ),
      ),
      headers: v.pipe(
        v.array(MessagePartHeaderSchema),
        v.description(
          'List of headers on this message part. For the top-level message part, representing the entire message payload, it will contain the standard RFC 2822 email headers such as `To`, `From`, and `Subject`.',
        ),
      ),
      mimeType: v.pipe(v.string(), v.description('The MIME type of the message part.')),
      partId: v.pipe(v.string(), v.description('The immutable ID of the message part.')),
      parts: v.pipe(
        v.array(v.lazy(() => MessagePartSchema)),
        v.description(
          'The child MIME message parts of this part. This only applies to container MIME message parts, for example `multipart/*`. For non- container MIME message part types, such as `text/plain`, this field is empty. For more information, see RFC 1521.',
        ),
      ),
    }),
  ),
  v.description('A single MIME message part.'),
)

export type MessagePart = v.InferOutput<typeof MessagePartSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      historyId: v.pipe(
        v.string(),
        v.description('The ID of the last history record that modified this message.'),
      ),
      id: v.pipe(v.string(), v.description('The immutable ID of the message.')),
      internalDate: v.pipe(
        v.string(),
        v.description(
          'The internal message creation timestamp (epoch ms), which determines ordering in the inbox. For normal SMTP-received email, this represents the time the message was originally accepted by Google, which is more reliable than the `Date` header. However, for API-migrated mail, it can be configured by client to be based on the `Date` header.',
        ),
      ),
      labelIds: v.pipe(
        v.array(v.string()),
        v.description('List of IDs of labels applied to this message.'),
      ),
      payload: v.pipe(
        MessagePartSchema,
        v.description('The parsed email structure in the message parts.'),
      ),
      raw: v.pipe(
        v.string(),
        v.description(
          'The entire email message in an RFC 2822 formatted and base64url encoded string. Returned in `messages.get` and `drafts.get` responses when the `format=RAW` parameter is supplied.',
        ),
      ),
      sizeEstimate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Estimated size in bytes of the message.'),
      ),
      snippet: v.pipe(v.string(), v.description('A short part of the message text.')),
      threadId: v.pipe(
        v.string(),
        v.description(
          'The ID of the thread the message belongs to. To add a message or draft to a thread, the following criteria must be met: 1. The requested `threadId` must be specified on the `Message` or `Draft.Message` you supply with your request. 2. The `References` and `In-Reply-To` headers must be set in compliance with the [RFC 2822](https://tools.ietf.org/html/rfc2822) standard. 3. The `Subject` headers must match. ',
        ),
      ),
    }),
  ),
  v.description('An email message.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const DraftSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The immutable ID of the draft.')),
      message: v.pipe(MessageSchema, v.description('The message content of the draft.')),
    }),
  ),
  v.description("A draft email in the user's mailbox."),
)

export type Draft = v.InferOutput<typeof DraftSchema>

export const EnableCseKeyPairRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Requests to turn on a client-side encryption key pair.'),
)

export type EnableCseKeyPairRequest = v.InferOutput<typeof EnableCseKeyPairRequestSchema>

export const FilterActionSchema = v.pipe(
  v.partial(
    v.object({
      addLabelIds: v.pipe(
        v.array(v.string()),
        v.description('List of labels to add to the message.'),
      ),
      forward: v.pipe(
        v.string(),
        v.description('Email address that the message should be forwarded to.'),
      ),
      removeLabelIds: v.pipe(
        v.array(v.string()),
        v.description('List of labels to remove from the message.'),
      ),
    }),
  ),
  v.description('A set of actions to perform on a message.'),
)

export type FilterAction = v.InferOutput<typeof FilterActionSchema>

export const FilterCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      excludeChats: v.pipe(
        v.boolean(),
        v.description('Whether the response should exclude chats.'),
      ),
      from: v.pipe(v.string(), v.description("The sender's display name or email address.")),
      hasAttachment: v.pipe(v.boolean(), v.description('Whether the message has any attachment.')),
      negatedQuery: v.pipe(
        v.string(),
        v.description(
          'Only return messages not matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description(
          'Only return messages matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The size of the entire RFC822 message in bytes, including all headers and attachments.',
        ),
      ),
      sizeComparison: v.pipe(
        v.picklist(['unspecified', 'smaller', 'larger']),
        v.description('How the message size in bytes should be in relation to the size field.'),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          "Case-insensitive phrase found in the message's subject. Trailing and leading whitespace are be trimmed and adjacent spaces are collapsed.",
        ),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'The recipient\'s display name or email address. Includes recipients in the "to", "cc", and "bcc" header fields. You can use simply the local part of the email address. For example, "example" and "example@" both match "example@gmail.com". This field is case-insensitive.',
        ),
      ),
    }),
  ),
  v.description('Message matching criteria.'),
)

export type FilterCriteria = v.InferOutput<typeof FilterCriteriaSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(FilterActionSchema, v.description('Action that the filter performs.')),
      criteria: v.pipe(FilterCriteriaSchema, v.description('Matching criteria for the filter.')),
      id: v.pipe(v.string(), v.description('The server assigned ID of the filter.')),
    }),
  ),
  v.description(
    'Resource definition for Gmail filters. Filters apply to specific messages instead of an entire email thread.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const ForwardingAddressSchema = v.pipe(
  v.partial(
    v.object({
      forwardingEmail: v.pipe(
        v.string(),
        v.description('An email address to which messages can be forwarded.'),
      ),
      verificationStatus: v.pipe(
        v.picklist(['verificationStatusUnspecified', 'accepted', 'pending']),
        v.description(
          'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
        ),
      ),
    }),
  ),
  v.description('Settings for a forwarding address.'),
)

export type ForwardingAddress = v.InferOutput<typeof ForwardingAddressSchema>

export const HistoryLabelAddedSchema = v.partial(
  v.object({
    labelIds: v.pipe(v.array(v.string()), v.description('Label IDs added to the message.')),
    message: MessageSchema,
  }),
)

export type HistoryLabelAdded = v.InferOutput<typeof HistoryLabelAddedSchema>

export const HistoryLabelRemovedSchema = v.partial(
  v.object({
    labelIds: v.pipe(v.array(v.string()), v.description('Label IDs removed from the message.')),
    message: MessageSchema,
  }),
)

export type HistoryLabelRemoved = v.InferOutput<typeof HistoryLabelRemovedSchema>

export const HistoryMessageAddedSchema = v.partial(v.object({ message: MessageSchema }))

export type HistoryMessageAdded = v.InferOutput<typeof HistoryMessageAddedSchema>

export const HistoryMessageDeletedSchema = v.partial(v.object({ message: MessageSchema }))

export type HistoryMessageDeleted = v.InferOutput<typeof HistoryMessageDeletedSchema>

export const HistorySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The mailbox sequence ID.')),
      labelsAdded: v.pipe(
        v.array(HistoryLabelAddedSchema),
        v.description('Labels added to messages in this history record.'),
      ),
      labelsRemoved: v.pipe(
        v.array(HistoryLabelRemovedSchema),
        v.description('Labels removed from messages in this history record.'),
      ),
      messages: v.pipe(
        v.array(MessageSchema),
        v.description(
          'List of messages changed in this history record. The fields for specific change types, such as `messagesAdded` may duplicate messages in this field. We recommend using the specific change-type fields instead of this.',
        ),
      ),
      messagesAdded: v.pipe(
        v.array(HistoryMessageAddedSchema),
        v.description('Messages added to the mailbox in this history record.'),
      ),
      messagesDeleted: v.pipe(
        v.array(HistoryMessageDeletedSchema),
        v.description('Messages deleted (not Trashed) from the mailbox in this history record.'),
      ),
    }),
  ),
  v.description(
    "A record of a change to the user's mailbox. Each history change may affect multiple messages in multiple ways.",
  ),
)

export type History = v.InferOutput<typeof HistorySchema>

export const ImapSettingsSchema = v.pipe(
  v.partial(
    v.object({
      autoExpunge: v.pipe(
        v.boolean(),
        v.description(
          'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
        ),
      ),
      enabled: v.pipe(v.boolean(), v.description('Whether IMAP is enabled for the account.')),
      expungeBehavior: v.pipe(
        v.picklist(['expungeBehaviorUnspecified', 'archive', 'trash', 'deleteForever']),
        v.description(
          'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
        ),
      ),
      maxFolderSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
        ),
      ),
    }),
  ),
  v.description('IMAP settings for an account.'),
)

export type ImapSettings = v.InferOutput<typeof ImapSettingsSchema>

export const LabelColorSchema = v.partial(
  v.object({
    backgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color represented as hex string #RRGGBB (ex #000000). This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
      ),
    ),
    textColor: v.pipe(
      v.string(),
      v.description(
        'The text color of the label, represented as hex string. This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
      ),
    ),
  }),
)

export type LabelColor = v.InferOutput<typeof LabelColorSchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(
        LabelColorSchema,
        v.description(
          'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The immutable ID of the label.')),
      labelListVisibility: v.pipe(
        v.picklist(['labelShow', 'labelShowIfUnread', 'labelHide']),
        v.description('The visibility of the label in the label list in the Gmail web interface.'),
      ),
      messageListVisibility: v.pipe(
        v.picklist(['show', 'hide']),
        v.description(
          'The visibility of messages with this label in the message list in the Gmail web interface.',
        ),
      ),
      messagesTotal: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of messages with the label.'),
      ),
      messagesUnread: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of unread messages with the label.'),
      ),
      name: v.pipe(v.string(), v.description('The display name of the label.')),
      threadsTotal: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of threads with the label.'),
      ),
      threadsUnread: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of unread threads with the label.'),
      ),
      type: v.pipe(
        v.picklist(['system', 'user']),
        v.description(
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
        ),
      ),
    }),
  ),
  v.description(
    "Labels are used to categorize messages and threads within the user's mailbox. The maximum number of labels supported for a user's mailbox is 10,000.",
  ),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const LanguageSettingsSchema = v.pipe(
  v.partial(
    v.object({
      displayLanguage: v.pipe(
        v.string(),
        v.description(
          'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
        ),
      ),
    }),
  ),
  v.description(
    'Language settings for an account. These settings correspond to the "Language settings" feature in the web interface.',
  ),
)

export type LanguageSettings = v.InferOutput<typeof LanguageSettingsSchema>

export const ListCseIdentitiesResponseSchema = v.partial(
  v.object({
    cseIdentities: v.pipe(
      v.array(CseIdentitySchema),
      v.description('One page of the list of CSE identities configured for the user.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Pagination token to be passed to a subsequent ListCseIdentities call in order to retrieve the next page of identities. If this value is not returned or is the empty string, then no further pages remain.',
      ),
    ),
  }),
)

export type ListCseIdentitiesResponse = v.InferOutput<typeof ListCseIdentitiesResponseSchema>

export const ListCseKeyPairsResponseSchema = v.partial(
  v.object({
    cseKeyPairs: v.pipe(
      v.array(CseKeyPairSchema),
      v.description('One page of the list of CSE key pairs installed for the user.'),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Pagination token to be passed to a subsequent ListCseKeyPairs call in order to retrieve the next page of key pairs. If this value is not returned, then no further pages remain.',
      ),
    ),
  }),
)

export type ListCseKeyPairsResponse = v.InferOutput<typeof ListCseKeyPairsResponseSchema>

export const ListDelegatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      delegates: v.pipe(
        v.array(DelegateSchema),
        v.description(
          "List of the user's delegates (with any verification status). If an account doesn't have delegates, this field doesn't appear.",
        ),
      ),
    }),
  ),
  v.description('Response for the ListDelegates method.'),
)

export type ListDelegatesResponse = v.InferOutput<typeof ListDelegatesResponseSchema>

export const ListDraftsResponseSchema = v.partial(
  v.object({
    drafts: v.pipe(
      v.array(DraftSchema),
      v.description(
        'List of drafts. Note that the `Message` property in each `Draft` resource only contains an `id` and a `threadId`. The messages.get method can fetch additional message details.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token to retrieve the next page of results in the list.'),
    ),
    resultSizeEstimate: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Estimated total number of results.'),
    ),
  }),
)

export type ListDraftsResponse = v.InferOutput<typeof ListDraftsResponseSchema>

export const ListFiltersResponseSchema = v.pipe(
  v.partial(
    v.object({ filter: v.pipe(v.array(FilterSchema), v.description("List of a user's filters.")) }),
  ),
  v.description('Response for the ListFilters method.'),
)

export type ListFiltersResponse = v.InferOutput<typeof ListFiltersResponseSchema>

export const ListForwardingAddressesResponseSchema = v.pipe(
  v.partial(
    v.object({
      forwardingAddresses: v.pipe(
        v.array(ForwardingAddressSchema),
        v.description('List of addresses that may be used for forwarding.'),
      ),
    }),
  ),
  v.description('Response for the ListForwardingAddresses method.'),
)

export type ListForwardingAddressesResponse = v.InferOutput<
  typeof ListForwardingAddressesResponseSchema
>

export const ListHistoryResponseSchema = v.partial(
  v.object({
    history: v.pipe(
      v.array(HistorySchema),
      v.description(
        'List of history records. Any `messages` contained in the response will typically only have `id` and `threadId` fields populated.',
      ),
    ),
    historyId: v.pipe(v.string(), v.description("The ID of the mailbox's current history record.")),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Page token to retrieve the next page of results in the list.'),
    ),
  }),
)

export type ListHistoryResponse = v.InferOutput<typeof ListHistoryResponseSchema>

export const ListLabelsResponseSchema = v.partial(
  v.object({
    labels: v.pipe(
      v.array(LabelSchema),
      v.description(
        'List of labels. Note that each label resource only contains an `id`, `name`, `messageListVisibility`, `labelListVisibility`, and `type`. The labels.get method can fetch additional label details.',
      ),
    ),
  }),
)

export type ListLabelsResponse = v.InferOutput<typeof ListLabelsResponseSchema>

export const ListMessagesResponseSchema = v.partial(
  v.object({
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'List of messages. Note that each message resource contains only an `id` and a `threadId`. Additional message details can be fetched using the messages.get method.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token to retrieve the next page of results in the list.'),
    ),
    resultSizeEstimate: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Estimated total number of results.'),
    ),
  }),
)

export type ListMessagesResponse = v.InferOutput<typeof ListMessagesResponseSchema>

export const SmtpMsaSchema = v.pipe(
  v.partial(
    v.object({
      host: v.pipe(v.string(), v.description('The hostname of the SMTP service. Required.')),
      password: v.pipe(
        v.string(),
        v.description(
          'The password that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
        ),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The port of the SMTP service. Required.'),
      ),
      securityMode: v.pipe(
        v.picklist(['securityModeUnspecified', 'none', 'ssl', 'starttls']),
        v.description(
          'The protocol that will be used to secure communication with the SMTP service. Required.',
        ),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'The username that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
        ),
      ),
    }),
  ),
  v.description('Configuration for communication with an SMTP service.'),
)

export type SmtpMsa = v.InferOutput<typeof SmtpMsaSchema>

export const SendAsSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
        ),
      ),
      isDefault: v.pipe(
        v.boolean(),
        v.description(
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
        ),
      ),
      isPrimary: v.pipe(
        v.boolean(),
        v.description(
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
        ),
      ),
      replyToAddress: v.pipe(
        v.string(),
        v.description(
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
        ),
      ),
      sendAsEmail: v.pipe(
        v.string(),
        v.description(
          'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
        ),
      ),
      signature: v.pipe(
        v.string(),
        v.description(
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
        ),
      ),
      smtpMsa: v.pipe(
        SmtpMsaSchema,
        v.description(
          'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
        ),
      ),
      treatAsAlias: v.pipe(
        v.boolean(),
        v.description(
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
        ),
      ),
      verificationStatus: v.pipe(
        v.picklist(['verificationStatusUnspecified', 'accepted', 'pending']),
        v.description(
          'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
        ),
      ),
    }),
  ),
  v.description(
    'Settings associated with a send-as alias, which can be either the primary login address associated with the account or a custom "from" address. Send-as aliases correspond to the "Send Mail As" feature in the web interface.',
  ),
)

export type SendAs = v.InferOutput<typeof SendAsSchema>

export const ListSendAsResponseSchema = v.pipe(
  v.partial(
    v.object({ sendAs: v.pipe(v.array(SendAsSchema), v.description('List of send-as aliases.')) }),
  ),
  v.description('Response for the ListSendAs method.'),
)

export type ListSendAsResponse = v.InferOutput<typeof ListSendAsResponseSchema>

export const SmimeInfoSchema = v.pipe(
  v.partial(
    v.object({
      encryptedKeyPassword: v.pipe(
        v.string(),
        v.description('Encrypted key password, when key is encrypted.'),
      ),
      expiration: v.pipe(
        v.string(),
        v.description('When the certificate expires (in milliseconds since epoch).'),
      ),
      id: v.pipe(v.string(), v.description('The immutable ID for the SmimeInfo.')),
      isDefault: v.pipe(
        v.boolean(),
        v.description("Whether this SmimeInfo is the default one for this user's send-as address."),
      ),
      issuerCn: v.pipe(v.string(), v.description("The S/MIME certificate issuer's common name.")),
      pem: v.pipe(
        v.string(),
        v.description(
          'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
        ),
      ),
      pkcs12: v.pipe(
        v.string(),
        v.description(
          'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
        ),
      ),
    }),
  ),
  v.description('An S/MIME email config.'),
)

export type SmimeInfo = v.InferOutput<typeof SmimeInfoSchema>

export const ListSmimeInfoResponseSchema = v.partial(
  v.object({ smimeInfo: v.pipe(v.array(SmimeInfoSchema), v.description('List of SmimeInfo.')) }),
)

export type ListSmimeInfoResponse = v.InferOutput<typeof ListSmimeInfoResponseSchema>

export const ThreadSchema = v.pipe(
  v.partial(
    v.object({
      historyId: v.pipe(
        v.string(),
        v.description('The ID of the last history record that modified this thread.'),
      ),
      id: v.pipe(v.string(), v.description('The unique ID of the thread.')),
      messages: v.pipe(
        v.array(MessageSchema),
        v.description('The list of messages in the thread.'),
      ),
      snippet: v.pipe(v.string(), v.description('A short part of the message text.')),
    }),
  ),
  v.description('A collection of messages representing a conversation.'),
)

export type Thread = v.InferOutput<typeof ThreadSchema>

export const ListThreadsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description('Page token to retrieve the next page of results in the list.'),
    ),
    resultSizeEstimate: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      v.description('Estimated total number of results.'),
    ),
    threads: v.pipe(
      v.array(ThreadSchema),
      v.description(
        'List of threads. Note that each thread resource does not contain a list of `messages`. The list of `messages` for a given thread can be fetched using the threads.get method.',
      ),
    ),
  }),
)

export type ListThreadsResponse = v.InferOutput<typeof ListThreadsResponseSchema>

export const ModifyMessageRequestSchema = v.partial(
  v.object({
    addLabelIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
      ),
    ),
    removeLabelIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
      ),
    ),
  }),
)

export type ModifyMessageRequest = v.InferOutput<typeof ModifyMessageRequestSchema>

export const ModifyThreadRequestSchema = v.partial(
  v.object({
    addLabelIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
      ),
    ),
    removeLabelIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
      ),
    ),
  }),
)

export type ModifyThreadRequest = v.InferOutput<typeof ModifyThreadRequestSchema>

export const ObliterateCseKeyPairRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request to obliterate a CSE key pair.'),
)

export type ObliterateCseKeyPairRequest = v.InferOutput<typeof ObliterateCseKeyPairRequestSchema>

export const PopSettingsSchema = v.pipe(
  v.partial(
    v.object({
      accessWindow: v.pipe(
        v.picklist(['accessWindowUnspecified', 'disabled', 'fromNowOn', 'allMail']),
        v.description('The range of messages which are accessible via POP.'),
      ),
      disposition: v.pipe(
        v.picklist(['dispositionUnspecified', 'leaveInInbox', 'archive', 'trash', 'markRead']),
        v.description(
          'The action that will be executed on a message after it has been fetched via POP.',
        ),
      ),
    }),
  ),
  v.description('POP settings for an account.'),
)

export type PopSettings = v.InferOutput<typeof PopSettingsSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      emailAddress: v.pipe(v.string(), v.description("The user's email address.")),
      historyId: v.pipe(
        v.string(),
        v.description("The ID of the mailbox's current history record."),
      ),
      messagesTotal: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of messages in the mailbox.'),
      ),
      threadsTotal: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of threads in the mailbox.'),
      ),
    }),
  ),
  v.description('Profile for a Gmail user.'),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const VacationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      enableAutoReply: v.pipe(
        v.boolean(),
        v.description('Flag that controls whether Gmail automatically replies to messages.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
        ),
      ),
      responseBodyHtml: v.pipe(
        v.string(),
        v.description(
          'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
        ),
      ),
      responseBodyPlainText: v.pipe(
        v.string(),
        v.description(
          'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
        ),
      ),
      responseSubject: v.pipe(
        v.string(),
        v.description(
          'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
        ),
      ),
      restrictToContacts: v.pipe(
        v.boolean(),
        v.description(
          "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
        ),
      ),
      restrictToDomain: v.pipe(
        v.boolean(),
        v.description(
          "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
        ),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
        ),
      ),
    }),
  ),
  v.description(
    'Vacation auto-reply settings for an account. These settings correspond to the "Vacation responder" feature in the web interface.',
  ),
)

export type VacationSettings = v.InferOutput<typeof VacationSettingsSchema>

export const WatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      labelFilterAction: v.pipe(
        v.picklist(['include', 'exclude']),
        v.description(
          'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      labelFilterBehavior: v.pipe(
        v.picklist(['include', 'exclude']),
        v.description(
          'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
        ),
      ),
      labelIds: v.pipe(
        v.array(v.string()),
        v.description(
          'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
        ),
      ),
      topicName: v.pipe(
        v.string(),
        v.description(
          'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
        ),
      ),
    }),
  ),
  v.description("Set up or update a new push notification watch on this user's mailbox."),
)

export type WatchRequest = v.InferOutput<typeof WatchRequestSchema>

export const WatchResponseSchema = v.pipe(
  v.partial(
    v.object({
      expiration: v.pipe(
        v.string(),
        v.description(
          'When Gmail will stop sending notifications for mailbox updates (epoch millis). Call `watch` again before this time to renew the watch.',
        ),
      ),
      historyId: v.pipe(
        v.string(),
        v.description("The ID of the mailbox's current history record."),
      ),
    }),
  ),
  v.description('Push notification watch response.'),
)

export type WatchResponse = v.InferOutput<typeof WatchResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeSpamTrash: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      q: v.string(),
    }),
  ),
  response: ListDraftsResponseSchema,
})

export const postGmailV1UsersUserIdDraftsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DraftSchema,
})

export const postGmailV1UsersUserIdDraftsSendHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MessageSchema,
})

export const getGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      format: v.picklist(['minimal', 'full', 'raw', 'metadata']),
    }),
  ),
  response: DraftSchema,
})

export const putGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DraftSchema,
})

export const deleteGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getGmailV1UsersUserIdHistoryHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      historyTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['messageAdded', 'messageDeleted', 'labelAdded', 'labelRemoved'])),
      ),
      labelId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      startHistoryId: v.string(),
    }),
  ),
  response: ListHistoryResponseSchema,
})

export const getGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListLabelsResponseSchema,
})

export const postGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LabelSchema,
  response: LabelSchema,
})

export const getGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LabelSchema,
})

export const putGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LabelSchema,
  response: LabelSchema,
})

export const deleteGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LabelSchema,
  response: LabelSchema,
})

export const getGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeSpamTrash: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      labelIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      q: v.string(),
    }),
  ),
  response: ListMessagesResponseSchema,
})

export const postGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      internalDateSource: v.picklist(['receivedTime', 'dateHeader']),
    }),
  ),
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesBatchDeleteHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchDeleteMessagesRequestSchema,
})

export const postGmailV1UsersUserIdMessagesBatchModifyHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchModifyMessagesRequestSchema,
})

export const postGmailV1UsersUserIdMessagesImportHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      internalDateSource: v.picklist(['receivedTime', 'dateHeader']),
      neverMarkSpam: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      processForCalendar: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesSendHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MessageSchema,
})

export const getGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      format: v.picklist(['minimal', 'full', 'raw', 'metadata']),
      metadataHeaders: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: MessageSchema,
})

export const deleteGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postGmailV1UsersUserIdMessagesIdModifyHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ModifyMessageRequestSchema,
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesIdTrashHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesIdUntrashHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MessageSchema,
})

export const getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), messageId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: MessagePartBodySchema,
})

export const getGmailV1UsersUserIdProfileHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ProfileSchema,
})

export const getGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: AutoForwardingSchema,
})

export const putGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AutoForwardingSchema,
  response: AutoForwardingSchema,
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCseIdentitiesResponseSchema,
})

export const postGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CseIdentitySchema,
  response: CseIdentitySchema,
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: v.object({ userId: v.string(), cseEmailAddress: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CseIdentitySchema,
})

export const deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: v.object({ userId: v.string(), cseEmailAddress: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressHandler = defineHandler({
  param: v.object({ userId: v.string(), emailAddress: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CseIdentitySchema,
  response: CseIdentitySchema,
})

export const getGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListCseKeyPairsResponseSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CseKeyPairSchema,
  response: CseKeyPairSchema,
})

export const getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdHandler = defineHandler({
  param: v.object({ userId: v.string(), keyPairId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: CseKeyPairSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisableHandler = defineHandler({
  param: v.object({ userId: v.string(), keyPairId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DisableCseKeyPairRequestSchema,
  response: CseKeyPairSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnableHandler = defineHandler({
  param: v.object({ userId: v.string(), keyPairId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EnableCseKeyPairRequestSchema,
  response: CseKeyPairSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterateHandler = defineHandler({
  param: v.object({ userId: v.string(), keyPairId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ObliterateCseKeyPairRequestSchema,
})

export const getGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListDelegatesResponseSchema,
})

export const postGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DelegateSchema,
  response: DelegateSchema,
})

export const getGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: v.object({ userId: v.string(), delegateEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DelegateSchema,
})

export const deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: v.object({ userId: v.string(), delegateEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListFiltersResponseSchema,
})

export const postGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FilterSchema,
  response: FilterSchema,
})

export const getGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FilterSchema,
})

export const deleteGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListForwardingAddressesResponseSchema,
})

export const postGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ForwardingAddressSchema,
  response: ForwardingAddressSchema,
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler = defineHandler(
  {
    param: v.object({ userId: v.string(), forwardingEmail: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: ForwardingAddressSchema,
  },
)

export const deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler =
  defineHandler({
    param: v.object({ userId: v.string(), forwardingEmail: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  })

export const getGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ImapSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ImapSettingsSchema,
  response: ImapSettingsSchema,
})

export const getGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LanguageSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LanguageSettingsSchema,
  response: LanguageSettingsSchema,
})

export const getGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PopSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PopSettingsSchema,
  response: PopSettingsSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListSendAsResponseSchema,
})

export const postGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SendAsSchema,
  response: SendAsSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SendAsSchema,
})

export const putGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SendAsSchema,
  response: SendAsSchema,
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const patchGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SendAsSchema,
  response: SendAsSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListSmimeInfoResponseSchema,
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SmimeInfoSchema,
  response: SmimeInfoSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SmimeInfoSchema,
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultHandler =
  defineHandler({
    param: v.object({ userId: v.string(), sendAsEmail: v.string(), id: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyHandler = defineHandler({
  param: v.object({ userId: v.string(), sendAsEmail: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: VacationSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VacationSettingsSchema,
  response: VacationSettingsSchema,
})

export const postGmailV1UsersUserIdStopHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const getGmailV1UsersUserIdThreadsHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeSpamTrash: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      labelIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      q: v.string(),
    }),
  ),
  response: ListThreadsResponseSchema,
})

export const getGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      format: v.picklist(['full', 'metadata', 'minimal']),
      metadataHeaders: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ThreadSchema,
})

export const deleteGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
})

export const postGmailV1UsersUserIdThreadsIdModifyHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ModifyThreadRequestSchema,
  response: ThreadSchema,
})

export const postGmailV1UsersUserIdThreadsIdTrashHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ThreadSchema,
})

export const postGmailV1UsersUserIdThreadsIdUntrashHandler = defineHandler({
  param: v.object({ userId: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ThreadSchema,
})

export const postGmailV1UsersUserIdWatchHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: WatchRequestSchema,
  response: WatchResponseSchema,
})
