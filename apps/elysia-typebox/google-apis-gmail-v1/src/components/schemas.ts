import { t } from 'elysia'

export const AutoForwardingSchema = t.Object(
  {
    disposition: t.Optional(
      t.UnionEnum(['dispositionUnspecified', 'leaveInInbox', 'archive', 'trash', 'markRead'], {
        description: 'The state that a message should be left in after it has been forwarded.',
        default: undefined,
      }),
    ),
    emailAddress: t.Optional(
      t.String({
        description:
          'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({
        description: 'Whether all incoming mail is automatically forwarded to another address.',
      }),
    ),
  },
  { description: 'Auto-forwarding settings for an account.' },
)

export const BatchDeleteMessagesRequestSchema = t.Object({
  ids: t.Optional(t.Array(t.String(), { description: 'The IDs of the messages to delete.' })),
})

export const BatchModifyMessagesRequestSchema = t.Object({
  addLabelIds: t.Optional(
    t.Array(t.String(), { description: 'A list of label IDs to add to messages.' }),
  ),
  ids: t.Optional(
    t.Array(t.String(), {
      description: 'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
    }),
  ),
  removeLabelIds: t.Optional(
    t.Array(t.String(), { description: 'A list of label IDs to remove from messages.' }),
  ),
})

export const SignAndEncryptKeyPairsSchema = t.Object(
  {
    encryptionKeyPairId: t.Optional(
      t.String({ description: 'The ID of the CseKeyPair that encrypts signed outgoing mail.' }),
    ),
    signingKeyPairId: t.Optional(
      t.String({ description: 'The ID of the CseKeyPair that signs outgoing mail.' }),
    ),
  },
  {
    description:
      'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
  },
)

export const CseIdentitySchema = t.Object(
  {
    emailAddress: t.Optional(
      t.String({
        description:
          'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
      }),
    ),
    primaryKeyPairId: t.Optional(
      t.String({ description: 'If a key pair is associated, the ID of the key pair, CseKeyPair.' }),
    ),
    signAndEncryptKeyPairs: t.Optional(SignAndEncryptKeyPairsSchema),
  },
  {
    description:
      'The client-side encryption (CSE) configuration for the email address of an authenticated user. Gmail uses CSE configurations to save drafts of client-side encrypted email messages, and to sign and send encrypted email messages.',
  },
)

export const HardwareKeyMetadataSchema = t.Object(
  { description: t.Optional(t.String({ description: 'Description about the hardware key.' })) },
  { description: 'Metadata for hardware keys.' },
)

export const KaclsKeyMetadataSchema = t.Object(
  {
    kaclsData: t.Optional(
      t.String({
        description:
          'Opaque data generated and used by the key access control list service. Maximum size: 8 KiB.',
      }),
    ),
    kaclsUri: t.Optional(
      t.String({
        description: 'The URI of the key access control list service that manages the private key.',
      }),
    ),
  },
  {
    description:
      'Metadata for private keys managed by an external key access control list service. For details about managing key access, see [Google Workspace CSE API Reference](https://developers.google.com/workspace/cse/reference).',
  },
)

export const CsePrivateKeyMetadataSchema = t.Object(
  {
    hardwareKeyMetadata: t.Optional(HardwareKeyMetadataSchema),
    kaclsKeyMetadata: t.Optional(KaclsKeyMetadataSchema),
    privateKeyMetadataId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The immutable ID for the private key metadata instance.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for a private key instance.' },
)

export const CseKeyPairSchema = t.Object(
  {
    disableTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
        readOnly: true,
      }),
    ),
    enablementState: t.ReadonlyOptional(
      t.UnionEnum(['stateUnspecified', 'enabled', 'disabled'], {
        description: 'Output only. The current state of the key pair.',
        readOnly: true,
        default: undefined,
      }),
    ),
    keyPairId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
        readOnly: true,
      }),
    ),
    pem: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
        readOnly: true,
      }),
    ),
    pkcs7: t.Optional(
      t.String({
        description:
          'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
      }),
    ),
    privateKeyMetadata: t.Optional(
      t.Array(CsePrivateKeyMetadataSchema, {
        description: "Metadata for instances of this key pair's private key.",
      }),
    ),
    subjectEmailAddresses: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. The email address identities that are specified on the leaf certificate.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A client-side encryption S/MIME key pair, which is comprised of a public key, its certificate chain, and metadata for its paired private key. Gmail uses the key pair to complete the following tasks: - Sign outgoing client-side encrypted messages. - Save and reopen drafts of client-side encrypted messages. - Save and reopen sent messages. - Decrypt incoming or archived S/MIME messages.',
  },
)

export const DelegateSchema = t.Object(
  {
    delegateEmail: t.Optional(t.String({ description: 'The email address of the delegate.' })),
    verificationStatus: t.Optional(
      t.UnionEnum(['verificationStatusUnspecified', 'accepted', 'pending', 'rejected', 'expired'], {
        description:
          'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Settings for a delegate. Delegates can read, send, and delete messages, as well as view and add contacts, for the delegator\'s account. See "Set up mail delegation" for more information about delegates.',
  },
)

export const DisableCseKeyPairRequestSchema = t.Object(
  {},
  { description: 'Requests to turn off a client-side encryption key pair.' },
)

export const MessagePartBodySchema = t.Object(
  {
    attachmentId: t.Optional(
      t.String({
        description:
          'When present, contains the ID of an external attachment that can be retrieved in a separate `messages.attachments.get` request. When not present, the entire content of the message part body is contained in the data field.',
      }),
    ),
    data: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The body data of a MIME message part as a base64url encoded string. May be empty for MIME container types that have no message body or when the body data is sent as a separate attachment. An attachment ID is present if the body data is contained in a separate attachment.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of bytes for the message part data (encoding notwithstanding).',
      }),
    ),
  },
  { description: 'The body of a single MIME message part.' },
)

export const MessagePartHeaderSchema = t.Object({
  name: t.Optional(
    t.String({
      description: 'The name of the header before the `:` separator. For example, `To`.',
    }),
  ),
  value: t.Optional(
    t.String({
      description:
        'The value of the header after the `:` separator. For example, `someuser@example.com`.',
    }),
  ),
})

export const MessagePartSchema = t.Recursive((Self) =>
  t.Object(
    {
      body: t.Optional(MessagePartBodySchema),
      filename: t.Optional(
        t.String({
          description:
            'The filename of the attachment. Only present if this message part represents an attachment.',
        }),
      ),
      headers: t.Optional(
        t.Array(MessagePartHeaderSchema, {
          description:
            'List of headers on this message part. For the top-level message part, representing the entire message payload, it will contain the standard RFC 2822 email headers such as `To`, `From`, and `Subject`.',
        }),
      ),
      mimeType: t.Optional(t.String({ description: 'The MIME type of the message part.' })),
      partId: t.Optional(t.String({ description: 'The immutable ID of the message part.' })),
      parts: t.Optional(
        t.Array(Self, {
          description:
            'The child MIME message parts of this part. This only applies to container MIME message parts, for example `multipart/*`. For non- container MIME message part types, such as `text/plain`, this field is empty. For more information, see RFC 1521.',
        }),
      ),
    },
    { description: 'A single MIME message part.' },
  ),
)

export const MessageSchema = t.Object(
  {
    historyId: t.Optional(
      t.String({ description: 'The ID of the last history record that modified this message.' }),
    ),
    id: t.Optional(t.String({ description: 'The immutable ID of the message.' })),
    internalDate: t.Optional(
      t.String({
        description:
          'The internal message creation timestamp (epoch ms), which determines ordering in the inbox. For normal SMTP-received email, this represents the time the message was originally accepted by Google, which is more reliable than the `Date` header. However, for API-migrated mail, it can be configured by client to be based on the `Date` header.',
      }),
    ),
    labelIds: t.Optional(
      t.Array(t.String(), { description: 'List of IDs of labels applied to this message.' }),
    ),
    payload: t.Optional(MessagePartSchema),
    raw: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The entire email message in an RFC 2822 formatted and base64url encoded string. Returned in `messages.get` and `drafts.get` responses when the `format=RAW` parameter is supplied.',
      }),
    ),
    sizeEstimate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Estimated size in bytes of the message.',
      }),
    ),
    snippet: t.Optional(t.String({ description: 'A short part of the message text.' })),
    threadId: t.Optional(
      t.String({
        description:
          'The ID of the thread the message belongs to. To add a message or draft to a thread, the following criteria must be met: 1. The requested `threadId` must be specified on the `Message` or `Draft.Message` you supply with your request. 2. The `References` and `In-Reply-To` headers must be set in compliance with the [RFC 2822](https://tools.ietf.org/html/rfc2822) standard. 3. The `Subject` headers must match. ',
      }),
    ),
  },
  { description: 'An email message.' },
)

export const DraftSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The immutable ID of the draft.' })),
    message: t.Optional(MessageSchema),
  },
  { description: "A draft email in the user's mailbox." },
)

export const EnableCseKeyPairRequestSchema = t.Object(
  {},
  { description: 'Requests to turn on a client-side encryption key pair.' },
)

export const FilterActionSchema = t.Object(
  {
    addLabelIds: t.Optional(
      t.Array(t.String(), { description: 'List of labels to add to the message.' }),
    ),
    forward: t.Optional(
      t.String({ description: 'Email address that the message should be forwarded to.' }),
    ),
    removeLabelIds: t.Optional(
      t.Array(t.String(), { description: 'List of labels to remove from the message.' }),
    ),
  },
  { description: 'A set of actions to perform on a message.' },
)

export const FilterCriteriaSchema = t.Object(
  {
    excludeChats: t.Optional(
      t.Boolean({ description: 'Whether the response should exclude chats.' }),
    ),
    from: t.Optional(t.String({ description: "The sender's display name or email address." })),
    hasAttachment: t.Optional(
      t.Boolean({ description: 'Whether the message has any attachment.' }),
    ),
    negatedQuery: t.Optional(
      t.String({
        description:
          'Only return messages not matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'Only return messages matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The size of the entire RFC822 message in bytes, including all headers and attachments.',
      }),
    ),
    sizeComparison: t.Optional(
      t.UnionEnum(['unspecified', 'smaller', 'larger'], {
        description: 'How the message size in bytes should be in relation to the size field.',
        default: undefined,
      }),
    ),
    subject: t.Optional(
      t.String({
        description:
          "Case-insensitive phrase found in the message's subject. Trailing and leading whitespace are be trimmed and adjacent spaces are collapsed.",
      }),
    ),
    to: t.Optional(
      t.String({
        description:
          'The recipient\'s display name or email address. Includes recipients in the "to", "cc", and "bcc" header fields. You can use simply the local part of the email address. For example, "example" and "example@" both match "example@gmail.com". This field is case-insensitive.',
      }),
    ),
  },
  { description: 'Message matching criteria.' },
)

export const FilterSchema = t.Object(
  {
    action: t.Optional(FilterActionSchema),
    criteria: t.Optional(FilterCriteriaSchema),
    id: t.Optional(t.String({ description: 'The server assigned ID of the filter.' })),
  },
  {
    description:
      'Resource definition for Gmail filters. Filters apply to specific messages instead of an entire email thread.',
  },
)

export const ForwardingAddressSchema = t.Object(
  {
    forwardingEmail: t.Optional(
      t.String({ description: 'An email address to which messages can be forwarded.' }),
    ),
    verificationStatus: t.Optional(
      t.UnionEnum(['verificationStatusUnspecified', 'accepted', 'pending'], {
        description:
          'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
        default: undefined,
      }),
    ),
  },
  { description: 'Settings for a forwarding address.' },
)

export const HistoryLabelAddedSchema = t.Object({
  labelIds: t.Optional(t.Array(t.String(), { description: 'Label IDs added to the message.' })),
  message: t.Optional(MessageSchema),
})

export const HistoryLabelRemovedSchema = t.Object({
  labelIds: t.Optional(t.Array(t.String(), { description: 'Label IDs removed from the message.' })),
  message: t.Optional(MessageSchema),
})

export const HistoryMessageAddedSchema = t.Object({ message: t.Optional(MessageSchema) })

export const HistoryMessageDeletedSchema = t.Object({ message: t.Optional(MessageSchema) })

export const HistorySchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The mailbox sequence ID.' })),
    labelsAdded: t.Optional(
      t.Array(HistoryLabelAddedSchema, {
        description: 'Labels added to messages in this history record.',
      }),
    ),
    labelsRemoved: t.Optional(
      t.Array(HistoryLabelRemovedSchema, {
        description: 'Labels removed from messages in this history record.',
      }),
    ),
    messages: t.Optional(
      t.Array(MessageSchema, {
        description:
          'List of messages changed in this history record. The fields for specific change types, such as `messagesAdded` may duplicate messages in this field. We recommend using the specific change-type fields instead of this.',
      }),
    ),
    messagesAdded: t.Optional(
      t.Array(HistoryMessageAddedSchema, {
        description: 'Messages added to the mailbox in this history record.',
      }),
    ),
    messagesDeleted: t.Optional(
      t.Array(HistoryMessageDeletedSchema, {
        description: 'Messages deleted (not Trashed) from the mailbox in this history record.',
      }),
    ),
  },
  {
    description:
      "A record of a change to the user's mailbox. Each history change may affect multiple messages in multiple ways.",
  },
)

export const ImapSettingsSchema = t.Object(
  {
    autoExpunge: t.Optional(
      t.Boolean({
        description:
          'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Whether IMAP is enabled for the account.' })),
    expungeBehavior: t.Optional(
      t.UnionEnum(['expungeBehaviorUnspecified', 'archive', 'trash', 'deleteForever'], {
        description:
          'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
        default: undefined,
      }),
    ),
    maxFolderSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
      }),
    ),
  },
  { description: 'IMAP settings for an account.' },
)

export const LabelColorSchema = t.Object({
  backgroundColor: t.Optional(
    t.String({
      description:
        'The background color represented as hex string #RRGGBB (ex #000000). This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
    }),
  ),
  textColor: t.Optional(
    t.String({
      description:
        'The text color of the label, represented as hex string. This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
    }),
  ),
})

export const LabelSchema = t.Object(
  {
    color: t.Optional(LabelColorSchema),
    id: t.Optional(t.String({ description: 'The immutable ID of the label.' })),
    labelListVisibility: t.Optional(
      t.UnionEnum(['labelShow', 'labelShowIfUnread', 'labelHide'], {
        description: 'The visibility of the label in the label list in the Gmail web interface.',
        default: undefined,
      }),
    ),
    messageListVisibility: t.Optional(
      t.UnionEnum(['show', 'hide'], {
        description:
          'The visibility of messages with this label in the message list in the Gmail web interface.',
        default: undefined,
      }),
    ),
    messagesTotal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of messages with the label.',
      }),
    ),
    messagesUnread: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of unread messages with the label.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The display name of the label.' })),
    threadsTotal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of threads with the label.',
      }),
    ),
    threadsUnread: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of unread threads with the label.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['system', 'user'], {
        description:
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "Labels are used to categorize messages and threads within the user's mailbox. The maximum number of labels supported for a user's mailbox is 10,000.",
  },
)

export const LanguageSettingsSchema = t.Object(
  {
    displayLanguage: t.Optional(
      t.String({
        description:
          'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
      }),
    ),
  },
  {
    description:
      'Language settings for an account. These settings correspond to the "Language settings" feature in the web interface.',
  },
)

export const ListCseIdentitiesResponseSchema = t.Object({
  cseIdentities: t.Optional(
    t.Array(CseIdentitySchema, {
      description: 'One page of the list of CSE identities configured for the user.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Pagination token to be passed to a subsequent ListCseIdentities call in order to retrieve the next page of identities. If this value is not returned or is the empty string, then no further pages remain.',
    }),
  ),
})

export const ListCseKeyPairsResponseSchema = t.Object({
  cseKeyPairs: t.Optional(
    t.Array(CseKeyPairSchema, {
      description: 'One page of the list of CSE key pairs installed for the user.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Pagination token to be passed to a subsequent ListCseKeyPairs call in order to retrieve the next page of key pairs. If this value is not returned, then no further pages remain.',
    }),
  ),
})

export const ListDelegatesResponseSchema = t.Object(
  {
    delegates: t.Optional(
      t.Array(DelegateSchema, {
        description:
          "List of the user's delegates (with any verification status). If an account doesn't have delegates, this field doesn't appear.",
      }),
    ),
  },
  { description: 'Response for the ListDelegates method.' },
)

export const ListDraftsResponseSchema = t.Object({
  drafts: t.Optional(
    t.Array(DraftSchema, {
      description:
        'List of drafts. Note that the `Message` property in each `Draft` resource only contains an `id` and a `threadId`. The messages.get method can fetch additional message details.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token to retrieve the next page of results in the list.' }),
  ),
  resultSizeEstimate: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Estimated total number of results.',
    }),
  ),
})

export const ListFiltersResponseSchema = t.Object(
  { filter: t.Optional(t.Array(FilterSchema, { description: "List of a user's filters." })) },
  { description: 'Response for the ListFilters method.' },
)

export const ListForwardingAddressesResponseSchema = t.Object(
  {
    forwardingAddresses: t.Optional(
      t.Array(ForwardingAddressSchema, {
        description: 'List of addresses that may be used for forwarding.',
      }),
    ),
  },
  { description: 'Response for the ListForwardingAddresses method.' },
)

export const ListHistoryResponseSchema = t.Object({
  history: t.Optional(
    t.Array(HistorySchema, {
      description:
        'List of history records. Any `messages` contained in the response will typically only have `id` and `threadId` fields populated.',
    }),
  ),
  historyId: t.Optional(
    t.String({ description: "The ID of the mailbox's current history record." }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Page token to retrieve the next page of results in the list.' }),
  ),
})

export const ListLabelsResponseSchema = t.Object({
  labels: t.Optional(
    t.Array(LabelSchema, {
      description:
        'List of labels. Note that each label resource only contains an `id`, `name`, `messageListVisibility`, `labelListVisibility`, and `type`. The labels.get method can fetch additional label details.',
    }),
  ),
})

export const ListMessagesResponseSchema = t.Object({
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'List of messages. Note that each message resource contains only an `id` and a `threadId`. Additional message details can be fetched using the messages.get method.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Token to retrieve the next page of results in the list.' }),
  ),
  resultSizeEstimate: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Estimated total number of results.',
    }),
  ),
})

export const SmtpMsaSchema = t.Object(
  {
    host: t.Optional(t.String({ description: 'The hostname of the SMTP service. Required.' })),
    password: t.Optional(
      t.String({
        description:
          'The password that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port of the SMTP service. Required.',
      }),
    ),
    securityMode: t.Optional(
      t.UnionEnum(['securityModeUnspecified', 'none', 'ssl', 'starttls'], {
        description:
          'The protocol that will be used to secure communication with the SMTP service. Required.',
        default: undefined,
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The username that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
      }),
    ),
  },
  { description: 'Configuration for communication with an SMTP service.' },
)

export const SendAsSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
      }),
    ),
    isDefault: t.Optional(
      t.Boolean({
        description:
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
      }),
    ),
    isPrimary: t.Optional(
      t.Boolean({
        description:
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
      }),
    ),
    replyToAddress: t.Optional(
      t.String({
        description:
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
      }),
    ),
    sendAsEmail: t.Optional(
      t.String({
        description:
          'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
      }),
    ),
    signature: t.Optional(
      t.String({
        description:
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
      }),
    ),
    smtpMsa: t.Optional(SmtpMsaSchema),
    treatAsAlias: t.Optional(
      t.Boolean({
        description:
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
      }),
    ),
    verificationStatus: t.Optional(
      t.UnionEnum(['verificationStatusUnspecified', 'accepted', 'pending'], {
        description:
          'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Settings associated with a send-as alias, which can be either the primary login address associated with the account or a custom "from" address. Send-as aliases correspond to the "Send Mail As" feature in the web interface.',
  },
)

export const ListSendAsResponseSchema = t.Object(
  { sendAs: t.Optional(t.Array(SendAsSchema, { description: 'List of send-as aliases.' })) },
  { description: 'Response for the ListSendAs method.' },
)

export const SmimeInfoSchema = t.Object(
  {
    encryptedKeyPassword: t.Optional(
      t.String({ description: 'Encrypted key password, when key is encrypted.' }),
    ),
    expiration: t.Optional(
      t.String({ description: 'When the certificate expires (in milliseconds since epoch).' }),
    ),
    id: t.Optional(t.String({ description: 'The immutable ID for the SmimeInfo.' })),
    isDefault: t.Optional(
      t.Boolean({
        description: "Whether this SmimeInfo is the default one for this user's send-as address.",
      }),
    ),
    issuerCn: t.Optional(t.String({ description: "The S/MIME certificate issuer's common name." })),
    pem: t.Optional(
      t.String({
        description:
          'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
      }),
    ),
    pkcs12: t.Optional(
      t.String({
        format: 'byte',
        description:
          'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
      }),
    ),
  },
  { description: 'An S/MIME email config.' },
)

export const ListSmimeInfoResponseSchema = t.Object({
  smimeInfo: t.Optional(t.Array(SmimeInfoSchema, { description: 'List of SmimeInfo.' })),
})

export const ThreadSchema = t.Object(
  {
    historyId: t.Optional(
      t.String({ description: 'The ID of the last history record that modified this thread.' }),
    ),
    id: t.Optional(t.String({ description: 'The unique ID of the thread.' })),
    messages: t.Optional(
      t.Array(MessageSchema, { description: 'The list of messages in the thread.' }),
    ),
    snippet: t.Optional(t.String({ description: 'A short part of the message text.' })),
  },
  { description: 'A collection of messages representing a conversation.' },
)

export const ListThreadsResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({ description: 'Page token to retrieve the next page of results in the list.' }),
  ),
  resultSizeEstimate: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Estimated total number of results.',
    }),
  ),
  threads: t.Optional(
    t.Array(ThreadSchema, {
      description:
        'List of threads. Note that each thread resource does not contain a list of `messages`. The list of `messages` for a given thread can be fetched using the threads.get method.',
    }),
  ),
})

export const ModifyMessageRequestSchema = t.Object({
  addLabelIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
    }),
  ),
  removeLabelIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
    }),
  ),
})

export const ModifyThreadRequestSchema = t.Object({
  addLabelIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
    }),
  ),
  removeLabelIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
    }),
  ),
})

export const ObliterateCseKeyPairRequestSchema = t.Object(
  {},
  { description: 'Request to obliterate a CSE key pair.' },
)

export const PopSettingsSchema = t.Object(
  {
    accessWindow: t.Optional(
      t.UnionEnum(['accessWindowUnspecified', 'disabled', 'fromNowOn', 'allMail'], {
        description: 'The range of messages which are accessible via POP.',
        default: undefined,
      }),
    ),
    disposition: t.Optional(
      t.UnionEnum(['dispositionUnspecified', 'leaveInInbox', 'archive', 'trash', 'markRead'], {
        description:
          'The action that will be executed on a message after it has been fetched via POP.',
        default: undefined,
      }),
    ),
  },
  { description: 'POP settings for an account.' },
)

export const ProfileSchema = t.Object(
  {
    emailAddress: t.Optional(t.String({ description: "The user's email address." })),
    historyId: t.Optional(
      t.String({ description: "The ID of the mailbox's current history record." }),
    ),
    messagesTotal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of messages in the mailbox.',
      }),
    ),
    threadsTotal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of threads in the mailbox.',
      }),
    ),
  },
  { description: 'Profile for a Gmail user.' },
)

export const VacationSettingsSchema = t.Object(
  {
    enableAutoReply: t.Optional(
      t.Boolean({
        description: 'Flag that controls whether Gmail automatically replies to messages.',
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      }),
    ),
    responseBodyHtml: t.Optional(
      t.String({
        description:
          'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      }),
    ),
    responseBodyPlainText: t.Optional(
      t.String({
        description:
          'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      }),
    ),
    responseSubject: t.Optional(
      t.String({
        description:
          'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
      }),
    ),
    restrictToContacts: t.Optional(
      t.Boolean({
        description:
          "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
      }),
    ),
    restrictToDomain: t.Optional(
      t.Boolean({
        description:
          "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
      }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      }),
    ),
  },
  {
    description:
      'Vacation auto-reply settings for an account. These settings correspond to the "Vacation responder" feature in the web interface.',
  },
)

export const WatchRequestSchema = t.Object(
  {
    labelFilterAction: t.Optional(
      t.UnionEnum(['include', 'exclude'], {
        description:
          'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
        deprecated: true,
        default: undefined,
      }),
    ),
    labelFilterBehavior: t.Optional(
      t.UnionEnum(['include', 'exclude'], {
        description:
          'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
        default: undefined,
      }),
    ),
    labelIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
      }),
    ),
    topicName: t.Optional(
      t.String({
        description:
          'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
      }),
    ),
  },
  { description: "Set up or update a new push notification watch on this user's mailbox." },
)

export const WatchResponseSchema = t.Object(
  {
    expiration: t.Optional(
      t.String({
        description:
          'When Gmail will stop sending notifications for mailbox updates (epoch millis). Call `watch` again before this time to renew the watch.',
      }),
    ),
    historyId: t.Optional(
      t.String({ description: "The ID of the mailbox's current history record." }),
    ),
  },
  { description: 'Push notification watch response.' },
)
