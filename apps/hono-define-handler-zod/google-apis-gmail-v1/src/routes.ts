import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AutoForwardingSchema = z
  .object({
    disposition: z
      .enum(['dispositionUnspecified', 'leaveInInbox', 'archive', 'trash', 'markRead'])
      .meta({
        description: 'The state that a message should be left in after it has been forwarded.',
      })
      .exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description:
          'Email address to which all incoming messages are forwarded. This email address must be a verified member of the forwarding addresses.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description: 'Whether all incoming mail is automatically forwarded to another address.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Auto-forwarding settings for an account.' })

export type AutoForwarding = z.infer<typeof AutoForwardingSchema>

export const BatchDeleteMessagesRequestSchema = z.object({
  ids: z
    .array(z.string())
    .meta({ description: 'The IDs of the messages to delete.' })
    .exactOptional(),
})

export type BatchDeleteMessagesRequest = z.infer<typeof BatchDeleteMessagesRequestSchema>

export const BatchModifyMessagesRequestSchema = z.object({
  addLabelIds: z
    .array(z.string())
    .meta({ description: 'A list of label IDs to add to messages.' })
    .exactOptional(),
  ids: z
    .array(z.string())
    .meta({
      description: 'The IDs of the messages to modify. There is a limit of 1000 ids per request.',
    })
    .exactOptional(),
  removeLabelIds: z
    .array(z.string())
    .meta({ description: 'A list of label IDs to remove from messages.' })
    .exactOptional(),
})

export type BatchModifyMessagesRequest = z.infer<typeof BatchModifyMessagesRequestSchema>

export const SignAndEncryptKeyPairsSchema = z
  .object({
    encryptionKeyPairId: z
      .string()
      .meta({ description: 'The ID of the CseKeyPair that encrypts signed outgoing mail.' })
      .exactOptional(),
    signingKeyPairId: z
      .string()
      .meta({ description: 'The ID of the CseKeyPair that signs outgoing mail.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
  })

export type SignAndEncryptKeyPairs = z.infer<typeof SignAndEncryptKeyPairsSchema>

export const CseIdentitySchema = z
  .object({
    emailAddress: z
      .string()
      .meta({
        description:
          'The email address for the sending identity. The email address must be the primary email address of the authenticated user.',
      })
      .exactOptional(),
    primaryKeyPairId: z
      .string()
      .meta({ description: 'If a key pair is associated, the ID of the key pair, CseKeyPair.' })
      .exactOptional(),
    signAndEncryptKeyPairs: SignAndEncryptKeyPairsSchema.meta({
      description:
        'The configuration of a CSE identity that uses different key pairs for signing and encryption.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The client-side encryption (CSE) configuration for the email address of an authenticated user. Gmail uses CSE configurations to save drafts of client-side encrypted email messages, and to sign and send encrypted email messages.',
  })

export type CseIdentity = z.infer<typeof CseIdentitySchema>

export const HardwareKeyMetadataSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description about the hardware key.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for hardware keys.' })

export type HardwareKeyMetadata = z.infer<typeof HardwareKeyMetadataSchema>

export const KaclsKeyMetadataSchema = z
  .object({
    kaclsData: z
      .string()
      .meta({
        description:
          'Opaque data generated and used by the key access control list service. Maximum size: 8 KiB.',
      })
      .exactOptional(),
    kaclsUri: z
      .string()
      .meta({
        description: 'The URI of the key access control list service that manages the private key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for private keys managed by an external key access control list service. For details about managing key access, see [Google Workspace CSE API Reference](https://developers.google.com/workspace/cse/reference).',
  })

export type KaclsKeyMetadata = z.infer<typeof KaclsKeyMetadataSchema>

export const CsePrivateKeyMetadataSchema = z
  .object({
    hardwareKeyMetadata: HardwareKeyMetadataSchema.meta({
      description: 'Metadata for hardware keys.',
    }).exactOptional(),
    kaclsKeyMetadata: KaclsKeyMetadataSchema.meta({
      description:
        'Metadata for a private key instance managed by an external key access control list service.',
    }).exactOptional(),
    privateKeyMetadataId: z
      .string()
      .meta({
        description: 'Output only. The immutable ID for the private key metadata instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a private key instance.' })

export type CsePrivateKeyMetadata = z.infer<typeof CsePrivateKeyMetadataSchema>

export const CseKeyPairSchema = z
  .object({
    disableTime: z
      .string()
      .meta({
        description:
          "Output only. If a key pair is set to `DISABLED`, the time that the key pair's state changed from `ENABLED` to `DISABLED`. This field is present only when the key pair is in state `DISABLED`.",
        readOnly: true,
      })
      .exactOptional(),
    enablementState: z
      .enum(['stateUnspecified', 'enabled', 'disabled'])
      .meta({ description: 'Output only. The current state of the key pair.', readOnly: true })
      .exactOptional(),
    keyPairId: z
      .string()
      .meta({
        description:
          'Output only. The immutable ID for the client-side encryption S/MIME key pair.',
        readOnly: true,
      })
      .exactOptional(),
    pem: z
      .string()
      .meta({
        description:
          'Output only. The public key and its certificate chain, in [PEM](https://en.wikipedia.org/wiki/Privacy-Enhanced_Mail) format.',
        readOnly: true,
      })
      .exactOptional(),
    pkcs7: z
      .string()
      .meta({
        description:
          'Input only. The public key and its certificate chain. The chain must be in [PKCS#7](https://en.wikipedia.org/wiki/PKCS_7) format and use PEM encoding and ASCII armor.',
      })
      .exactOptional(),
    privateKeyMetadata: z
      .array(CsePrivateKeyMetadataSchema)
      .meta({ description: "Metadata for instances of this key pair's private key." })
      .exactOptional(),
    subjectEmailAddresses: z
      .array(z.string())
      .meta({
        description:
          'Output only. The email address identities that are specified on the leaf certificate.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A client-side encryption S/MIME key pair, which is comprised of a public key, its certificate chain, and metadata for its paired private key. Gmail uses the key pair to complete the following tasks: - Sign outgoing client-side encrypted messages. - Save and reopen drafts of client-side encrypted messages. - Save and reopen sent messages. - Decrypt incoming or archived S/MIME messages.',
  })

export type CseKeyPair = z.infer<typeof CseKeyPairSchema>

export const DelegateSchema = z
  .object({
    delegateEmail: z
      .string()
      .meta({ description: 'The email address of the delegate.' })
      .exactOptional(),
    verificationStatus: z
      .enum(['verificationStatusUnspecified', 'accepted', 'pending', 'rejected', 'expired'])
      .meta({
        description:
          'Indicates whether this address has been verified and can act as a delegate for the account. Read-only.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings for a delegate. Delegates can read, send, and delete messages, as well as view and add contacts, for the delegator\'s account. See "Set up mail delegation" for more information about delegates.',
  })

export type Delegate = z.infer<typeof DelegateSchema>

export const DisableCseKeyPairRequestSchema = z
  .object({})
  .meta({ description: 'Requests to turn off a client-side encryption key pair.' })

export type DisableCseKeyPairRequest = z.infer<typeof DisableCseKeyPairRequestSchema>

export const MessagePartBodySchema = z
  .object({
    attachmentId: z
      .string()
      .meta({
        description:
          'When present, contains the ID of an external attachment that can be retrieved in a separate `messages.attachments.get` request. When not present, the entire content of the message part body is contained in the data field.',
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'The body data of a MIME message part as a base64url encoded string. May be empty for MIME container types that have no message body or when the body data is sent as a separate attachment. An attachment ID is present if the body data is contained in a separate attachment.',
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({
        description: 'Number of bytes for the message part data (encoding notwithstanding).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The body of a single MIME message part.' })

export type MessagePartBody = z.infer<typeof MessagePartBodySchema>

export const MessagePartHeaderSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the header before the `:` separator. For example, `To`.' })
    .exactOptional(),
  value: z
    .string()
    .meta({
      description:
        'The value of the header after the `:` separator. For example, `someuser@example.com`.',
    })
    .exactOptional(),
})

export type MessagePartHeader = z.infer<typeof MessagePartHeaderSchema>

type MessagePartType = {
  body?: z.infer<typeof MessagePartBodySchema>
  filename?: string
  headers?: z.infer<typeof MessagePartHeaderSchema>[]
  mimeType?: string
  partId?: string
  parts?: MessagePartType[]
}

export const MessagePartSchema: z.ZodType<MessagePartType> = z
  .object({
    body: MessagePartBodySchema.meta({
      description:
        'The message part body for this part, which may be empty for container MIME message parts.',
    }).exactOptional(),
    filename: z
      .string()
      .meta({
        description:
          'The filename of the attachment. Only present if this message part represents an attachment.',
      })
      .exactOptional(),
    headers: z
      .array(MessagePartHeaderSchema)
      .meta({
        description:
          'List of headers on this message part. For the top-level message part, representing the entire message payload, it will contain the standard RFC 2822 email headers such as `To`, `From`, and `Subject`.',
      })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'The MIME type of the message part.' })
      .exactOptional(),
    partId: z
      .string()
      .meta({ description: 'The immutable ID of the message part.' })
      .exactOptional(),
    parts: z
      .array(z.lazy(() => MessagePartSchema))
      .meta({
        description:
          'The child MIME message parts of this part. This only applies to container MIME message parts, for example `multipart/*`. For non- container MIME message part types, such as `text/plain`, this field is empty. For more information, see RFC 1521.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single MIME message part.' })

export type MessagePart = z.infer<typeof MessagePartSchema>

export const MessageSchema = z
  .object({
    historyId: z
      .string()
      .meta({ description: 'The ID of the last history record that modified this message.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The immutable ID of the message.' }).exactOptional(),
    internalDate: z
      .string()
      .meta({
        description:
          'The internal message creation timestamp (epoch ms), which determines ordering in the inbox. For normal SMTP-received email, this represents the time the message was originally accepted by Google, which is more reliable than the `Date` header. However, for API-migrated mail, it can be configured by client to be based on the `Date` header.',
      })
      .exactOptional(),
    labelIds: z
      .array(z.string())
      .meta({ description: 'List of IDs of labels applied to this message.' })
      .exactOptional(),
    payload: MessagePartSchema.meta({
      description: 'The parsed email structure in the message parts.',
    }).exactOptional(),
    raw: z
      .string()
      .meta({
        description:
          'The entire email message in an RFC 2822 formatted and base64url encoded string. Returned in `messages.get` and `drafts.get` responses when the `format=RAW` parameter is supplied.',
      })
      .exactOptional(),
    sizeEstimate: z
      .int32()
      .meta({ description: 'Estimated size in bytes of the message.' })
      .exactOptional(),
    snippet: z.string().meta({ description: 'A short part of the message text.' }).exactOptional(),
    threadId: z
      .string()
      .meta({
        description:
          'The ID of the thread the message belongs to. To add a message or draft to a thread, the following criteria must be met: 1. The requested `threadId` must be specified on the `Message` or `Draft.Message` you supply with your request. 2. The `References` and `In-Reply-To` headers must be set in compliance with the [RFC 2822](https://tools.ietf.org/html/rfc2822) standard. 3. The `Subject` headers must match. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'An email message.' })

export type Message = z.infer<typeof MessageSchema>

export const DraftSchema = z
  .object({
    id: z.string().meta({ description: 'The immutable ID of the draft.' }).exactOptional(),
    message: MessageSchema.meta({
      description: 'The message content of the draft.',
    }).exactOptional(),
  })
  .meta({ description: "A draft email in the user's mailbox." })

export type Draft = z.infer<typeof DraftSchema>

export const EnableCseKeyPairRequestSchema = z
  .object({})
  .meta({ description: 'Requests to turn on a client-side encryption key pair.' })

export type EnableCseKeyPairRequest = z.infer<typeof EnableCseKeyPairRequestSchema>

export const FilterActionSchema = z
  .object({
    addLabelIds: z
      .array(z.string())
      .meta({ description: 'List of labels to add to the message.' })
      .exactOptional(),
    forward: z
      .string()
      .meta({ description: 'Email address that the message should be forwarded to.' })
      .exactOptional(),
    removeLabelIds: z
      .array(z.string())
      .meta({ description: 'List of labels to remove from the message.' })
      .exactOptional(),
  })
  .meta({ description: 'A set of actions to perform on a message.' })

export type FilterAction = z.infer<typeof FilterActionSchema>

export const FilterCriteriaSchema = z
  .object({
    excludeChats: z
      .boolean()
      .meta({ description: 'Whether the response should exclude chats.' })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: "The sender's display name or email address." })
      .exactOptional(),
    hasAttachment: z
      .boolean()
      .meta({ description: 'Whether the message has any attachment.' })
      .exactOptional(),
    negatedQuery: z
      .string()
      .meta({
        description:
          'Only return messages not matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'Only return messages matching the specified query. Supports the same query format as the Gmail search box. For example, `"from:someuser@example.com rfc822msgid: is:unread"`.',
      })
      .exactOptional(),
    size: z
      .int32()
      .meta({
        description:
          'The size of the entire RFC822 message in bytes, including all headers and attachments.',
      })
      .exactOptional(),
    sizeComparison: z
      .enum(['unspecified', 'smaller', 'larger'])
      .meta({
        description: 'How the message size in bytes should be in relation to the size field.',
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          "Case-insensitive phrase found in the message's subject. Trailing and leading whitespace are be trimmed and adjacent spaces are collapsed.",
      })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description:
          'The recipient\'s display name or email address. Includes recipients in the "to", "cc", and "bcc" header fields. You can use simply the local part of the email address. For example, "example" and "example@" both match "example@gmail.com". This field is case-insensitive.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Message matching criteria.' })

export type FilterCriteria = z.infer<typeof FilterCriteriaSchema>

export const FilterSchema = z
  .object({
    action: FilterActionSchema.meta({
      description: 'Action that the filter performs.',
    }).exactOptional(),
    criteria: FilterCriteriaSchema.meta({
      description: 'Matching criteria for the filter.',
    }).exactOptional(),
    id: z.string().meta({ description: 'The server assigned ID of the filter.' }).exactOptional(),
  })
  .meta({
    description:
      'Resource definition for Gmail filters. Filters apply to specific messages instead of an entire email thread.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const ForwardingAddressSchema = z
  .object({
    forwardingEmail: z
      .string()
      .meta({ description: 'An email address to which messages can be forwarded.' })
      .exactOptional(),
    verificationStatus: z
      .enum(['verificationStatusUnspecified', 'accepted', 'pending'])
      .meta({
        description:
          'Indicates whether this address has been verified and is usable for forwarding. Read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for a forwarding address.' })

export type ForwardingAddress = z.infer<typeof ForwardingAddressSchema>

export const HistoryLabelAddedSchema = z.object({
  labelIds: z
    .array(z.string())
    .meta({ description: 'Label IDs added to the message.' })
    .exactOptional(),
  message: MessageSchema.exactOptional(),
})

export type HistoryLabelAdded = z.infer<typeof HistoryLabelAddedSchema>

export const HistoryLabelRemovedSchema = z.object({
  labelIds: z
    .array(z.string())
    .meta({ description: 'Label IDs removed from the message.' })
    .exactOptional(),
  message: MessageSchema.exactOptional(),
})

export type HistoryLabelRemoved = z.infer<typeof HistoryLabelRemovedSchema>

export const HistoryMessageAddedSchema = z.object({ message: MessageSchema.exactOptional() })

export type HistoryMessageAdded = z.infer<typeof HistoryMessageAddedSchema>

export const HistoryMessageDeletedSchema = z.object({ message: MessageSchema.exactOptional() })

export type HistoryMessageDeleted = z.infer<typeof HistoryMessageDeletedSchema>

export const HistorySchema = z
  .object({
    id: z.string().meta({ description: 'The mailbox sequence ID.' }).exactOptional(),
    labelsAdded: z
      .array(HistoryLabelAddedSchema)
      .meta({ description: 'Labels added to messages in this history record.' })
      .exactOptional(),
    labelsRemoved: z
      .array(HistoryLabelRemovedSchema)
      .meta({ description: 'Labels removed from messages in this history record.' })
      .exactOptional(),
    messages: z
      .array(MessageSchema)
      .meta({
        description:
          'List of messages changed in this history record. The fields for specific change types, such as `messagesAdded` may duplicate messages in this field. We recommend using the specific change-type fields instead of this.',
      })
      .exactOptional(),
    messagesAdded: z
      .array(HistoryMessageAddedSchema)
      .meta({ description: 'Messages added to the mailbox in this history record.' })
      .exactOptional(),
    messagesDeleted: z
      .array(HistoryMessageDeletedSchema)
      .meta({
        description: 'Messages deleted (not Trashed) from the mailbox in this history record.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A record of a change to the user's mailbox. Each history change may affect multiple messages in multiple ways.",
  })

export type History = z.infer<typeof HistorySchema>

export const ImapSettingsSchema = z
  .object({
    autoExpunge: z
      .boolean()
      .meta({
        description:
          'If this value is true, Gmail will immediately expunge a message when it is marked as deleted in IMAP. Otherwise, Gmail will wait for an update from the client before expunging messages marked as deleted.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether IMAP is enabled for the account.' })
      .exactOptional(),
    expungeBehavior: z
      .enum(['expungeBehaviorUnspecified', 'archive', 'trash', 'deleteForever'])
      .meta({
        description:
          'The action that will be executed on a message when it is marked as deleted and expunged from the last visible IMAP folder.',
      })
      .exactOptional(),
    maxFolderSize: z
      .int32()
      .meta({
        description:
          'An optional limit on the number of messages that an IMAP folder may contain. Legal values are 0, 1000, 2000, 5000 or 10000. A value of zero is interpreted to mean that there is no limit.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IMAP settings for an account.' })

export type ImapSettings = z.infer<typeof ImapSettingsSchema>

export const LabelColorSchema = z.object({
  backgroundColor: z
    .string()
    .meta({
      description:
        'The background color represented as hex string #RRGGBB (ex #000000). This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
    })
    .exactOptional(),
  textColor: z
    .string()
    .meta({
      description:
        'The text color of the label, represented as hex string. This field is required in order to set the color of a label. Only the following predefined set of color values are allowed: \\#000000, #434343, #666666, #999999, #cccccc, #efefef, #f3f3f3, #ffffff, \\#fb4c2f, #ffad47, #fad165, #16a766, #43d692, #4a86e8, #a479e2, #f691b3, \\#f6c5be, #ffe6c7, #fef1d1, #b9e4d0, #c6f3de, #c9daf8, #e4d7f5, #fcdee8, \\#efa093, #ffd6a2, #fce8b3, #89d3b2, #a0eac9, #a4c2f4, #d0bcf1, #fbc8d9, \\#e66550, #ffbc6b, #fcda83, #44b984, #68dfa9, #6d9eeb, #b694e8, #f7a7c0, \\#cc3a21, #eaa041, #f2c960, #149e60, #3dc789, #3c78d8, #8e63ce, #e07798, \\#ac2b16, #cf8933, #d5ae49, #0b804b, #2a9c68, #285bac, #653e9b, #b65775, \\#822111, #a46a21, #aa8831, #076239, #1a764d, #1c4587, #41236d, #83334c \\#464646, #e7e7e7, #0d3472, #b6cff5, #0d3b44, #98d7e4, #3d188e, #e3d7ff, \\#711a36, #fbd3e0, #8a1c0a, #f2b2a8, #7a2e0b, #ffc8af, #7a4706, #ffdeb5, \\#594c05, #fbe983, #684e07, #fdedc1, #0b4f30, #b3efd3, #04502e, #a2dcc1, \\#c2c2c2, #4986e7, #2da2bb, #b99aff, #994a64, #f691b2, #ff7537, #ffad46, \\#662e37, #ebdbde, #cca6ac, #094228, #42d692, #16a765',
    })
    .exactOptional(),
})

export type LabelColor = z.infer<typeof LabelColorSchema>

export const LabelSchema = z
  .object({
    color: LabelColorSchema.meta({
      description:
        'The color to assign to the label. Color is only available for labels that have their `type` set to `user`.',
    }).exactOptional(),
    id: z.string().meta({ description: 'The immutable ID of the label.' }).exactOptional(),
    labelListVisibility: z
      .enum(['labelShow', 'labelShowIfUnread', 'labelHide'])
      .meta({
        description: 'The visibility of the label in the label list in the Gmail web interface.',
      })
      .exactOptional(),
    messageListVisibility: z
      .enum(['show', 'hide'])
      .meta({
        description:
          'The visibility of messages with this label in the message list in the Gmail web interface.',
      })
      .exactOptional(),
    messagesTotal: z
      .int32()
      .meta({ description: 'The total number of messages with the label.' })
      .exactOptional(),
    messagesUnread: z
      .int32()
      .meta({ description: 'The number of unread messages with the label.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The display name of the label.' }).exactOptional(),
    threadsTotal: z
      .int32()
      .meta({ description: 'The total number of threads with the label.' })
      .exactOptional(),
    threadsUnread: z
      .int32()
      .meta({ description: 'The number of unread threads with the label.' })
      .exactOptional(),
    type: z
      .enum(['system', 'user'])
      .meta({
        description:
          'The owner type for the label. User labels are created by the user and can be modified and deleted by the user and can be applied to any message or thread. System labels are internally created and cannot be added, modified, or deleted. System labels may be able to be applied to or removed from messages and threads under some circumstances but this is not guaranteed. For example, users can apply and remove the `INBOX` and `UNREAD` labels from messages and threads, but cannot apply or remove the `DRAFTS` or `SENT` labels from messages or threads.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Labels are used to categorize messages and threads within the user's mailbox. The maximum number of labels supported for a user's mailbox is 10,000.",
  })

export type Label = z.infer<typeof LabelSchema>

export const LanguageSettingsSchema = z
  .object({
    displayLanguage: z
      .string()
      .meta({
        description:
          'The language to display Gmail in, formatted as an RFC 3066 Language Tag (for example `en-GB`, `fr` or `ja` for British English, French, or Japanese respectively). The set of languages supported by Gmail evolves over time, so please refer to the "Language" dropdown in the Gmail settings for all available options, as described in the language settings help article. A table of sample values is also provided in the Managing Language Settings guide Not all Gmail clients can display the same set of languages. In the case that a user\'s display language is not available for use on a particular client, said client automatically chooses to display in the closest supported variant (or a reasonable default).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Language settings for an account. These settings correspond to the "Language settings" feature in the web interface.',
  })

export type LanguageSettings = z.infer<typeof LanguageSettingsSchema>

export const ListCseIdentitiesResponseSchema = z.object({
  cseIdentities: z
    .array(CseIdentitySchema)
    .meta({ description: 'One page of the list of CSE identities configured for the user.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Pagination token to be passed to a subsequent ListCseIdentities call in order to retrieve the next page of identities. If this value is not returned or is the empty string, then no further pages remain.',
    })
    .exactOptional(),
})

export type ListCseIdentitiesResponse = z.infer<typeof ListCseIdentitiesResponseSchema>

export const ListCseKeyPairsResponseSchema = z.object({
  cseKeyPairs: z
    .array(CseKeyPairSchema)
    .meta({ description: 'One page of the list of CSE key pairs installed for the user.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Pagination token to be passed to a subsequent ListCseKeyPairs call in order to retrieve the next page of key pairs. If this value is not returned, then no further pages remain.',
    })
    .exactOptional(),
})

export type ListCseKeyPairsResponse = z.infer<typeof ListCseKeyPairsResponseSchema>

export const ListDelegatesResponseSchema = z
  .object({
    delegates: z
      .array(DelegateSchema)
      .meta({
        description:
          "List of the user's delegates (with any verification status). If an account doesn't have delegates, this field doesn't appear.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for the ListDelegates method.' })

export type ListDelegatesResponse = z.infer<typeof ListDelegatesResponseSchema>

export const ListDraftsResponseSchema = z.object({
  drafts: z
    .array(DraftSchema)
    .meta({
      description:
        'List of drafts. Note that the `Message` property in each `Draft` resource only contains an `id` and a `threadId`. The messages.get method can fetch additional message details.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token to retrieve the next page of results in the list.' })
    .exactOptional(),
  resultSizeEstimate: z
    .uint32()
    .meta({ description: 'Estimated total number of results.' })
    .exactOptional(),
})

export type ListDraftsResponse = z.infer<typeof ListDraftsResponseSchema>

export const ListFiltersResponseSchema = z
  .object({
    filter: z
      .array(FilterSchema)
      .meta({ description: "List of a user's filters." })
      .exactOptional(),
  })
  .meta({ description: 'Response for the ListFilters method.' })

export type ListFiltersResponse = z.infer<typeof ListFiltersResponseSchema>

export const ListForwardingAddressesResponseSchema = z
  .object({
    forwardingAddresses: z
      .array(ForwardingAddressSchema)
      .meta({ description: 'List of addresses that may be used for forwarding.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for the ListForwardingAddresses method.' })

export type ListForwardingAddressesResponse = z.infer<typeof ListForwardingAddressesResponseSchema>

export const ListHistoryResponseSchema = z.object({
  history: z
    .array(HistorySchema)
    .meta({
      description:
        'List of history records. Any `messages` contained in the response will typically only have `id` and `threadId` fields populated.',
    })
    .exactOptional(),
  historyId: z
    .string()
    .meta({ description: "The ID of the mailbox's current history record." })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Page token to retrieve the next page of results in the list.' })
    .exactOptional(),
})

export type ListHistoryResponse = z.infer<typeof ListHistoryResponseSchema>

export const ListLabelsResponseSchema = z.object({
  labels: z
    .array(LabelSchema)
    .meta({
      description:
        'List of labels. Note that each label resource only contains an `id`, `name`, `messageListVisibility`, `labelListVisibility`, and `type`. The labels.get method can fetch additional label details.',
    })
    .exactOptional(),
})

export type ListLabelsResponse = z.infer<typeof ListLabelsResponseSchema>

export const ListMessagesResponseSchema = z.object({
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'List of messages. Note that each message resource contains only an `id` and a `threadId`. Additional message details can be fetched using the messages.get method.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token to retrieve the next page of results in the list.' })
    .exactOptional(),
  resultSizeEstimate: z
    .uint32()
    .meta({ description: 'Estimated total number of results.' })
    .exactOptional(),
})

export type ListMessagesResponse = z.infer<typeof ListMessagesResponseSchema>

export const SmtpMsaSchema = z
  .object({
    host: z
      .string()
      .meta({ description: 'The hostname of the SMTP service. Required.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'The port of the SMTP service. Required.' })
      .exactOptional(),
    securityMode: z
      .enum(['securityModeUnspecified', 'none', 'ssl', 'starttls'])
      .meta({
        description:
          'The protocol that will be used to secure communication with the SMTP service. Required.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'The username that will be used for authentication with the SMTP service. This is a write-only field that can be specified in requests to create or update SendAs settings; it is never populated in responses.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for communication with an SMTP service.' })

export type SmtpMsa = z.infer<typeof SmtpMsaSchema>

export const SendAsSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'A name that appears in the "From:" header for mail sent using this alias. For custom "from" addresses, when this is empty, Gmail will populate the "From:" header with the name that is used for the primary address associated with the account. If the admin has disabled the ability for users to update their name format, requests to update this field for the primary login will silently fail.',
      })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description:
          'Whether this address is selected as the default "From:" address in situations such as composing a new message or sending a vacation auto-reply. Every Gmail account has exactly one default send-as address, so the only legal value that clients may write to this field is `true`. Changing this from `false` to `true` for an address will result in this field becoming `false` for the other previous default address.',
      })
      .exactOptional(),
    isPrimary: z
      .boolean()
      .meta({
        description:
          'Whether this address is the primary address used to login to the account. Every Gmail account has exactly one primary address, and it cannot be deleted from the collection of send-as aliases. This field is read-only.',
      })
      .exactOptional(),
    replyToAddress: z
      .string()
      .meta({
        description:
          'An optional email address that is included in a "Reply-To:" header for mail sent using this alias. If this is empty, Gmail will not generate a "Reply-To:" header.',
      })
      .exactOptional(),
    sendAsEmail: z
      .string()
      .meta({
        description:
          'The email address that appears in the "From:" header for mail sent using this alias. This is read-only for all operations except create.',
      })
      .exactOptional(),
    signature: z
      .string()
      .meta({
        description:
          'An optional HTML signature that is included in messages composed with this alias in the Gmail web UI. This signature is added to new emails only.',
      })
      .exactOptional(),
    smtpMsa: SmtpMsaSchema.meta({
      description:
        'An optional SMTP service that will be used as an outbound relay for mail sent using this alias. If this is empty, outbound mail will be sent directly from Gmail\'s servers to the destination SMTP service. This setting only applies to custom "from" aliases.',
    }).exactOptional(),
    treatAsAlias: z
      .boolean()
      .meta({
        description:
          'Whether Gmail should treat this address as an alias for the user\'s primary email address. This setting only applies to custom "from" aliases.',
      })
      .exactOptional(),
    verificationStatus: z
      .enum(['verificationStatusUnspecified', 'accepted', 'pending'])
      .meta({
        description:
          'Indicates whether this address has been verified for use as a send-as alias. Read-only. This setting only applies to custom "from" aliases.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings associated with a send-as alias, which can be either the primary login address associated with the account or a custom "from" address. Send-as aliases correspond to the "Send Mail As" feature in the web interface.',
  })

export type SendAs = z.infer<typeof SendAsSchema>

export const ListSendAsResponseSchema = z
  .object({
    sendAs: z.array(SendAsSchema).meta({ description: 'List of send-as aliases.' }).exactOptional(),
  })
  .meta({ description: 'Response for the ListSendAs method.' })

export type ListSendAsResponse = z.infer<typeof ListSendAsResponseSchema>

export const SmimeInfoSchema = z
  .object({
    encryptedKeyPassword: z
      .string()
      .meta({ description: 'Encrypted key password, when key is encrypted.' })
      .exactOptional(),
    expiration: z
      .string()
      .meta({ description: 'When the certificate expires (in milliseconds since epoch).' })
      .exactOptional(),
    id: z.string().meta({ description: 'The immutable ID for the SmimeInfo.' }).exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description: "Whether this SmimeInfo is the default one for this user's send-as address.",
      })
      .exactOptional(),
    issuerCn: z
      .string()
      .meta({ description: "The S/MIME certificate issuer's common name." })
      .exactOptional(),
    pem: z
      .string()
      .meta({
        description:
          'PEM formatted X509 concatenated certificate string (standard base64 encoding). Format used for returning key, which includes public key as well as certificate chain (not private key).',
      })
      .exactOptional(),
    pkcs12: z
      .string()
      .meta({
        description:
          'PKCS#12 format containing a single private/public key pair and certificate chain. This format is only accepted from client for creating a new SmimeInfo and is never returned, because the private key is not intended to be exported. PKCS#12 may be encrypted, in which case encryptedKeyPassword should be set appropriately.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An S/MIME email config.' })

export type SmimeInfo = z.infer<typeof SmimeInfoSchema>

export const ListSmimeInfoResponseSchema = z.object({
  smimeInfo: z.array(SmimeInfoSchema).meta({ description: 'List of SmimeInfo.' }).exactOptional(),
})

export type ListSmimeInfoResponse = z.infer<typeof ListSmimeInfoResponseSchema>

export const ThreadSchema = z
  .object({
    historyId: z
      .string()
      .meta({ description: 'The ID of the last history record that modified this thread.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique ID of the thread.' }).exactOptional(),
    messages: z
      .array(MessageSchema)
      .meta({ description: 'The list of messages in the thread.' })
      .exactOptional(),
    snippet: z.string().meta({ description: 'A short part of the message text.' }).exactOptional(),
  })
  .meta({ description: 'A collection of messages representing a conversation.' })

export type Thread = z.infer<typeof ThreadSchema>

export const ListThreadsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({ description: 'Page token to retrieve the next page of results in the list.' })
    .exactOptional(),
  resultSizeEstimate: z
    .uint32()
    .meta({ description: 'Estimated total number of results.' })
    .exactOptional(),
  threads: z
    .array(ThreadSchema)
    .meta({
      description:
        'List of threads. Note that each thread resource does not contain a list of `messages`. The list of `messages` for a given thread can be fetched using the threads.get method.',
    })
    .exactOptional(),
})

export type ListThreadsResponse = z.infer<typeof ListThreadsResponseSchema>

export const ModifyMessageRequestSchema = z.object({
  addLabelIds: z
    .array(z.string())
    .meta({
      description:
        'A list of IDs of labels to add to this message. You can add up to 100 labels with each update.',
    })
    .exactOptional(),
  removeLabelIds: z
    .array(z.string())
    .meta({
      description:
        'A list IDs of labels to remove from this message. You can remove up to 100 labels with each update.',
    })
    .exactOptional(),
})

export type ModifyMessageRequest = z.infer<typeof ModifyMessageRequestSchema>

export const ModifyThreadRequestSchema = z.object({
  addLabelIds: z
    .array(z.string())
    .meta({
      description:
        'A list of IDs of labels to add to this thread. You can add up to 100 labels with each update.',
    })
    .exactOptional(),
  removeLabelIds: z
    .array(z.string())
    .meta({
      description:
        'A list of IDs of labels to remove from this thread. You can remove up to 100 labels with each update.',
    })
    .exactOptional(),
})

export type ModifyThreadRequest = z.infer<typeof ModifyThreadRequestSchema>

export const ObliterateCseKeyPairRequestSchema = z
  .object({})
  .meta({ description: 'Request to obliterate a CSE key pair.' })

export type ObliterateCseKeyPairRequest = z.infer<typeof ObliterateCseKeyPairRequestSchema>

export const PopSettingsSchema = z
  .object({
    accessWindow: z
      .enum(['accessWindowUnspecified', 'disabled', 'fromNowOn', 'allMail'])
      .meta({ description: 'The range of messages which are accessible via POP.' })
      .exactOptional(),
    disposition: z
      .enum(['dispositionUnspecified', 'leaveInInbox', 'archive', 'trash', 'markRead'])
      .meta({
        description:
          'The action that will be executed on a message after it has been fetched via POP.',
      })
      .exactOptional(),
  })
  .meta({ description: 'POP settings for an account.' })

export type PopSettings = z.infer<typeof PopSettingsSchema>

export const ProfileSchema = z
  .object({
    emailAddress: z.string().meta({ description: "The user's email address." }).exactOptional(),
    historyId: z
      .string()
      .meta({ description: "The ID of the mailbox's current history record." })
      .exactOptional(),
    messagesTotal: z
      .int32()
      .meta({ description: 'The total number of messages in the mailbox.' })
      .exactOptional(),
    threadsTotal: z
      .int32()
      .meta({ description: 'The total number of threads in the mailbox.' })
      .exactOptional(),
  })
  .meta({ description: 'Profile for a Gmail user.' })

export type Profile = z.infer<typeof ProfileSchema>

export const VacationSettingsSchema = z
  .object({
    enableAutoReply: z
      .boolean()
      .meta({ description: 'Flag that controls whether Gmail automatically replies to messages.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'An optional end time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives before the end time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      })
      .exactOptional(),
    responseBodyHtml: z
      .string()
      .meta({
        description:
          'Response body in HTML format. Gmail will sanitize the HTML before storing it. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      })
      .exactOptional(),
    responseBodyPlainText: z
      .string()
      .meta({
        description:
          'Response body in plain text format. If both `response_body_plain_text` and `response_body_html` are specified, `response_body_html` will be used.',
      })
      .exactOptional(),
    responseSubject: z
      .string()
      .meta({
        description:
          'Optional text to prepend to the subject line in vacation responses. In order to enable auto-replies, either the response subject or the response body must be nonempty.',
      })
      .exactOptional(),
    restrictToContacts: z
      .boolean()
      .meta({
        description:
          "Flag that determines whether responses are sent to recipients who are not in the user's list of contacts.",
      })
      .exactOptional(),
    restrictToDomain: z
      .boolean()
      .meta({
        description:
          "Flag that determines whether responses are sent to recipients who are outside of the user's domain. This feature is only available for Google Workspace users.",
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'An optional start time for sending auto-replies (epoch ms). When this is specified, Gmail will automatically reply only to messages that it receives after the start time. If both `startTime` and `endTime` are specified, `startTime` must precede `endTime`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Vacation auto-reply settings for an account. These settings correspond to the "Vacation responder" feature in the web interface.',
  })

export type VacationSettings = z.infer<typeof VacationSettingsSchema>

export const WatchRequestSchema = z
  .object({
    labelFilterAction: z
      .enum(['include', 'exclude'])
      .meta({
        description:
          'Filtering behavior of `labelIds list` specified. This field is deprecated because it caused incorrect behavior in some cases; use `label_filter_behavior` instead.',
        deprecated: true,
      })
      .exactOptional(),
    labelFilterBehavior: z
      .enum(['include', 'exclude'])
      .meta({
        description:
          'Filtering behavior of `labelIds list` specified. This field replaces `label_filter_action`; if set, `label_filter_action` is ignored.',
      })
      .exactOptional(),
    labelIds: z
      .array(z.string())
      .meta({
        description:
          'List of label_ids to restrict notifications about. By default, if unspecified, all changes are pushed out. If specified then dictates which labels are required for a push notification to be generated.',
      })
      .exactOptional(),
    topicName: z
      .string()
      .meta({
        description:
          'A fully qualified Google Cloud Pub/Sub API topic name to publish the events to. This topic name **must** already exist in Cloud Pub/Sub and you **must** have already granted gmail "publish" permission on it. For example, "projects/my-project-identifier/topics/my-topic-name" (using the Cloud Pub/Sub "v1" topic naming format). Note that the "my-project-identifier" portion must exactly match your Google developer project id (the one executing this watch request).',
      })
      .exactOptional(),
  })
  .meta({ description: "Set up or update a new push notification watch on this user's mailbox." })

export type WatchRequest = z.infer<typeof WatchRequestSchema>

export const WatchResponseSchema = z
  .object({
    expiration: z
      .string()
      .meta({
        description:
          'When Gmail will stop sending notifications for mailbox updates (epoch millis). Call `watch` again before this time to renew the watch.',
      })
      .exactOptional(),
    historyId: z
      .string()
      .meta({ description: "The ID of the mailbox's current history record." })
      .exactOptional(),
  })
  .meta({ description: 'Push notification watch response.' })

export type WatchResponse = z.infer<typeof WatchResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeSpamTrash: z.stringbool().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: ListDraftsResponseSchema,
})

export const postGmailV1UsersUserIdDraftsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DraftSchema,
})

export const postGmailV1UsersUserIdDraftsSendHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MessageSchema,
})

export const getGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    format: z.enum(['minimal', 'full', 'raw', 'metadata']).exactOptional(),
  }),
  response: DraftSchema,
})

export const putGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DraftSchema,
})

export const deleteGmailV1UsersUserIdDraftsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getGmailV1UsersUserIdHistoryHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    historyTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['messageAdded', 'messageDeleted', 'labelAdded', 'labelRemoved'])),
      )
      .exactOptional(),
    labelId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    startHistoryId: z.string().exactOptional(),
  }),
  response: ListHistoryResponseSchema,
})

export const getGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListLabelsResponseSchema,
})

export const postGmailV1UsersUserIdLabelsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LabelSchema,
  response: LabelSchema,
})

export const getGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LabelSchema,
})

export const putGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LabelSchema,
  response: LabelSchema,
})

export const deleteGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchGmailV1UsersUserIdLabelsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LabelSchema,
  response: LabelSchema,
})

export const getGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeSpamTrash: z.stringbool().exactOptional(),
    labelIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: ListMessagesResponseSchema,
})

export const postGmailV1UsersUserIdMessagesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    deleted: z.stringbool().exactOptional(),
    internalDateSource: z.enum(['receivedTime', 'dateHeader']).exactOptional(),
  }),
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesBatchDeleteHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchDeleteMessagesRequestSchema,
})

export const postGmailV1UsersUserIdMessagesBatchModifyHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchModifyMessagesRequestSchema,
})

export const postGmailV1UsersUserIdMessagesImportHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    deleted: z.stringbool().exactOptional(),
    internalDateSource: z.enum(['receivedTime', 'dateHeader']).exactOptional(),
    neverMarkSpam: z.stringbool().exactOptional(),
    processForCalendar: z.stringbool().exactOptional(),
  }),
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesSendHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MessageSchema,
})

export const getGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    format: z.enum(['minimal', 'full', 'raw', 'metadata']).exactOptional(),
    metadataHeaders: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: MessageSchema,
})

export const deleteGmailV1UsersUserIdMessagesIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGmailV1UsersUserIdMessagesIdModifyHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModifyMessageRequestSchema,
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesIdTrashHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MessageSchema,
})

export const postGmailV1UsersUserIdMessagesIdUntrashHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MessageSchema,
})

export const getGmailV1UsersUserIdMessagesMessageIdAttachmentsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), messageId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: MessagePartBodySchema,
})

export const getGmailV1UsersUserIdProfileHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ProfileSchema,
})

export const getGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: AutoForwardingSchema,
})

export const putGmailV1UsersUserIdSettingsAutoForwardingHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AutoForwardingSchema,
  response: AutoForwardingSchema,
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCseIdentitiesResponseSchema,
})

export const postGmailV1UsersUserIdSettingsCseIdentitiesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CseIdentitySchema,
  response: CseIdentitySchema,
})

export const getGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: z.object({ userId: z.string(), cseEmailAddress: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CseIdentitySchema,
})

export const deleteGmailV1UsersUserIdSettingsCseIdentitiesCseEmailAddressHandler = defineHandler({
  param: z.object({ userId: z.string(), cseEmailAddress: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchGmailV1UsersUserIdSettingsCseIdentitiesEmailAddressHandler = defineHandler({
  param: z.object({ userId: z.string(), emailAddress: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CseIdentitySchema,
  response: CseIdentitySchema,
})

export const getGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListCseKeyPairsResponseSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CseKeyPairSchema,
  response: CseKeyPairSchema,
})

export const getGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdHandler = defineHandler({
  param: z.object({ userId: z.string(), keyPairId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: CseKeyPairSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdDisableHandler = defineHandler({
  param: z.object({ userId: z.string(), keyPairId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DisableCseKeyPairRequestSchema,
  response: CseKeyPairSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdEnableHandler = defineHandler({
  param: z.object({ userId: z.string(), keyPairId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EnableCseKeyPairRequestSchema,
  response: CseKeyPairSchema,
})

export const postGmailV1UsersUserIdSettingsCseKeypairsKeyPairIdObliterateHandler = defineHandler({
  param: z.object({ userId: z.string(), keyPairId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ObliterateCseKeyPairRequestSchema,
})

export const getGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListDelegatesResponseSchema,
})

export const postGmailV1UsersUserIdSettingsDelegatesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DelegateSchema,
  response: DelegateSchema,
})

export const getGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: z.object({ userId: z.string(), delegateEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DelegateSchema,
})

export const deleteGmailV1UsersUserIdSettingsDelegatesDelegateEmailHandler = defineHandler({
  param: z.object({ userId: z.string(), delegateEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListFiltersResponseSchema,
})

export const postGmailV1UsersUserIdSettingsFiltersHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: FilterSchema,
  response: FilterSchema,
})

export const getGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: FilterSchema,
})

export const deleteGmailV1UsersUserIdSettingsFiltersIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListForwardingAddressesResponseSchema,
})

export const postGmailV1UsersUserIdSettingsForwardingAddressesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ForwardingAddressSchema,
  response: ForwardingAddressSchema,
})

export const getGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler = defineHandler(
  {
    param: z.object({ userId: z.string(), forwardingEmail: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: ForwardingAddressSchema,
  },
)

export const deleteGmailV1UsersUserIdSettingsForwardingAddressesForwardingEmailHandler =
  defineHandler({
    param: z.object({ userId: z.string(), forwardingEmail: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const getGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ImapSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsImapHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ImapSettingsSchema,
  response: ImapSettingsSchema,
})

export const getGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: LanguageSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsLanguageHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LanguageSettingsSchema,
  response: LanguageSettingsSchema,
})

export const getGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PopSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsPopHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PopSettingsSchema,
  response: PopSettingsSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListSendAsResponseSchema,
})

export const postGmailV1UsersUserIdSettingsSendAsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SendAsSchema,
  response: SendAsSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SendAsSchema,
})

export const putGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SendAsSchema,
  response: SendAsSchema,
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const patchGmailV1UsersUserIdSettingsSendAsSendAsEmailHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SendAsSchema,
  response: SendAsSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListSmimeInfoResponseSchema,
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SmimeInfoSchema,
  response: SmimeInfoSchema,
})

export const getGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SmimeInfoSchema,
})

export const deleteGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailSmimeInfoIdSetDefaultHandler =
  defineHandler({
    param: z.object({ userId: z.string(), sendAsEmail: z.string(), id: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  })

export const postGmailV1UsersUserIdSettingsSendAsSendAsEmailVerifyHandler = defineHandler({
  param: z.object({ userId: z.string(), sendAsEmail: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: VacationSettingsSchema,
})

export const putGmailV1UsersUserIdSettingsVacationHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VacationSettingsSchema,
  response: VacationSettingsSchema,
})

export const postGmailV1UsersUserIdStopHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const getGmailV1UsersUserIdThreadsHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeSpamTrash: z.stringbool().exactOptional(),
    labelIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: ListThreadsResponseSchema,
})

export const getGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    format: z.enum(['full', 'metadata', 'minimal']).exactOptional(),
    metadataHeaders: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ThreadSchema,
})

export const deleteGmailV1UsersUserIdThreadsIdHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
})

export const postGmailV1UsersUserIdThreadsIdModifyHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ModifyThreadRequestSchema,
  response: ThreadSchema,
})

export const postGmailV1UsersUserIdThreadsIdTrashHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ThreadSchema,
})

export const postGmailV1UsersUserIdThreadsIdUntrashHandler = defineHandler({
  param: z.object({ userId: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ThreadSchema,
})

export const postGmailV1UsersUserIdWatchHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: WatchRequestSchema,
  response: WatchResponseSchema,
})
