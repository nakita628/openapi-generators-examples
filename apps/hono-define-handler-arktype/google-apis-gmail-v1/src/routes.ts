import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AutoForwardingSchema = type({
  'disposition?': type(
    "'dispositionUnspecified' | 'leaveInInbox' | 'archive' | 'trash' | 'markRead'",
  ).describe('The state that a message should be left in after it has been forwarded.'),
  'emailAddress?': type('string').describe(
    'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
  ),
  'enabled?': type('boolean').describe(
    'Whether all incoming mail is automatically forwarded to another address.',
  ),
}).describe('Auto-forwarding settings for an account.')

export type AutoForwarding = typeof AutoForwardingSchema.infer

export const BatchDeleteMessagesRequestSchema = type({
  'ids?': type('string[]').describe('The IDs of the messages to delete.'),
})

export type BatchDeleteMessagesRequest = typeof BatchDeleteMessagesRequestSchema.infer

export const BatchModifyMessagesRequestSchema = type({
  'addLabelIds?': type('string[]').describe('A list of label IDs to add to messages.'),
  'ids?': type('string[]').describe(
    'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
  ),
  'removeLabelIds?': type('string[]').describe('A list of label IDs to remove from messages.'),
})

export type BatchModifyMessagesRequest = typeof BatchModifyMessagesRequestSchema.infer

export const SignAndEncryptKeyPairsSchema = type({
  'encryptionKeyPairId?': type('string').describe(
    'The ID of the CseKeyPair that encrypts signed outgoing mail.',
  ),
  'signingKeyPairId?': type('string').describe(
    'The ID of the CseKeyPair that signs outgoing mail.',
  ),
}).describe(
  'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
)

export type SignAndEncryptKeyPairs = typeof SignAndEncryptKeyPairsSchema.infer

export const CseIdentitySchema = type({
  'emailAddress?': type('string').describe(
    'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
  ),
  'primaryKeyPairId?': type('string').describe(
    'If a key pair is associated, the ID of the key pair, CseKeyPair.',
  ),
  'signAndEncryptKeyPairs?': SignAndEncryptKeyPairsSchema.describe(
    'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
  ),
}).describe(
  'The client-side encryption (CSE) configuration for the email address of an authenticated user. Gmail uses CSE configurations to save drafts of client-side encrypted email messages, and to sign and send encrypted email messages.',
)

export type CseIdentity = typeof CseIdentitySchema.infer

export const HardwareKeyMetadataSchema = type({
  'description?': type('string').describe('Description about the hardware key.'),
}).describe('Metadata for hardware keys.')

export type HardwareKeyMetadata = typeof HardwareKeyMetadataSchema.infer

export const KaclsKeyMetadataSchema = type({
  'kaclsData?': type('string').describe(
    'Opaque data generated and used by the key access control list service. Maximum size: 8 KiB.',
  ),
  'kaclsUri?': type('string').describe(
    'The URI of the key access control list service that manages the private key.',
  ),
}).describe(
  'Metadata for private keys managed by an external key access control list service. For details about managing key access, see [Google Workspace CSE API Reference](https://developers.google.com/workspace/cse/reference).',
)

export type KaclsKeyMetadata = typeof KaclsKeyMetadataSchema.infer

export const CsePrivateKeyMetadataSchema = type({
  'hardwareKeyMetadata?': HardwareKeyMetadataSchema.describe('Metadata for hardware keys.'),
  'kaclsKeyMetadata?': KaclsKeyMetadataSchema.describe(
    'Metadata for a private key instance managed by an external key access control list service.',
  ),
  'privateKeyMetadataId?': type('string').describe(
    'Output only. The immutable ID for the private key metadata instance.',
  ),
}).describe('Metadata for a private key instance.')

export type CsePrivateKeyMetadata = typeof CsePrivateKeyMetadataSchema.infer

export const CseKeyPairSchema = type({
  'disableTime?': type('string').describe(
    "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
  ),
  'enablementState?': type("'stateUnspecified' | 'enabled' | 'disabled'").describe(
    'Output only. The current state of the key pair.',
  ),
  'keyPairId?': type('string').describe(
    'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
  ),
  'pem?': type('string').describe(
    'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
  ),
  'pkcs7?': type('string').describe(
    'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
  ),
  'privateKeyMetadata?': type(CsePrivateKeyMetadataSchema)
    .array()
    .describe("Metadata for instances of this key pair's private key."),
  'subjectEmailAddresses?': type('string[]').describe(
    'Output only. The email address identities that are specified on the leaf certificate.',
  ),
}).describe(
  'A client-side encryption S/MIME key pair, which is comprised of a public key, its certificate chain, and metadata for its paired private key. Gmail uses the key pair to complete the following tasks: - Sign outgoing client-side encrypted messages. - Save and reopen drafts of client-side encrypted messages. - Save and reopen sent messages. - Decrypt incoming or archived S/MIME messages.',
)

export type CseKeyPair = typeof CseKeyPairSchema.infer

export const DelegateSchema = type({
  'delegateEmail?': type('string').describe('The email address of the delegate.'),
  'verificationStatus?': type(
    "'verificationStatusUnspecified' | 'accepted' | 'pending' | 'rejected' | 'expired'",
  ).describe(
    'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
  ),
}).describe(
  'Settings for a delegate. Delegates can read, send, and delete messages, as well as view and add contacts, for the delegator\'s account. See "Set up mail delegation" for more information about delegates.',
)

export type Delegate = typeof DelegateSchema.infer

export const DisableCseKeyPairRequestSchema = type({}).describe(
  'Requests to turn off a client-side encryption key pair.',
)

export type DisableCseKeyPairRequest = typeof DisableCseKeyPairRequestSchema.infer

export const MessagePartBodySchema = type({
  'attachmentId?': type('string').describe(
    'When present, contains the ID of an external attachment that can be retrieved in a separate `messages.attachments.get` request. When not present, the entire content of the message part body is contained in the data field.',
  ),
  'data?': type('string').describe(
    'The body data of a MIME message part as a base64url encoded string. May be empty for MIME container types that have no message body or when the body data is sent as a separate attachment. An attachment ID is present if the body data is contained in a separate attachment.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of bytes for the message part data (encoding notwithstanding).',
  ),
}).describe('The body of a single MIME message part.')

export type MessagePartBody = typeof MessagePartBodySchema.infer

export const MessagePartHeaderSchema = type({
  'name?': type('string').describe(
    'The name of the header before the `:` separator. For example, `To`.',
  ),
  'value?': type('string').describe(
    'The value of the header after the `:` separator. For example, `someuser@example.com`.',
  ),
})

export type MessagePartHeader = typeof MessagePartHeaderSchema.infer

export const MessagePartSchema = scope({
  MessagePartBodySchema: MessagePartBodySchema,
  MessagePartHeaderSchema: MessagePartHeaderSchema,
  MessagePartSchema: [
    {
      'body?': [
        'MessagePartBodySchema',
        '@',
        'The message part body for this part, which may be empty for container MIME message parts.',
      ],
      'filename?': [
        'string',
        '@',
        'The filename of the attachment. Only present if this message part represents an attachment.',
      ],
      'headers?': [
        'MessagePartHeaderSchema[]',
        '@',
        'List of headers on this message part. For the top-level message part, representing the entire message payload, it will contain the standard RFC 2822 email headers such as `To`, `From`, and `Subject`.',
      ],
      'mimeType?': ['string', '@', 'The MIME type of the message part.'],
      'partId?': ['string', '@', 'The immutable ID of the message part.'],
      'parts?': [
        'MessagePartSchema[]',
        '@',
        'The child MIME message parts of this part. This only applies to container MIME message parts, for example `multipart/*`. For non- container MIME message part types, such as `text/plain`, this field is empty. For more information, see RFC 1521.',
      ],
    },
    '@',
    'A single MIME message part.',
  ],
}).export().MessagePartSchema

export type MessagePart = typeof MessagePartSchema.infer

export const MessageSchema = type({
  'historyId?': type('string').describe(
    'The ID of the last history record that modified this message.',
  ),
  'id?': type('string').describe('The immutable ID of the message.'),
  'internalDate?': type('string').describe(
    'The internal message creation timestamp (epoch ms), which determines ordering in the inbox. For normal SMTP-received email, this represents the time the message was originally accepted by Google, which is more reliable than the `Date` header. However, for API-migrated mail, it can be configured by client to be based on the `Date` header.',
  ),
  'labelIds?': type('string[]').describe('List of IDs of labels applied to this message.'),
  'payload?': MessagePartSchema.describe('The parsed email structure in the message parts.'),
  'raw?': type('string').describe(
    'The entire email message in an RFC 2822 formatted and base64url encoded string. Returned in `messages.get` and `drafts.get` responses when the `format=RAW` parameter is supplied.',
  ),
  'sizeEstimate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Estimated size in bytes of the message.',
  ),
  'snippet?': type('string').describe('A short part of the message text.'),
  'threadId?': type('string').describe(
    'The ID of the thread the message belongs to. To add a message or draft to a thread, the following criteria must be met: 1. The requested `threadId` must be specified on the `Message` or `Draft.Message` you supply with your request. 2. The `References` and `In-Reply-To` headers must be set in compliance with the [RFC 2822](https://tools.ietf.org/html/rfc2822) standard. 3. The `Subject` headers must match. ',
  ),
}).describe('An email message.')

export type Message = typeof MessageSchema.infer

export const DraftSchema = type({
  'id?': type('string').describe('The immutable ID of the draft.'),
  'message?': MessageSchema.describe('The message content of the draft.'),
}).describe("A draft email in the user's mailbox.")

export type Draft = typeof DraftSchema.infer

export const EnableCseKeyPairRequestSchema = type({}).describe(
  'Requests to turn on a client-side encryption key pair.',
)

export type EnableCseKeyPairRequest = typeof EnableCseKeyPairRequestSchema.infer

export const FilterActionSchema = type({
  'addLabelIds?': type('string[]').describe('List of labels to add to the message.'),
  'forward?': type('string').describe('Email address that the message should be forwarded to.'),
  'removeLabelIds?': type('string[]').describe('List of labels to remove from the message.'),
}).describe('A set of actions to perform on a message.')

export type FilterAction = typeof FilterActionSchema.infer

export const FilterCriteriaSchema = type({
  'excludeChats?': type('boolean').describe('Whether the response should exclude chats.'),
  'from?': type('string').describe("The sender's display name or email address."),
  'hasAttachment?': type('boolean').describe('Whether the message has any attachment.'),
  'negatedQuery?': type('string').describe(
    'Only return messages not matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
  ),
  'query?': type('string').describe(
    'Only return messages matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
  ),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The size of the entire RFC822 message in bytes, including all headers and attachments.',
  ),
  'sizeComparison?': type("'unspecified' | 'smaller' | 'larger'").describe(
    'How the message size in bytes should be in relation to the size field.',
  ),
  'subject?': type('string').describe(
    "Case-insensitive phrase found in the message's subject. Trailing and leading whitespace are be trimmed and adjacent spaces are collapsed.",
  ),
  'to?': type('string').describe(
    'The recipient\'s display name or email address. Includes recipients in the "to", "cc", and "bcc" header fields. You can use simply the local part of the email address. For example, "example" and "example@" both match "example@gmail.com". This field is case-insensitive.',
  ),
}).describe('Message matching criteria.')

export type FilterCriteria = typeof FilterCriteriaSchema.infer

export const FilterSchema = type({
  'action?': FilterActionSchema.describe('Action that the filter performs.'),
  'criteria?': FilterCriteriaSchema.describe('Matching criteria for the filter.'),
  'id?': type('string').describe('The server assigned ID of the filter.'),
}).describe(
  'Resource definition for Gmail filters. Filters apply to specific messages instead of an entire email thread.',
)

export type Filter = typeof FilterSchema.infer

export const ForwardingAddressSchema = type({
  'forwardingEmail?': type('string').describe(
    'An email address to which messages can be forwarded.',
  ),
  'verificationStatus?': type("'verificationStatusUnspecified' | 'accepted' | 'pending'").describe(
    'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
  ),
}).describe('Settings for a forwarding address.')

export type ForwardingAddress = typeof ForwardingAddressSchema.infer

export const HistoryLabelAddedSchema = type({
  'labelIds?': type('string[]').describe('Label IDs added to the message.'),
  'message?': MessageSchema,
})

export type HistoryLabelAdded = typeof HistoryLabelAddedSchema.infer

export const HistoryLabelRemovedSchema = type({
  'labelIds?': type('string[]').describe('Label IDs removed from the message.'),
  'message?': MessageSchema,
})

export type HistoryLabelRemoved = typeof HistoryLabelRemovedSchema.infer

export const HistoryMessageAddedSchema = type({ 'message?': MessageSchema })

export type HistoryMessageAdded = typeof HistoryMessageAddedSchema.infer

export const HistoryMessageDeletedSchema = type({ 'message?': MessageSchema })

export type HistoryMessageDeleted = typeof HistoryMessageDeletedSchema.infer

export const HistorySchema = type({
  'id?': type('string').describe('The mailbox sequence ID.'),
  'labelsAdded?': type(HistoryLabelAddedSchema)
    .array()
    .describe('Labels added to messages in this history record.'),
  'labelsRemoved?': type(HistoryLabelRemovedSchema)
    .array()
    .describe('Labels removed from messages in this history record.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'List of messages changed in this history record. The fields for specific change types, such as `messagesAdded` may duplicate messages in this field. We recommend using the specific change-type fields instead of this.',
    ),
  'messagesAdded?': type(HistoryMessageAddedSchema)
    .array()
    .describe('Messages added to the mailbox in this history record.'),
  'messagesDeleted?': type(HistoryMessageDeletedSchema)
    .array()
    .describe('Messages deleted (not Trashed) from the mailbox in this history record.'),
}).describe(
  "A record of a change to the user's mailbox. Each history change may affect multiple messages in multiple ways.",
)

export type History = typeof HistorySchema.infer

export const ImapSettingsSchema = type({
  'autoExpunge?': type('boolean').describe(
    'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
  ),
  'enabled?': type('boolean').describe('Whether IMAP is enabled for the account.'),
  'expungeBehavior?': type(
    "'expungeBehaviorUnspecified' | 'archive' | 'trash' | 'deleteForever'",
  ).describe(
    'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
  ),
  'maxFolderSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
  ),
}).describe('IMAP settings for an account.')

export type ImapSettings = typeof ImapSettingsSchema.infer

export const LabelColorSchema = type({
  'backgroundColor?': type('string').describe(
    'The background color represented as hex string #RRGGBB (ex #000000). This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
  ),
  'textColor?': type('string').describe(
    'The text color of the label, represented as hex string. This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
  ),
})

export type LabelColor = typeof LabelColorSchema.infer

export const LabelSchema = type({
  'color?': LabelColorSchema.describe(
    'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
  ),
  'id?': type('string').describe('The immutable ID of the label.'),
  'labelListVisibility?': type("'labelShow' | 'labelShowIfUnread' | 'labelHide'").describe(
    'The visibility of the label in the label list in the Gmail web interface.',
  ),
  'messageListVisibility?': type("'show' | 'hide'").describe(
    'The visibility of messages with this label in the message list in the Gmail web interface.',
  ),
  'messagesTotal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of messages with the label.',
  ),
  'messagesUnread?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of unread messages with the label.',
  ),
  'name?': type('string').describe('The display name of the label.'),
  'threadsTotal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of threads with the label.',
  ),
  'threadsUnread?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of unread threads with the label.',
  ),
  'type?': type("'system' | 'user'").describe(
    'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
  ),
}).describe(
  "Labels are used to categorize messages and threads within the user's mailbox. The maximum number of labels supported for a user's mailbox is 10,000.",
)

export type Label = typeof LabelSchema.infer

export const LanguageSettingsSchema = type({
  'displayLanguage?': type('string').describe(
    'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
  ),
}).describe(
  'Language settings for an account. These settings correspond to the "Language settings" feature in the web interface.',
)

export type LanguageSettings = typeof LanguageSettingsSchema.infer

export const ListCseIdentitiesResponseSchema = type({
  'cseIdentities?': type(CseIdentitySchema)
    .array()
    .describe('One page of the list of CSE identities configured for the user.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to be passed to a subsequent ListCseIdentities call in order to retrieve the next page of identities. If this value is not returned or is the empty string, then no further pages remain.',
  ),
})

export type ListCseIdentitiesResponse = typeof ListCseIdentitiesResponseSchema.infer

export const ListCseKeyPairsResponseSchema = type({
  'cseKeyPairs?': type(CseKeyPairSchema)
    .array()
    .describe('One page of the list of CSE key pairs installed for the user.'),
  'nextPageToken?': type('string').describe(
    'Pagination token to be passed to a subsequent ListCseKeyPairs call in order to retrieve the next page of key pairs. If this value is not returned, then no further pages remain.',
  ),
})

export type ListCseKeyPairsResponse = typeof ListCseKeyPairsResponseSchema.infer

export const ListDelegatesResponseSchema = type({
  'delegates?': type(DelegateSchema)
    .array()
    .describe(
      "List of the user's delegates (with any verification status). If an account doesn't have delegates, this field doesn't appear.",
    ),
}).describe('Response for the ListDelegates method.')

export type ListDelegatesResponse = typeof ListDelegatesResponseSchema.infer

export const ListDraftsResponseSchema = type({
  'drafts?': type(DraftSchema)
    .array()
    .describe(
      'List of drafts. Note that the `Message` property in each `Draft` resource only contains an `id` and a `threadId`. The messages.get method can fetch additional message details.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results in the list.',
  ),
  'resultSizeEstimate?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Estimated total number of results.',
  ),
})

export type ListDraftsResponse = typeof ListDraftsResponseSchema.infer

export const ListFiltersResponseSchema = type({
  'filter?': type(FilterSchema).array().describe("List of a user's filters."),
}).describe('Response for the ListFilters method.')

export type ListFiltersResponse = typeof ListFiltersResponseSchema.infer

export const ListForwardingAddressesResponseSchema = type({
  'forwardingAddresses?': type(ForwardingAddressSchema)
    .array()
    .describe('List of addresses that may be used for forwarding.'),
}).describe('Response for the ListForwardingAddresses method.')

export type ListForwardingAddressesResponse = typeof ListForwardingAddressesResponseSchema.infer

export const ListHistoryResponseSchema = type({
  'history?': type(HistorySchema)
    .array()
    .describe(
      'List of history records. Any `messages` contained in the response will typically only have `id` and `threadId` fields populated.',
    ),
  'historyId?': type('string').describe("The ID of the mailbox's current history record."),
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list.',
  ),
})

export type ListHistoryResponse = typeof ListHistoryResponseSchema.infer

export const ListLabelsResponseSchema = type({
  'labels?': type(LabelSchema)
    .array()
    .describe(
      'List of labels. Note that each label resource only contains an `id`, `name`, `messageListVisibility`, `labelListVisibility`, and `type`. The labels.get method can fetch additional label details.',
    ),
})

export type ListLabelsResponse = typeof ListLabelsResponseSchema.infer

export const ListMessagesResponseSchema = type({
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'List of messages. Note that each message resource contains only an `id` and a `threadId`. Additional message details can be fetched using the messages.get method.',
    ),
  'nextPageToken?': type('string').describe(
    'Token to retrieve the next page of results in the list.',
  ),
  'resultSizeEstimate?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Estimated total number of results.',
  ),
})

export type ListMessagesResponse = typeof ListMessagesResponseSchema.infer

export const SmtpMsaSchema = type({
  'host?': type('string').describe('The hostname of the SMTP service. Required.'),
  'password?': type('string').describe(
    'The password that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port of the SMTP service. Required.',
  ),
  'securityMode?': type("'securityModeUnspecified' | 'none' | 'ssl' | 'starttls'").describe(
    'The protocol that will be used to secure communication with the SMTP service. Required.',
  ),
  'username?': type('string').describe(
    'The username that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
  ),
}).describe('Configuration for communication with an SMTP service.')

export type SmtpMsa = typeof SmtpMsaSchema.infer

export const SendAsSchema = type({
  'displayName?': type('string').describe(
    'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
  ),
  'isDefault?': type('boolean').describe(
    'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
  ),
  'isPrimary?': type('boolean').describe(
    'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
  ),
  'replyToAddress?': type('string').describe(
    'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
  ),
  'sendAsEmail?': type('string').describe(
    'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
  ),
  'signature?': type('string').describe(
    'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
  ),
  'smtpMsa?': SmtpMsaSchema.describe(
    'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
  ),
  'treatAsAlias?': type('boolean').describe(
    'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
  ),
  'verificationStatus?': type("'verificationStatusUnspecified' | 'accepted' | 'pending'").describe(
    'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
  ),
}).describe(
  'Settings associated with a send-as alias, which can be either the primary login address associated with the account or a custom "from" address. Send-as aliases correspond to the "Send Mail As" feature in the web interface.',
)

export type SendAs = typeof SendAsSchema.infer

export const ListSendAsResponseSchema = type({
  'sendAs?': type(SendAsSchema).array().describe('List of send-as aliases.'),
}).describe('Response for the ListSendAs method.')

export type ListSendAsResponse = typeof ListSendAsResponseSchema.infer

export const SmimeInfoSchema = type({
  'encryptedKeyPassword?': type('string').describe(
    'Encrypted key password, when key is encrypted.',
  ),
  'expiration?': type('string').describe(
    'When the certificate expires (in milliseconds since epoch).',
  ),
  'id?': type('string').describe('The immutable ID for the SmimeInfo.'),
  'isDefault?': type('boolean').describe(
    "Whether this SmimeInfo is the default one for this user's send-as address.",
  ),
  'issuerCn?': type('string').describe("The S/MIME certificate issuer's common name."),
  'pem?': type('string').describe(
    'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
  ),
  'pkcs12?': type('string').describe(
    'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
  ),
}).describe('An S/MIME email config.')

export type SmimeInfo = typeof SmimeInfoSchema.infer

export const ListSmimeInfoResponseSchema = type({
  'smimeInfo?': type(SmimeInfoSchema).array().describe('List of SmimeInfo.'),
})

export type ListSmimeInfoResponse = typeof ListSmimeInfoResponseSchema.infer

export const ThreadSchema = type({
  'historyId?': type('string').describe(
    'The ID of the last history record that modified this thread.',
  ),
  'id?': type('string').describe('The unique ID of the thread.'),
  'messages?': type(MessageSchema).array().describe('The list of messages in the thread.'),
  'snippet?': type('string').describe('A short part of the message text.'),
}).describe('A collection of messages representing a conversation.')

export type Thread = typeof ThreadSchema.infer

export const ListThreadsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Page token to retrieve the next page of results in the list.',
  ),
  'resultSizeEstimate?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Estimated total number of results.',
  ),
  'threads?': type(ThreadSchema)
    .array()
    .describe(
      'List of threads. Note that each thread resource does not contain a list of `messages`. The list of `messages` for a given thread can be fetched using the threads.get method.',
    ),
})

export type ListThreadsResponse = typeof ListThreadsResponseSchema.infer

export const ModifyMessageRequestSchema = type({
  'addLabelIds?': type('string[]').describe(
    'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
  ),
  'removeLabelIds?': type('string[]').describe(
    'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
  ),
})

export type ModifyMessageRequest = typeof ModifyMessageRequestSchema.infer

export const ModifyThreadRequestSchema = type({
  'addLabelIds?': type('string[]').describe(
    'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
  ),
  'removeLabelIds?': type('string[]').describe(
    'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
  ),
})

export type ModifyThreadRequest = typeof ModifyThreadRequestSchema.infer

export const ObliterateCseKeyPairRequestSchema = type({}).describe(
  'Request to obliterate a CSE key pair.',
)

export type ObliterateCseKeyPairRequest = typeof ObliterateCseKeyPairRequestSchema.infer

export const PopSettingsSchema = type({
  'accessWindow?': type(
    "'accessWindowUnspecified' | 'disabled' | 'fromNowOn' | 'allMail'",
  ).describe('The range of messages which are accessible via POP.'),
  'disposition?': type(
    "'dispositionUnspecified' | 'leaveInInbox' | 'archive' | 'trash' | 'markRead'",
  ).describe('The action that will be executed on a message after it has been fetched via POP.'),
}).describe('POP settings for an account.')

export type PopSettings = typeof PopSettingsSchema.infer

export const ProfileSchema = type({
  'emailAddress?': type('string').describe("The user's email address."),
  'historyId?': type('string').describe("The ID of the mailbox's current history record."),
  'messagesTotal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of messages in the mailbox.',
  ),
  'threadsTotal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of threads in the mailbox.',
  ),
}).describe('Profile for a Gmail user.')

export type Profile = typeof ProfileSchema.infer

export const VacationSettingsSchema = type({
  'enableAutoReply?': type('boolean').describe(
    'Flag that controls whether Gmail automatically replies to messages.',
  ),
  'endTime?': type('string').describe(
    'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
  ),
  'responseBodyHtml?': type('string').describe(
    'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
  ),
  'responseBodyPlainText?': type('string').describe(
    'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
  ),
  'responseSubject?': type('string').describe(
    'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
  ),
  'restrictToContacts?': type('boolean').describe(
    "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
  ),
  'restrictToDomain?': type('boolean').describe(
    "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
  ),
  'startTime?': type('string').describe(
    'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
  ),
}).describe(
  'Vacation auto-reply settings for an account. These settings correspond to the "Vacation responder" feature in the web interface.',
)

export type VacationSettings = typeof VacationSettingsSchema.infer

export const WatchRequestSchema = type({
  'labelFilterAction?': type("'include' | 'exclude'").describe(
    'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
  ),
  'labelFilterBehavior?': type("'include' | 'exclude'").describe(
    'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
  ),
  'labelIds?': type('string[]').describe(
    'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
  ),
  'topicName?': type('string').describe(
    'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
  ),
}).describe("Set up or update a new push notification watch on this user's mailbox.")

export type WatchRequest = typeof WatchRequestSchema.infer

export const WatchResponseSchema = type({
  'expiration?': type('string').describe(
    'When Gmail will stop sending notifications for mailbox updates (epoch millis). Call `watch` again before this time to renew the watch.',
  ),
  'historyId?': type('string').describe("The ID of the mailbox's current history record."),
}).describe('Push notification watch response.')

export type WatchResponse = typeof WatchResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeSpamTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDraftsResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdDraftsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DraftSchema['~standard'] },
})

export const postGmailV1UsersUserIdDraftsSendHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'format?': "'minimal' | 'full' | 'raw' | 'metadata'",
    })['~standard'],
  },
  response: { '~standard': DraftSchema['~standard'] },
})

export const putGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DraftSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getGmailV1UsersUserIdHistoryHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'historyTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'messageAdded' | 'messageDeleted' | 'labelAdded' | 'labelRemoved'").array(),
      ),
      'labelId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'startHistoryId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListHistoryResponseSchema['~standard'] },
})

export const getGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLabelsResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LabelSchema['~standard'] },
  response: { '~standard': LabelSchema['~standard'] },
})

export const getGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LabelSchema['~standard'] },
})

export const putGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LabelSchema['~standard'] },
  response: { '~standard': LabelSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LabelSchema['~standard'] },
  response: { '~standard': LabelSchema['~standard'] },
})

export const getGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeSpamTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'labelIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMessagesResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'internalDateSource?': "'receivedTime' | 'dateHeader'",
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesBatchDeleteHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchDeleteMessagesRequestSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesBatchModifyHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BatchModifyMessagesRequestSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesImportHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'internalDateSource?': "'receivedTime' | 'dateHeader'",
      'neverMarkSpam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'processForCalendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesSendHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'format?': "'minimal' | 'full' | 'raw' | 'metadata'",
      'metadataHeaders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postGmailV1UsersUserIdMessagesIdModifyHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModifyMessageRequestSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesIdTrashHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postGmailV1UsersUserIdMessagesIdUntrashHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', messageId: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessagePartBodySchema['~standard'] },
})

export const getGmailV1UsersUserIdProfileHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProfileSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': AutoForwardingSchema['~standard'] },
})

export const putGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AutoForwardingSchema['~standard'] },
  response: { '~standard': AutoForwardingSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCseIdentitiesResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CseIdentitySchema['~standard'] },
  response: { '~standard': CseIdentitySchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', cseEmailAddress: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CseIdentitySchema['~standard'] },
})

export const deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', cseEmailAddress: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', emailAddress: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CseIdentitySchema['~standard'] },
  response: { '~standard': CseIdentitySchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListCseKeyPairsResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': CseKeyPairSchema['~standard'] },
  response: { '~standard': CseKeyPairSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', keyPairId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': CseKeyPairSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisableHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', keyPairId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DisableCseKeyPairRequestSchema['~standard'] },
  response: { '~standard': CseKeyPairSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnableHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', keyPairId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnableCseKeyPairRequestSchema['~standard'] },
  response: { '~standard': CseKeyPairSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterateHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', keyPairId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ObliterateCseKeyPairRequestSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDelegatesResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DelegateSchema['~standard'] },
  response: { '~standard': DelegateSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', delegateEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DelegateSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', delegateEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListFiltersResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FilterSchema['~standard'] },
  response: { '~standard': FilterSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FilterSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListForwardingAddressesResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ForwardingAddressSchema['~standard'] },
  response: { '~standard': ForwardingAddressSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler = defineHandler(
  {
    param: { '~standard': type({ userId: 'string', forwardingEmail: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': ForwardingAddressSchema['~standard'] },
  },
)

export const deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler =
  defineHandler({
    param: { '~standard': type({ userId: 'string', forwardingEmail: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
  })

export const getGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ImapSettingsSchema['~standard'] },
})

export const putGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ImapSettingsSchema['~standard'] },
  response: { '~standard': ImapSettingsSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LanguageSettingsSchema['~standard'] },
})

export const putGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LanguageSettingsSchema['~standard'] },
  response: { '~standard': LanguageSettingsSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PopSettingsSchema['~standard'] },
})

export const putGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PopSettingsSchema['~standard'] },
  response: { '~standard': PopSettingsSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSendAsResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SendAsSchema['~standard'] },
  response: { '~standard': SendAsSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SendAsSchema['~standard'] },
})

export const putGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SendAsSchema['~standard'] },
  response: { '~standard': SendAsSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const patchGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SendAsSchema['~standard'] },
  response: { '~standard': SendAsSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSmimeInfoResponseSchema['~standard'] },
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SmimeInfoSchema['~standard'] },
  response: { '~standard': SmimeInfoSchema['~standard'] },
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', sendAsEmail: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SmimeInfoSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: {
    '~standard': type({ userId: 'string', sendAsEmail: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultHandler =
  defineHandler({
    param: {
      '~standard': type({ userId: 'string', sendAsEmail: 'string', id: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
  })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', sendAsEmail: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': VacationSettingsSchema['~standard'] },
})

export const putGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': VacationSettingsSchema['~standard'] },
  response: { '~standard': VacationSettingsSchema['~standard'] },
})

export const postGmailV1UsersUserIdStopHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const getGmailV1UsersUserIdThreadsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeSpamTrash?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'labelIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListThreadsResponseSchema['~standard'] },
})

export const getGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'format?': "'full' | 'metadata' | 'minimal'",
      'metadataHeaders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ThreadSchema['~standard'] },
})

export const deleteGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
})

export const postGmailV1UsersUserIdThreadsIdModifyHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ModifyThreadRequestSchema['~standard'] },
  response: { '~standard': ThreadSchema['~standard'] },
})

export const postGmailV1UsersUserIdThreadsIdTrashHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ThreadSchema['~standard'] },
})

export const postGmailV1UsersUserIdThreadsIdUntrashHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ThreadSchema['~standard'] },
})

export const postGmailV1UsersUserIdWatchHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': WatchRequestSchema['~standard'] },
  response: { '~standard': WatchResponseSchema['~standard'] },
})
