import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdditionalCommentDTOSchema = z.strictObject({
  body: z.string().meta({ description: 'Content of the comment.' }).exactOptional(),
})

export type AdditionalCommentDTO = z.infer<typeof AdditionalCommentDTOSchema>

export const SelfLinkDTOSchema = z.strictObject({ self: z.url().exactOptional() })

export type SelfLinkDTO = z.infer<typeof SelfLinkDTOSchema>

export const UserLinkDTOSchema = z.strictObject({
  avatarUrls: z
    .record(z.string(), z.string())
    .meta({
      description:
        "Links to the various sizes of the customer's avatar. Note that this property is deprecated, and will be removed in future versions.",
    })
    .exactOptional(),
  jiraRest: z.url().meta({ description: 'REST API URL for the customer.' }).exactOptional(),
  self: z.url().exactOptional(),
})

export type UserLinkDTO = z.infer<typeof UserLinkDTOSchema>

export const UserDTOSchema = z.strictObject({
  _links: UserLinkDTOSchema.meta({
    description: 'URLs for the customer record and related items.',
  }).exactOptional(),
  accountId: z
    .string()
    .meta({
      description:
        'The accountId of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
    })
    .exactOptional(),
  active: z
    .boolean()
    .meta({ description: 'Indicates if the customer is active (true) or inactive (false)' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({
      description:
        "Customer's name for display in a UI. Depending on the customer’s privacy settings, this may return an alternative value.",
    })
    .exactOptional(),
  emailAddress: z
    .string()
    .meta({
      description:
        "Customer's email address. Depending on the customer’s privacy settings, this may be returned as null.",
    })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
    })
    .exactOptional(),
  timeZone: z
    .string()
    .meta({
      description:
        'Customer time zone. Depending on the customer’s privacy settings, this may be returned as null.',
    })
    .exactOptional(),
})

export type UserDTO = z.infer<typeof UserDTOSchema>

export const ApproverDTOSchema = z.strictObject({
  approver: UserDTOSchema.meta({
    description: 'Details of the User who is providing approval.',
  }).exactOptional(),
  approverDecision: z
    .enum(['approved', 'declined', 'pending'])
    .meta({ description: 'Decision made by the approver.' })
    .exactOptional(),
})

export type ApproverDTO = z.infer<typeof ApproverDTOSchema>

export const DateDTOSchema = z.strictObject({
  epochMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Date as the number of milliseconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), 1 January 1970.',
    })
    .exactOptional(),
  friendly: z
    .string()
    .meta({ description: 'Date in a user-friendly text format.' })
    .exactOptional(),
  iso8601: z.string().meta({ description: 'Date in ISO8601 format.' }).exactOptional(),
  jira: z
    .string()
    .meta({
      description:
        'Date in the format used in the Jira REST APIs, which is ISO8601 format but extended with milliseconds. For example, 2016-09-28T23:08:32.097+1000.',
    })
    .exactOptional(),
})

export type DateDTO = z.infer<typeof DateDTOSchema>

export const ApprovalDTOSchema = z.strictObject({
  _links: SelfLinkDTOSchema.meta({
    description: 'The REST API URL of the approval.',
  }).exactOptional(),
  approvers: z
    .array(ApproverDTOSchema)
    .meta({
      description: 'Detailed list of the users who must provide a response to the approval.',
    })
    .exactOptional(),
  canAnswerApproval: z
    .boolean()
    .meta({
      description:
        'Indicates whether the user making the request is one of the approvers and can respond to the approval (true) or not (false).',
    })
    .exactOptional(),
  completedDate: DateDTOSchema.meta({
    description: 'Date the approval was completed.',
  }).exactOptional(),
  createdDate: DateDTOSchema.meta({
    description: 'Date the approval was created.',
  }).exactOptional(),
  finalDecision: z
    .enum(['approved', 'declined', 'pending'])
    .meta({
      description: 'Outcome of the approval, based on the approvals provided by all approvers.',
    })
    .exactOptional(),
  id: z.string().meta({ description: 'ID of the approval.' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Description of the approval being sought or provided.' })
    .exactOptional(),
})

export type ApprovalDTO = z.infer<typeof ApprovalDTOSchema>

export const ApprovalDecisionRequestDTOSchema = z.strictObject({
  decision: z
    .enum(['approve', 'decline'])
    .meta({ description: 'Response to the approval request.' })
    .exactOptional(),
})

export type ApprovalDecisionRequestDTO = z.infer<typeof ApprovalDecisionRequestDTOSchema>

export const ContentDTOSchema = z.strictObject({
  iframeSrc: z
    .string()
    .meta({
      description:
        'Url containing the body of the article (without title), suitable for rendering in an iframe',
    })
    .exactOptional(),
})

export type ContentDTO = z.infer<typeof ContentDTOSchema>

export const SourceDTOSchema = z.looseObject({
  type: z
    .literal('confluence')
    .meta({ description: 'Type of the knowledge base source' })
    .exactOptional(),
})

export type SourceDTO = z.infer<typeof SourceDTOSchema>

export const ArticleDTOSchema = z.strictObject({
  content: ContentDTOSchema.exactOptional(),
  excerpt: z
    .string()
    .meta({ description: 'Excerpt of the article which matches the given query string.' })
    .exactOptional(),
  source: SourceDTOSchema.meta({ description: 'Source of the article.' }).exactOptional(),
  title: z.string().meta({ description: 'Title of the article.' }).exactOptional(),
})

export type ArticleDTO = z.infer<typeof ArticleDTOSchema>

export const AssetsWorkspaceDTOSchema = z
  .strictObject({
    workspaceId: z
      .string()
      .meta({
        description: 'The workspace ID used as the identifier to access the Assets REST API.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an Assets workspace ID.' })

export type AssetsWorkspaceDTO = z.infer<typeof AssetsWorkspaceDTOSchema>

export const AttachmentCreateDTOSchema = z.strictObject({
  additionalComment: AdditionalCommentDTOSchema.meta({
    description: 'Additional content of the comment',
  }).exactOptional(),
  public: z
    .boolean()
    .meta({
      description: 'Controls whether the comment and its attachments are visible to customers',
    })
    .exactOptional(),
  temporaryAttachmentIds: z
    .array(z.string())
    .meta({
      description: 'List of IDs for the temporary attachments to be added to the customer request.',
    })
    .exactOptional(),
})

export type AttachmentCreateDTO = z.infer<typeof AttachmentCreateDTOSchema>

export const PagedLinkDTOSchema = z.strictObject({
  base: z.url().meta({ description: 'Base URL for the REST API calls.' }).exactOptional(),
  context: z.string().exactOptional(),
  next: z
    .url()
    .meta({ description: 'REST API URL for the next page, if there is one.' })
    .exactOptional(),
  prev: z
    .url()
    .meta({ description: 'REST API URL for the previous page, if there is one.' })
    .exactOptional(),
  self: z.url().meta({ description: 'REST API URL for the current page.' }).exactOptional(),
})

export type PagedLinkDTO = z.infer<typeof PagedLinkDTOSchema>

export const AttachmentLinkDTOSchema = z.strictObject({
  content: z.url().meta({ description: 'URL for the attachment.' }).exactOptional(),
  jiraRest: z.url().meta({ description: 'REST API URL for the attachment' }).exactOptional(),
  self: z.url().exactOptional(),
  thumbnail: z
    .url()
    .meta({ description: "URL for the attachment's thumbnail image." })
    .exactOptional(),
})

export type AttachmentLinkDTO = z.infer<typeof AttachmentLinkDTOSchema>

export const AttachmentDTOSchema = z.strictObject({
  _links: AttachmentLinkDTOSchema.meta({
    description: 'Various URLs for the attachment.',
  }).exactOptional(),
  author: UserDTOSchema.meta({
    description: 'Details of the user who attached the file.',
  }).exactOptional(),
  created: DateDTOSchema.meta({ description: 'Date the attachment was added.' }).exactOptional(),
  filename: z.string().meta({ description: 'Filename of the item attached.' }).exactOptional(),
  mimeType: z.string().meta({ description: 'MIME type of the attachment.' }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Size of the attachment in bytes.' })
    .exactOptional(),
})

export type AttachmentDTO = z.infer<typeof AttachmentDTOSchema>

export const PagedDTOAttachmentDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(AttachmentDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOAttachmentDTO = z.infer<typeof PagedDTOAttachmentDTOSchema>

export const RenderedValueDTOSchema = z.strictObject({ html: z.string().exactOptional() })

export type RenderedValueDTO = z.infer<typeof RenderedValueDTOSchema>

export const CommentDTOSchema = z.strictObject({
  _expands: z
    .array(z.string())
    .meta({
      description:
        'List of items that can be expanded in the response by specifying the expand query parameter.',
    })
    .exactOptional(),
  _links: SelfLinkDTOSchema.meta({
    description: 'REST API URL link to the comment.',
  }).exactOptional(),
  attachments: PagedDTOAttachmentDTOSchema.meta({
    description: 'List of the attachments included in the comment.',
  }).exactOptional(),
  author: UserDTOSchema.meta({
    description: 'Details of the customer who authored the comment.',
  }).exactOptional(),
  body: z.string().meta({ description: 'Content of the comment.' }).exactOptional(),
  created: DateDTOSchema.meta({ description: 'Date the comment was created.' }).exactOptional(),
  id: z.string().meta({ description: 'ID of the comment.' }).exactOptional(),
  public: z
    .boolean()
    .meta({
      description: 'Indicates whether the comment is public (true) or private/internal (false).',
    })
    .exactOptional(),
  renderedBody: RenderedValueDTOSchema.meta({
    description: 'The rendered body of the comment.',
  }).exactOptional(),
})

export type CommentDTO = z.infer<typeof CommentDTOSchema>

export const AttachmentCreateResultDTOSchema = z.strictObject({
  attachments: PagedDTOAttachmentDTOSchema.meta({
    description: 'List of the attachments added.',
  }).exactOptional(),
  comment: CommentDTOSchema.meta({
    description: 'Details of the comment included with the attachments.',
  }).exactOptional(),
})

export type AttachmentCreateResultDTO = z.infer<typeof AttachmentCreateResultDTOSchema>

export const AvatarUrlsBeanSchema = z.strictObject({
  '16x16': z
    .url()
    .meta({ description: "The URL of the item's 16x16 pixel avatar." })
    .exactOptional(),
  '24x24': z
    .url()
    .meta({ description: "The URL of the item's 24x24 pixel avatar." })
    .exactOptional(),
  '32x32': z
    .url()
    .meta({ description: "The URL of the item's 32x32 pixel avatar." })
    .exactOptional(),
  '48x48': z
    .url()
    .meta({ description: "The URL of the item's 48x48 pixel avatar." })
    .exactOptional(),
})

export type AvatarUrlsBean = z.infer<typeof AvatarUrlsBeanSchema>

export const CSATFeedbackFullDTOSchema = z.strictObject({
  comment: AdditionalCommentDTOSchema.meta({
    description: '(Optional) The comment provided with this feedback.',
  }).exactOptional(),
  rating: z
    .int32()
    .meta({
      description:
        'A numeric representation of the rating, this must be an integer value between 1 and 5.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Indicates the type of feedback, supported values: `csat`.' })
    .exactOptional(),
})

export type CSATFeedbackFullDTO = z.infer<typeof CSATFeedbackFullDTOSchema>

export const ChangeDetailsSchema = z
  .strictObject({
    field: z
      .string()
      .meta({ description: 'The name of the field changed.', readOnly: true })
      .exactOptional(),
    fieldId: z
      .string()
      .meta({ description: 'The ID of the field changed.', readOnly: true })
      .exactOptional(),
    fieldtype: z
      .string()
      .meta({ description: 'The type of the field changed.', readOnly: true })
      .exactOptional(),
    from: z
      .string()
      .meta({ description: 'The details of the original value.', readOnly: true })
      .exactOptional(),
    fromString: z
      .string()
      .meta({ description: 'The details of the original value as a string.', readOnly: true })
      .exactOptional(),
    to: z
      .string()
      .meta({ description: 'The details of the new value.', readOnly: true })
      .exactOptional(),
    toString: z
      .string()
      .meta({ description: 'The details of the new value as a string.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A change item.' })

export type ChangeDetails = z.infer<typeof ChangeDetailsSchema>

export const UserDetailsSchema = z
  .strictObject({
    accountId: z
      .string()
      .max(128)
      .meta({
        description:
          'The account ID of the user, which uniquely identifies the user across all Atlassian products. For example, *5b10ac8d82e05b22cc7d4ef5*.',
      })
      .exactOptional(),
    accountType: z
      .string()
      .meta({
        description:
          "The type of account represented by this user. This will be one of 'atlassian' (normal users), 'app' (application user) or 'customer' (Jira Service Desk customer user)",
        readOnly: true,
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ description: 'Whether the user is active.', readOnly: true })
      .exactOptional(),
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: 'The avatars of the user.',
      readOnly: true,
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the user. Depending on the user’s privacy settings, this may return an alternative value.',
        readOnly: true,
      })
      .exactOptional(),
    emailAddress: z
      .string()
      .meta({
        description:
          'The email address of the user. Depending on the user’s privacy settings, this may be returned as null.',
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details.',
        readOnly: true,
      })
      .exactOptional(),
    self: z.string().meta({ description: 'The URL of the user.', readOnly: true }).exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          "The time zone specified in the user's profile. Depending on the user’s privacy settings, this may be returned as null.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "User details permitted by the user's Atlassian Account privacy settings. However, be aware of these exceptions:\n\n *  User record deleted from Atlassian: This occurs as the result of a right to be forgotten request. In this case, `displayName` provides an indication and other parameters have default values or are blank (for example, email is blank).\n *  User record corrupted: This occurs as a results of events such as a server import and can only happen to deleted users. In this case, `accountId` returns *unknown* and all other parameters have fallback values.\n *  User record unavailable: This usually occurs due to an internal service outage. In this case, all parameters have fallback values.",
  })

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const HistoryMetadataParticipantSchema = z
  .looseObject({
    avatarUrl: z
      .string()
      .meta({
        description:
          'The URL to an avatar for the user or system associated with a history record.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The display name of the user or system associated with a history record.',
      })
      .exactOptional(),
    displayNameKey: z
      .string()
      .meta({
        description:
          'The key of the display name of the user or system associated with a history record.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the user or system associated with a history record.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the user or system associated with a history record.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL of the user or system associated with a history record.' })
      .exactOptional(),
  })
  .meta({ description: 'Details of user or system associated with a issue history metadata item.' })

export type HistoryMetadataParticipant = z.infer<typeof HistoryMetadataParticipantSchema>

export const HistoryMetadataSchema = z
  .looseObject({
    activityDescription: z
      .string()
      .meta({ description: 'The activity described in the history record.' })
      .exactOptional(),
    activityDescriptionKey: z
      .string()
      .meta({ description: 'The key of the activity described in the history record.' })
      .exactOptional(),
    actor: HistoryMetadataParticipantSchema.meta({
      description: 'Details of the user whose action created the history record.',
    }).exactOptional(),
    cause: HistoryMetadataParticipantSchema.meta({
      description: 'Details of the cause that triggered the creation the history record.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the history record.' })
      .exactOptional(),
    descriptionKey: z
      .string()
      .meta({ description: 'The description key of the history record.' })
      .exactOptional(),
    emailDescription: z
      .string()
      .meta({ description: 'The description of the email address associated the history record.' })
      .exactOptional(),
    emailDescriptionKey: z
      .string()
      .meta({
        description: 'The description key of the email address associated the history record.',
      })
      .exactOptional(),
    extraData: z
      .record(z.string(), z.string())
      .meta({ description: 'Additional arbitrary information about the history record.' })
      .exactOptional(),
    generator: HistoryMetadataParticipantSchema.meta({
      description: 'Details of the system that generated the history record.',
    }).exactOptional(),
    type: z.string().meta({ description: 'The type of the history record.' }).exactOptional(),
  })
  .meta({ description: 'Details of issue history metadata.' })

export type HistoryMetadata = z.infer<typeof HistoryMetadataSchema>

export const ChangelogSchema = z
  .strictObject({
    author: UserDetailsSchema.meta({
      description: 'The user who made the change.',
      readOnly: true,
    }).exactOptional(),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date on which the change took place.', readOnly: true })
      .exactOptional(),
    historyMetadata: HistoryMetadataSchema.meta({
      description: 'The history metadata associated with the changed.',
      readOnly: true,
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the changelog.', readOnly: true })
      .exactOptional(),
    items: z
      .array(ChangeDetailsSchema)
      .meta({ description: 'The list of items changed.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'A log of changes made to issue fields. Changelogs related to workflow associations are currently being deprecated.',
  })

export type Changelog = z.infer<typeof ChangelogSchema>

export const CommentCreateDTOSchema = z.strictObject({
  body: z.string().meta({ description: 'Content of the comment.' }).exactOptional(),
  public: z
    .boolean()
    .meta({
      description: 'Indicates whether the comment is public (true) or private/internal (false).',
    })
    .exactOptional(),
})

export type CommentCreateDTO = z.infer<typeof CommentCreateDTOSchema>

export const CustomerCreateDTOSchema = z.strictObject({
  displayName: z
    .string()
    .meta({ description: "Customer's name for display in the UI." })
    .exactOptional(),
  email: z.string().meta({ description: "Customer's email address." }).exactOptional(),
  fullName: z
    .string()
    .meta({ description: "Deprecated, please use 'displayName'." })
    .exactOptional(),
})

export type CustomerCreateDTO = z.infer<typeof CustomerCreateDTOSchema>

export const CustomerRequestActionDTOSchema = z.strictObject({
  allowed: z
    .boolean()
    .meta({
      description: 'Indicates whether the user can undertake the action (true) or not (false).',
    })
    .exactOptional(),
})

export type CustomerRequestActionDTO = z.infer<typeof CustomerRequestActionDTOSchema>

export const CustomerRequestActionsDTOSchema = z.strictObject({
  addAttachment: CustomerRequestActionDTOSchema.meta({
    description: 'Action of adding attachments to a request.',
  }).exactOptional(),
  addComment: CustomerRequestActionDTOSchema.meta({
    description: 'Action of adding comments to a request.',
  }).exactOptional(),
  addParticipant: CustomerRequestActionDTOSchema.meta({
    description: 'Action of adding participants to a request.',
  }).exactOptional(),
  removeParticipant: CustomerRequestActionDTOSchema.meta({
    description: 'Action of removing participants from a request.',
  }).exactOptional(),
})

export type CustomerRequestActionsDTO = z.infer<typeof CustomerRequestActionsDTOSchema>

type RequestTypeFieldValueDTOType = {
  children?: RequestTypeFieldValueDTOType[]
  label?: string
  value?: string
}

export const RequestTypeFieldValueDTOSchema: z.ZodType<RequestTypeFieldValueDTOType> =
  z.strictObject({
    children: z
      .array(z.lazy(() => RequestTypeFieldValueDTOSchema))
      .meta({ description: 'List of child fields.' })
      .exactOptional(),
    label: z.string().meta({ description: 'Label for the field.' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the field.' }).exactOptional(),
  })

export type RequestTypeFieldValueDTO = z.infer<typeof RequestTypeFieldValueDTOSchema>

export const JsonTypeBeanSchema = z
  .strictObject({
    configuration: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description: 'If the field is a custom field, the configuration of the field.',
        readOnly: true,
      })
      .exactOptional(),
    custom: z
      .string()
      .meta({
        description: 'If the field is a custom field, the URI of the field.',
        readOnly: true,
      })
      .exactOptional(),
    customId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'If the field is a custom field, the custom ID of the field.',
        readOnly: true,
      })
      .exactOptional(),
    items: z
      .string()
      .meta({
        description:
          'When the data type is an array, the name of the field items within the array.',
        readOnly: true,
      })
      .exactOptional(),
    system: z
      .string()
      .meta({
        description: 'If the field is a system field, the name of the field.',
        readOnly: true,
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The data type of the field.', readOnly: true }),
  })
  .meta({ description: 'The schema of a field.' })

export type JsonTypeBean = z.infer<typeof JsonTypeBeanSchema>

export const RequestTypeFieldDTOSchema = z.strictObject({
  defaultValues: z
    .array(RequestTypeFieldValueDTOSchema)
    .meta({ description: 'List of default values for the field.' })
    .exactOptional(),
  description: z.string().meta({ description: 'Description of the field.' }).exactOptional(),
  fieldId: z.string().meta({ description: 'ID of the field.' }).exactOptional(),
  jiraSchema: JsonTypeBeanSchema.meta({
    description: 'Jira specific implementation details for the field in the UI.',
  }).exactOptional(),
  name: z.string().meta({ description: 'Name of the field.' }).exactOptional(),
  presetValues: z
    .array(z.string())
    .meta({ description: 'List of preset values for the field.' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({ description: 'Indicates if the field is required (true) or not (false).' })
    .exactOptional(),
  validValues: z
    .array(RequestTypeFieldValueDTOSchema)
    .meta({ description: 'List of valid values for the field.' })
    .exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type RequestTypeFieldDTO = z.infer<typeof RequestTypeFieldDTOSchema>

export const CustomerRequestCreateMetaDTOSchema = z.strictObject({
  canAddRequestParticipants: z
    .boolean()
    .meta({
      description: 'Flag indicating if participants can be added to a request (true) or not.',
    })
    .exactOptional(),
  canRaiseOnBehalfOf: z
    .boolean()
    .meta({
      description:
        'Flag indicating if a request can be raised on behalf of another user (true) or not.',
    })
    .exactOptional(),
  requestTypeFields: z
    .array(RequestTypeFieldDTOSchema)
    .meta({ description: 'List of the fields included in this request.' })
    .exactOptional(),
})

export type CustomerRequestCreateMetaDTO = z.infer<typeof CustomerRequestCreateMetaDTOSchema>

export const CustomerRequestLinkDTOSchema = z.strictObject({
  agent: z.url().meta({ description: 'Jira agent view URL for the request.' }).exactOptional(),
  jiraRest: z.url().meta({ description: 'REST API URL for the request.' }).exactOptional(),
  self: z.url().exactOptional(),
  web: z.url().meta({ description: 'Web URL for the request.' }).exactOptional(),
})

export type CustomerRequestLinkDTO = z.infer<typeof CustomerRequestLinkDTOSchema>

export const PagedDTOCommentDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(CommentDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOCommentDTO = z.infer<typeof PagedDTOCommentDTOSchema>

export const CustomerRequestStatusDTOSchema = z.strictObject({
  status: z.string().meta({ description: 'Name of the status condition.' }).exactOptional(),
  statusCategory: z
    .enum(['UNDEFINED', 'NEW', 'INDETERMINATE', 'DONE'])
    .meta({ description: 'Status category the status belongs to.' })
    .exactOptional(),
  statusDate: DateDTOSchema.meta({
    description: 'Date on which the status was attained.',
  }).exactOptional(),
})

export type CustomerRequestStatusDTO = z.infer<typeof CustomerRequestStatusDTOSchema>

export const PagedDTOUserDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(UserDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOUserDTO = z.infer<typeof PagedDTOUserDTOSchema>

export const CustomerRequestFieldValueDTOSchema = z.strictObject({
  fieldId: z.string().meta({ description: 'ID of the field.' }).exactOptional(),
  label: z.string().meta({ description: 'Text label for the field.' }).exactOptional(),
  renderedValue: z
    .object({})
    .meta({ description: 'Value of the field rendered in the UI.' })
    .exactOptional(),
  value: z.any().meta({ description: 'Value of the field.' }).exactOptional(),
})

export type CustomerRequestFieldValueDTO = z.infer<typeof CustomerRequestFieldValueDTOSchema>

export const RequestTypeIconLinkDTOSchema = z.strictObject({
  iconUrls: z
    .record(z.string(), z.url())
    .meta({ description: 'URLs for the request type icons.' })
    .exactOptional(),
})

export type RequestTypeIconLinkDTO = z.infer<typeof RequestTypeIconLinkDTOSchema>

export const RequestTypeIconDTOSchema = z.strictObject({
  _links: RequestTypeIconLinkDTOSchema.meta({
    description: 'Map of the URLs for the request type icons.',
  }).exactOptional(),
  id: z.string().meta({ description: 'ID of the request type icon.' }).exactOptional(),
})

export type RequestTypeIconDTO = z.infer<typeof RequestTypeIconDTOSchema>

export const RequestTypeDTOSchema = z.strictObject({
  _expands: z
    .array(z.string())
    .meta({
      description:
        'List of items that can be expanded in the response by specifying the expand query parameter.',
    })
    .exactOptional(),
  _links: SelfLinkDTOSchema.meta({
    description: 'REST API URL for the request type.',
  }).exactOptional(),
  canCreateRequest: z
    .boolean()
    .meta({
      description: 'Whether the user has permission to create a request with this request type.',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Description of the request type.' }).exactOptional(),
  fields: CustomerRequestCreateMetaDTOSchema.meta({
    description: 'Fields and additional metadata for creating a request that uses the request type',
  }).exactOptional(),
  groupIds: z
    .array(z.string())
    .meta({ description: 'List of the request type groups the request type belongs to.' })
    .exactOptional(),
  helpText: z.string().meta({ description: 'Help text for the request type.' }).exactOptional(),
  icon: RequestTypeIconDTOSchema.meta({
    description: "Links to the request type's icons.",
  }).exactOptional(),
  id: z.string().meta({ description: 'ID for the request type.' }).exactOptional(),
  issueTypeId: z
    .string()
    .meta({ description: 'ID of the issue type the request type is based upon.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Short name for the request type.' }).exactOptional(),
  portalId: z
    .string()
    .meta({ description: 'ID of the customer portal associated with the service desk project.' })
    .exactOptional(),
  practice: z.string().meta({ description: "The request type's practice" }).exactOptional(),
  restrictionStatus: z
    .enum(['OPEN', 'RESTRICTED'])
    .meta({ description: 'Whether request type is restricted or not.' })
    .exactOptional(),
  serviceDeskId: z
    .string()
    .meta({ description: 'ID of the service desk the request type belongs to.' })
    .exactOptional(),
})

export type RequestTypeDTO = z.infer<typeof RequestTypeDTOSchema>

export const ServiceDeskDTOSchema = z.strictObject({
  _links: SelfLinkDTOSchema.meta({
    description: 'REST API URL to the service desk.',
  }).exactOptional(),
  id: z.string().meta({ description: 'ID of the service desk.' }).exactOptional(),
  projectId: z
    .string()
    .meta({ description: 'ID of the peer project for the service desk.' })
    .exactOptional(),
  projectKey: z
    .string()
    .meta({ description: 'Key of the peer project of the service desk.' })
    .exactOptional(),
  projectName: z
    .string()
    .meta({ description: 'Name of the project and service desk.' })
    .exactOptional(),
  projectTypeKey: z.string().meta({ description: 'Key of the project type.' }).exactOptional(),
})

export type ServiceDeskDTO = z.infer<typeof ServiceDeskDTOSchema>

export const DurationDTOSchema = z.strictObject({
  friendly: z
    .string()
    .meta({ description: 'Duration in a user-friendly text format.' })
    .exactOptional(),
  millis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Duration in milliseconds.' })
    .exactOptional(),
})

export type DurationDTO = z.infer<typeof DurationDTOSchema>

export const SlaInformationCompletedCycleDTOSchema = z.strictObject({
  breachTime: DateDTOSchema.meta({
    description:
      'Time and date at which the SLA cycle breached in case of completed breached cycle or would have breached in case of non-breached completed cycle.',
  }).exactOptional(),
  breached: z
    .boolean()
    .meta({ description: 'Indicates if the SLA (duration) was exceeded (true) or not (false).' })
    .exactOptional(),
  elapsedTime: DurationDTOSchema.meta({
    description: 'Duration in which the service was completed.',
  }).exactOptional(),
  goalDuration: DurationDTOSchema.meta({
    description: 'Duration within which the service should have been completed.',
  }).exactOptional(),
  remainingTime: DurationDTOSchema.meta({
    description: 'Duration remaining after the service was completed.',
  }).exactOptional(),
  startTime: DateDTOSchema.meta({
    description: 'Time and date at which the SLA cycle started.',
  }).exactOptional(),
  stopTime: DateDTOSchema.meta({
    description: 'Time and date at which the SLA cycle completed.',
  }).exactOptional(),
})

export type SlaInformationCompletedCycleDTO = z.infer<typeof SlaInformationCompletedCycleDTOSchema>

export const SlaInformationOngoingCycleDTOSchema = z.strictObject({
  breachTime: DateDTOSchema.meta({
    description: 'Time and date at which the SLA cycle would have breached its limit.',
  }).exactOptional(),
  breached: z
    .boolean()
    .meta({ description: 'Indicates whether the SLA has been breached (true) or not (false).' })
    .exactOptional(),
  elapsedTime: DurationDTOSchema.meta({ description: 'Duration of the service.' }).exactOptional(),
  goalDuration: DurationDTOSchema.meta({
    description: 'Duration within which the service should be completed.',
  }).exactOptional(),
  paused: z
    .boolean()
    .meta({ description: 'Indicates whether the SLA is paused (true) or not (false).' })
    .exactOptional(),
  remainingTime: DurationDTOSchema.meta({
    description: 'Duration remaining in which to complete the service.',
  }).exactOptional(),
  startTime: DateDTOSchema.meta({
    description: 'Time and date at which the SLA cycle started.',
  }).exactOptional(),
  withinCalendarHours: z
    .boolean()
    .meta({
      description:
        'Indicates whether the SLA it timed during calendared working hours only (true) or not (false).',
    })
    .exactOptional(),
})

export type SlaInformationOngoingCycleDTO = z.infer<typeof SlaInformationOngoingCycleDTOSchema>

export const SlaInformationDTOSchema = z.strictObject({
  _links: SelfLinkDTOSchema.meta({ description: 'REST API URL for the SLA.' }).exactOptional(),
  completedCycles: z
    .array(SlaInformationCompletedCycleDTOSchema)
    .meta({ description: 'List of completed cycles for the SLA.' })
    .exactOptional(),
  id: z.string().meta({ description: 'ID of the Service Level Agreement (SLA).' }).exactOptional(),
  name: z.string().meta({ description: 'Description of the SLA.' }).exactOptional(),
  ongoingCycle: SlaInformationOngoingCycleDTOSchema.meta({
    description: 'Details of the active cycle for the SLA.',
  }).exactOptional(),
  slaDisplayFormat: z
    .string()
    .meta({ description: 'Format in which SLA is to be displayed in the UI' })
    .exactOptional(),
})

export type SlaInformationDTO = z.infer<typeof SlaInformationDTOSchema>

export const PagedDTOSlaInformationDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(SlaInformationDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOSlaInformationDTO = z.infer<typeof PagedDTOSlaInformationDTOSchema>

export const PagedDTOCustomerRequestStatusDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(CustomerRequestStatusDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOCustomerRequestStatusDTO = z.infer<
  typeof PagedDTOCustomerRequestStatusDTOSchema
>

export const CustomerRequestDTOSchema = z.strictObject({
  _expands: z
    .array(z.string())
    .meta({
      description:
        'List of items that can be expanded in the response by specifying the expand query parameter.',
    })
    .exactOptional(),
  _links: CustomerRequestLinkDTOSchema.meta({
    description: 'List of links associated with the request.',
  }).exactOptional(),
  actions: CustomerRequestActionsDTOSchema.meta({
    description: 'List of actions that the user can take on the request.',
  }).exactOptional(),
  attachments: PagedDTOAttachmentDTOSchema.meta({
    description: 'List of attachments included with the request.',
  }).exactOptional(),
  comments: PagedDTOCommentDTOSchema.meta({
    description: 'List of comments included with the request.',
  }).exactOptional(),
  createdDate: DateDTOSchema.meta({
    description: 'Date on which the request was created.',
  }).exactOptional(),
  currentStatus: CustomerRequestStatusDTOSchema.meta({
    description: 'Status of the request.',
  }).exactOptional(),
  issueId: z
    .string()
    .meta({ description: 'ID of the request, as the peer issue ID.' })
    .exactOptional(),
  issueKey: z
    .string()
    .meta({ description: 'Key of the request, as the peer issue key.' })
    .exactOptional(),
  participants: PagedDTOUserDTOSchema.meta({
    description: 'Expandable details of the customers participating in the request.',
  }).exactOptional(),
  reporter: UserDTOSchema.meta({
    description: 'Details of the customer reporting the request.',
  }).exactOptional(),
  requestFieldValues: z
    .array(CustomerRequestFieldValueDTOSchema)
    .meta({
      description:
        'JSON map of Jira field IDs and their values representing the content of the request. This list does not include hidden fields.',
    })
    .exactOptional(),
  requestType: RequestTypeDTOSchema.meta({
    description: 'Expandable details of the request type.',
  }).exactOptional(),
  requestTypeId: z
    .string()
    .meta({ description: 'ID of the request type for the request.' })
    .exactOptional(),
  serviceDesk: ServiceDeskDTOSchema.meta({
    description: 'Expandable details of the service desk.',
  }).exactOptional(),
  serviceDeskId: z
    .string()
    .meta({ description: 'ID of the service desk the request belongs to.' })
    .exactOptional(),
  sla: PagedDTOSlaInformationDTOSchema.meta({
    description: 'Expandable details of the SLAs relating to the request.',
  }).exactOptional(),
  status: PagedDTOCustomerRequestStatusDTOSchema.meta({
    description: "Expandable details of the request's status history.",
  }).exactOptional(),
  summary: z.string().meta({ description: 'Summary of the request created' }).exactOptional(),
})

export type CustomerRequestDTO = z.infer<typeof CustomerRequestDTOSchema>

export const CustomerTransitionDTOSchema = z.strictObject({
  id: z.string().meta({ description: 'ID of the transition.' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the transition.' }).exactOptional(),
})

export type CustomerTransitionDTO = z.infer<typeof CustomerTransitionDTOSchema>

export const CustomerTransitionExecutionDTOSchema = z.strictObject({
  additionalComment: AdditionalCommentDTOSchema.meta({
    description: 'Comment explaining the reason for the transition.',
  }).exactOptional(),
  id: z.string().meta({ description: 'ID of the transition to be performed.' }).exactOptional(),
})

export type CustomerTransitionExecutionDTO = z.infer<typeof CustomerTransitionExecutionDTOSchema>

export const EntityPropertySchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'The key of the property. Required on create and update.' })
      .exactOptional(),
    value: z
      .any()
      .meta({ description: 'The value of the property. Required on create and update.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An entity property, for more information see [Entity properties](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).',
  })

export type EntityProperty = z.infer<typeof EntityPropertySchema>

export const I18nErrorMessageSchema = z.strictObject({
  i18nKey: z.string().exactOptional(),
  parameters: z.array(z.string()).exactOptional(),
})

export type I18nErrorMessage = z.infer<typeof I18nErrorMessageSchema>

export const ErrorResponseSchema = z.strictObject({
  errorMessage: z.string().exactOptional(),
  i18nErrorMessage: I18nErrorMessageSchema.exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ExpandableSchema = z.strictObject({ _expands: z.array(z.string()).exactOptional() })

export type Expandable = z.infer<typeof ExpandableSchema>

export const FieldMetadataSchema = z
  .strictObject({
    allowedValues: z
      .array(z.any().meta({ readOnly: true }))
      .meta({ description: 'The list of values allowed in the field.', readOnly: true })
      .exactOptional(),
    autoCompleteUrl: z
      .string()
      .meta({
        description: 'The URL that can be used to automatically complete the field.',
        readOnly: true,
      })
      .exactOptional(),
    configuration: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({ description: 'The configuration properties.', readOnly: true })
      .exactOptional(),
    defaultValue: z
      .any()
      .meta({ description: 'The default value of the field.', readOnly: true })
      .exactOptional(),
    hasDefaultValue: z
      .boolean()
      .meta({ description: 'Whether the field has a default value.', readOnly: true })
      .exactOptional(),
    key: z.string().meta({ description: 'The key of the field.', readOnly: true }),
    name: z.string().meta({ description: 'The name of the field.', readOnly: true }),
    operations: z
      .array(z.string().meta({ readOnly: true }))
      .meta({
        description: 'The list of operations that can be performed on the field.',
        readOnly: true,
      }),
    required: z.boolean().meta({ description: 'Whether the field is required.', readOnly: true }),
    schema: JsonTypeBeanSchema.meta({ description: 'The data type of the field.', readOnly: true }),
  })
  .meta({ description: 'The metadata describing an issue field.' })

export type FieldMetadata = z.infer<typeof FieldMetadataSchema>

export const JsonNodeSchema = z.strictObject({
  array: z.boolean().exactOptional(),
  bigDecimal: z.boolean().exactOptional(),
  bigInteger: z.boolean().exactOptional(),
  bigIntegerValue: z.int().exactOptional(),
  binary: z.boolean().exactOptional(),
  binaryValue: z.array(z.string()).exactOptional(),
  boolean: z.boolean().exactOptional(),
  booleanValue: z.boolean().exactOptional(),
  containerNode: z.boolean().exactOptional(),
  decimalValue: z.number().exactOptional(),
  double: z.boolean().exactOptional(),
  doubleValue: z.number().exactOptional(),
  elements: z.object({}).exactOptional(),
  fieldNames: z.object({}).exactOptional(),
  fields: z.object({}).exactOptional(),
  floatingPointNumber: z.boolean().exactOptional(),
  int: z.boolean().exactOptional(),
  intValue: z.int32().exactOptional(),
  integralNumber: z.boolean().exactOptional(),
  long: z.boolean().exactOptional(),
  longValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  missingNode: z.boolean().exactOptional(),
  null: z.boolean().exactOptional(),
  number: z.boolean().exactOptional(),
  numberType: z
    .enum(['INT', 'LONG', 'BIG_INTEGER', 'FLOAT', 'DOUBLE', 'BIG_DECIMAL'])
    .exactOptional(),
  numberValue: z.number().exactOptional(),
  object: z.boolean().exactOptional(),
  pojo: z.boolean().exactOptional(),
  textValue: z.string().exactOptional(),
  textual: z.boolean().exactOptional(),
  valueAsBoolean: z.boolean().exactOptional(),
  valueAsDouble: z.number().exactOptional(),
  valueAsInt: z.int32().exactOptional(),
  valueAsLong: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  valueAsText: z.string().exactOptional(),
  valueNode: z.boolean().exactOptional(),
})

export type JsonNode = z.infer<typeof JsonNodeSchema>

export const FormAnswerSchema = z.strictObject({
  adf: JsonNodeSchema.meta({
    description: 'Answer in Atlassian Document Format (ADF)',
  }).exactOptional(),
  choices: z.array(z.string()).meta({ description: 'IDs of selected choices' }).exactOptional(),
  date: z.string().meta({ description: 'Answer in date format (yyyy-MM-dd)' }).exactOptional(),
  files: z
    .array(z.string())
    .meta({
      description:
        'The IDs of files to be attached to the form that are obtained by calling the ‘attach temporary file’ endpoint on the corresponding service desk.',
    })
    .exactOptional(),
  text: z.string().meta({ description: 'Answer in free text format' }).exactOptional(),
  time: z.string().meta({ description: 'Answer in timestamp format (HH:mm)' }).exactOptional(),
  users: z.array(z.string()).meta({ description: 'IDs of selected users' }).exactOptional(),
})

export type FormAnswer = z.infer<typeof FormAnswerSchema>

export const FormSchema = z.looseObject({
  answers: z
    .record(z.string(), FormAnswerSchema)
    .meta({
      description:
        'JSON mapping of form field answers containing form field IDs and corresponding values.',
    })
    .exactOptional(),
})

export type Form = z.infer<typeof FormSchema>

export const FormValidationErrorContextDTOSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'ID of the form entity related to the validation error.' })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Type of form entity related to the validation error.' })
    .exactOptional(),
})

export type FormValidationErrorContextDTO = z.infer<typeof FormValidationErrorContextDTOSchema>

export const FormValidationErrorDTOSchema = z.strictObject({
  code: z.string().meta({ description: 'Machine-readable validation error code.' }).exactOptional(),
  context: z
    .array(FormValidationErrorContextDTOSchema)
    .meta({ description: 'Identifies the form entity that caused the validation error.' })
    .exactOptional(),
  detail: z.string().meta({ description: 'Detailed validation error message.' }).exactOptional(),
  status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
  title: z.string().meta({ description: 'Short summary of the validation error.' }).exactOptional(),
})

export type FormValidationErrorDTO = z.infer<typeof FormValidationErrorDTOSchema>

export const I18nErrorMessageDTOSchema = z.strictObject({
  i18nKey: z
    .string()
    .meta({ description: 'Internationalization key for the error message.' })
    .exactOptional(),
  parameters: z
    .array(z.string())
    .meta({ description: 'Parameters used to render the internationalized error message.' })
    .exactOptional(),
})

export type I18nErrorMessageDTO = z.infer<typeof I18nErrorMessageDTOSchema>

export const FormValidationErrorResponseDTOSchema = z.strictObject({
  errorMessage: z.string().meta({ description: 'Description of the error.' }).exactOptional(),
  errors: z
    .array(FormValidationErrorDTOSchema)
    .meta({ description: 'A list of validation errors.' })
    .exactOptional(),
  i18nErrorMessage: I18nErrorMessageDTOSchema.meta({
    description: 'Internationalized error message details.',
  }).exactOptional(),
})

export type FormValidationErrorResponseDTO = z.infer<typeof FormValidationErrorResponseDTOSchema>

export const IncludedFieldsSchema = z.strictObject({
  actuallyIncluded: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  excluded: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  included: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
})

export type IncludedFields = z.infer<typeof IncludedFieldsSchema>

export const InputStreamSourceSchema = z.strictObject({ inputStream: z.object({}).exactOptional() })

export type InputStreamSource = z.infer<typeof InputStreamSourceSchema>

export const InsightWorkspaceDTOSchema = z
  .strictObject({
    workspaceId: z
      .string()
      .meta({
        description: 'The workspace ID used as the identifier to access the Insight REST API.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of an insight workspace ID.' })

export type InsightWorkspaceDTO = z.infer<typeof InsightWorkspaceDTOSchema>

export const PageOfChangelogsSchema = z
  .strictObject({
    histories: z
      .array(ChangelogSchema)
      .meta({ description: 'The list of changelogs.', readOnly: true })
      .exactOptional(),
    maxResults: z
      .int32()
      .meta({
        description: 'The maximum number of results that could be on the page.',
        readOnly: true,
      })
      .exactOptional(),
    startAt: z
      .int32()
      .meta({ description: 'The index of the first item returned on the page.', readOnly: true })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The number of results on the page.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A page of changelogs.' })

export type PageOfChangelogs = z.infer<typeof PageOfChangelogsSchema>

export const IssueUpdateMetadataSchema = z
  .object({
    fields: z.record(z.string(), FieldMetadataSchema).meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'A list of editable field details.' })

export type IssueUpdateMetadata = z.infer<typeof IssueUpdateMetadataSchema>

export const SimpleLinkSchema = z
  .strictObject({
    href: z.string().exactOptional(),
    iconClass: z.string().exactOptional(),
    id: z.string().exactOptional(),
    label: z.string().exactOptional(),
    styleClass: z.string().exactOptional(),
    title: z.string().exactOptional(),
    weight: z.int32().exactOptional(),
  })
  .meta({ description: 'Details about the operations available in this version.' })

export type SimpleLink = z.infer<typeof SimpleLinkSchema>

type LinkGroupType = {
  groups?: LinkGroupType[]
  header?: z.infer<typeof SimpleLinkSchema>
  id?: string
  links?: z.infer<typeof SimpleLinkSchema>[]
  styleClass?: string
  weight?: number
}

export const LinkGroupSchema: z.ZodType<LinkGroupType> = z
  .strictObject({
    groups: z.array(z.lazy(() => LinkGroupSchema)).exactOptional(),
    header: SimpleLinkSchema.exactOptional(),
    id: z.string().exactOptional(),
    links: z.array(SimpleLinkSchema).exactOptional(),
    styleClass: z.string().exactOptional(),
    weight: z.int32().exactOptional(),
  })
  .meta({ description: 'Details a link group, which defines issue operations.' })

export type LinkGroup = z.infer<typeof LinkGroupSchema>

export const OperationsSchema = z
  .looseObject({
    linkGroups: z
      .array(LinkGroupSchema)
      .meta({
        description: 'Details of the link groups defining issue operations.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the operations that can be performed on the issue.' })

export type Operations = z.infer<typeof OperationsSchema>

export const UpdatedProjectCategorySchema = z
  .strictObject({
    description: z
      .string()
      .meta({ description: 'The name of the project category.', readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The ID of the project category.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The description of the project category.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the project category.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A project category.' })

export type UpdatedProjectCategory = z.infer<typeof UpdatedProjectCategorySchema>

export const ProjectDetailsSchema = z
  .strictObject({
    avatarUrls: AvatarUrlsBeanSchema.meta({
      description: "The URLs of the project's avatars.",
      readOnly: true,
    }).exactOptional(),
    id: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the project.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the project.', readOnly: true })
      .exactOptional(),
    projectCategory: UpdatedProjectCategorySchema.meta({
      description: 'The category the project belongs to.',
      readOnly: true,
    }).exactOptional(),
    projectTypeKey: z
      .enum(['software', 'service_desk', 'business', 'product_discovery'])
      .meta({
        description:
          'The [project type](https://confluence.atlassian.com/x/GwiiLQ#Jiraapplicationsoverview-Productfeaturesandprojecttypes) of the project.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the project details.', readOnly: true })
      .exactOptional(),
    simplified: z
      .boolean()
      .meta({ description: 'Whether or not the project is simplified.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about a project.' })

export type ProjectDetails = z.infer<typeof ProjectDetailsSchema>

export const ScopeSchema = z
  .looseObject({
    project: ProjectDetailsSchema.meta({
      description: 'The project the item has scope in.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['PROJECT', 'TEMPLATE'])
      .meta({ description: 'The type of scope.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'The projects the item is associated with. Indicated for items associated with [next-gen projects](https://confluence.atlassian.com/x/loMyO).',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const StatusCategorySchema = z
  .looseObject({
    colorName: z
      .string()
      .meta({
        description: 'The name of the color used to represent the status category.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the status category.', readOnly: true })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'The key of the status category.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the status category.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the status category.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'A status category.' })

export type StatusCategory = z.infer<typeof StatusCategorySchema>

export const StatusDetailsSchema = z
  .looseObject({
    description: z
      .string()
      .meta({ description: 'The description of the status.', readOnly: true })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({ description: 'The URL of the icon used to represent the status.', readOnly: true })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the status.', readOnly: true }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the status.', readOnly: true })
      .exactOptional(),
    scope: ScopeSchema.meta({
      description: 'The scope of the field.',
      readOnly: true,
    }).exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the status.', readOnly: true })
      .exactOptional(),
    statusCategory: StatusCategorySchema.meta({
      description: 'The category assigned to the status.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'A status.' })

export type StatusDetails = z.infer<typeof StatusDetailsSchema>

export const IssueTransitionSchema = z
  .looseObject({
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional transition details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    fields: z
      .record(z.string(), FieldMetadataSchema)
      .meta({
        description:
          'Details of the fields associated with the issue transition screen. Use this information to populate `fields` and `update` in a transition request.',
        readOnly: true,
      })
      .exactOptional(),
    hasScreen: z
      .boolean()
      .meta({
        description: 'Whether there is a screen associated with the issue transition.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID of the issue transition. Required when specifying a transition to undertake.',
      })
      .exactOptional(),
    isAvailable: z
      .boolean()
      .meta({ description: 'Whether the transition is available to be performed.', readOnly: true })
      .exactOptional(),
    isConditional: z
      .boolean()
      .meta({
        description:
          'Whether the issue has to meet criteria before the issue transition is applied.',
        readOnly: true,
      })
      .exactOptional(),
    isGlobal: z
      .boolean()
      .meta({
        description:
          'Whether the issue transition is global, that is, the transition is applied to issues regardless of their status.',
        readOnly: true,
      })
      .exactOptional(),
    isInitial: z
      .boolean()
      .meta({
        description: 'Whether this is the initial issue transition for the workflow.',
        readOnly: true,
      })
      .exactOptional(),
    looped: z.boolean().exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the issue transition.', readOnly: true })
      .exactOptional(),
    to: StatusDetailsSchema.meta({
      description: 'Details of the issue status after the transition.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Details of an issue transition.' })

export type IssueTransition = z.infer<typeof IssueTransitionSchema>

export const IssueBeanSchema = z
  .strictObject({
    changelog: PageOfChangelogsSchema.meta({
      description: 'Details of changelogs associated with the issue.',
      readOnly: true,
    }).exactOptional(),
    editmeta: IssueUpdateMetadataSchema.meta({
      description: 'The metadata for the fields on the issue that can be amended.',
      readOnly: true,
    }).exactOptional(),
    expand: z
      .string()
      .meta({
        description: 'Expand options that include additional issue details in the response.',
        readOnly: true,
      })
      .exactOptional(),
    fields: z.record(z.string(), z.any()).exactOptional(),
    fieldsToInclude: IncludedFieldsSchema.exactOptional(),
    id: z.string().meta({ description: 'The ID of the issue.', readOnly: true }).exactOptional(),
    key: z.string().meta({ description: 'The key of the issue.', readOnly: true }).exactOptional(),
    names: z
      .record(z.string(), z.string().meta({ readOnly: true }))
      .meta({ description: 'The ID and name of each field present on the issue.', readOnly: true })
      .exactOptional(),
    operations: OperationsSchema.meta({
      description: 'The operations that can be performed on the issue.',
      readOnly: true,
    }).exactOptional(),
    properties: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description: 'Details of the issue properties identified in the request.',
        readOnly: true,
      })
      .exactOptional(),
    renderedFields: z
      .record(z.string(), z.any().meta({ readOnly: true }))
      .meta({
        description: 'The rendered value of each field present on the issue.',
        readOnly: true,
      })
      .exactOptional(),
    schema: z
      .record(z.string(), JsonTypeBeanSchema)
      .meta({
        description: 'The schema describing each field present on the issue.',
        readOnly: true,
      })
      .exactOptional(),
    self: z
      .url()
      .meta({ description: 'The URL of the issue details.', readOnly: true })
      .exactOptional(),
    transitions: z
      .array(IssueTransitionSchema)
      .meta({ description: 'The transitions that can be performed on the issue.', readOnly: true })
      .exactOptional(),
    versionedRepresentations: z
      .record(
        z.string(),
        z.record(z.string(), z.any().meta({ readOnly: true })).meta({ readOnly: true }),
      )
      .meta({ description: 'The versions of each field on the issue.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details about an issue.' })

export type IssueBean = z.infer<typeof IssueBeanSchema>

export const LinkableSchema = z.strictObject({ _links: SelfLinkDTOSchema.exactOptional() })

export type Linkable = z.infer<typeof LinkableSchema>

export const LinkableAttachmentLinkDTOSchema = z.strictObject({
  _links: AttachmentLinkDTOSchema.exactOptional(),
})

export type LinkableAttachmentLinkDTO = z.infer<typeof LinkableAttachmentLinkDTOSchema>

export const LinkableCustomerRequestLinkDTOSchema = z.strictObject({
  _links: CustomerRequestLinkDTOSchema.exactOptional(),
})

export type LinkableCustomerRequestLinkDTO = z.infer<typeof LinkableCustomerRequestLinkDTOSchema>

export const LinkableUserLinkDTOSchema = z.strictObject({
  _links: UserLinkDTOSchema.exactOptional(),
})

export type LinkableUserLinkDTO = z.infer<typeof LinkableUserLinkDTOSchema>

export const ResourceSchema = z.strictObject({
  contentAsByteArray: z.array(z.string()).exactOptional(),
  description: z.string().exactOptional(),
  file: z.file().exactOptional(),
  filename: z.string().exactOptional(),
  inputStream: z.object({}).exactOptional(),
  open: z.boolean().exactOptional(),
  readable: z.boolean().exactOptional(),
  uri: z.url().exactOptional(),
  url: z.url().exactOptional(),
})

export type Resource = z.infer<typeof ResourceSchema>

export const MultipartFileSchema = z.strictObject({
  bytes: z.array(z.string()).exactOptional(),
  contentType: z.string().exactOptional(),
  empty: z.boolean().exactOptional(),
  inputStream: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
  originalFilename: z.string().exactOptional(),
  resource: ResourceSchema.exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type MultipartFile = z.infer<typeof MultipartFileSchema>

export const OrganizationCreateDTOSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'Name of the organization. Must contain 1-200 characters.' }),
})

export type OrganizationCreateDTO = z.infer<typeof OrganizationCreateDTOSchema>

export const OrganizationDTOSchema = z.strictObject({
  _links: SelfLinkDTOSchema.meta({
    description: 'REST API URL to the organization.',
  }).exactOptional(),
  created: DateDTOSchema.meta({
    description:
      'Date the organization was created. This field may not be present in some older organizations.',
  }).exactOptional(),
  id: z
    .string()
    .meta({ description: 'A unique system generated ID for the organization.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the organization.' }).exactOptional(),
  scimManaged: z
    .boolean()
    .meta({
      description:
        'Returns if an organization is managed by scim. This field may not be present in some older organizations',
    })
    .exactOptional(),
  uuid: z
    .string()
    .meta({
      description:
        'A unique system generated ID for the organization. This is identity from the group directory id',
    })
    .exactOptional(),
})

export type OrganizationDTO = z.infer<typeof OrganizationDTOSchema>

export const OrganizationServiceDeskUpdateDTOSchema = z.looseObject({
  organizationId: z
    .int32()
    .meta({
      description:
        "List of organizations, specified by 'ID' field values, to add to or remove from the service desk.",
    }),
  serviceDeskId: z
    .string()
    .meta({ description: 'Service desk Id for which, organization needs to be updated' })
    .exactOptional(),
})

export type OrganizationServiceDeskUpdateDTO = z.infer<
  typeof OrganizationServiceDeskUpdateDTOSchema
>

export const PagedDTOApprovalDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(ApprovalDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOApprovalDTO = z.infer<typeof PagedDTOApprovalDTOSchema>

export const PagedDTOArticleDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(ArticleDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOArticleDTO = z.infer<typeof PagedDTOArticleDTOSchema>

export const PagedDTOAssetsWorkspaceDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(AssetsWorkspaceDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOAssetsWorkspaceDTO = z.infer<typeof PagedDTOAssetsWorkspaceDTOSchema>

export const PagedDTOCustomerRequestDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(CustomerRequestDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOCustomerRequestDTO = z.infer<typeof PagedDTOCustomerRequestDTOSchema>

export const PagedDTOCustomerTransitionDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(CustomerTransitionDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOCustomerTransitionDTO = z.infer<typeof PagedDTOCustomerTransitionDTOSchema>

export const PagedDTOInsightWorkspaceDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(InsightWorkspaceDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOInsightWorkspaceDTO = z.infer<typeof PagedDTOInsightWorkspaceDTOSchema>

export const PagedDTOIssueBeanSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(IssueBeanSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOIssueBean = z.infer<typeof PagedDTOIssueBeanSchema>

export const PagedDTOOrganizationDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(OrganizationDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOOrganizationDTO = z.infer<typeof PagedDTOOrganizationDTOSchema>

export const QueueDTOSchema = z.strictObject({
  _links: SelfLinkDTOSchema.meta({ description: 'REST API URL to the queue.' }).exactOptional(),
  fields: z
    .array(z.string())
    .meta({ description: 'Fields returned for each request in the queue.' })
    .exactOptional(),
  id: z.string().meta({ description: 'ID for the queue.' }).exactOptional(),
  issueCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The count of customer requests in the queue.' })
    .exactOptional(),
  jql: z
    .string()
    .meta({ description: 'JQL query that filters reqeusts for the queue.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Short name for the queue.' }).exactOptional(),
})

export type QueueDTO = z.infer<typeof QueueDTOSchema>

export const PagedDTOQueueDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(QueueDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOQueueDTO = z.infer<typeof PagedDTOQueueDTOSchema>

export const PagedDTORequestTypeDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(RequestTypeDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTORequestTypeDTO = z.infer<typeof PagedDTORequestTypeDTOSchema>

export const RequestTypeGroupDTOSchema = z.strictObject({
  id: z.string().meta({ description: 'ID of the request type group' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the request type group.' }).exactOptional(),
})

export type RequestTypeGroupDTO = z.infer<typeof RequestTypeGroupDTOSchema>

export const PagedDTORequestTypeGroupDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(RequestTypeGroupDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTORequestTypeGroupDTO = z.infer<typeof PagedDTORequestTypeGroupDTOSchema>

export const PagedDTOServiceDeskDTOSchema = z.strictObject({
  _expands: z.array(z.string()).exactOptional(),
  _links: PagedLinkDTOSchema.meta({
    description: 'List of the links relating to the page.',
  }).exactOptional(),
  isLastPage: z
    .boolean()
    .meta({ description: 'Indicates if this is the last page of records (true) or not (false).' })
    .exactOptional(),
  limit: z
    .int32()
    .meta({
      description:
        'Number of items to be returned per page, up to the maximum set for these objects in the current implementation.',
    })
    .exactOptional(),
  size: z.int32().meta({ description: 'Number of items returned in the page.' }).exactOptional(),
  start: z
    .int32()
    .meta({ description: 'Index of the first item returned in the page.' })
    .exactOptional(),
  values: z
    .array(ServiceDeskDTOSchema)
    .meta({ description: 'Details of the items included in the page.' })
    .exactOptional(),
})

export type PagedDTOServiceDeskDTO = z.infer<typeof PagedDTOServiceDeskDTOSchema>

export const PropertyKeySchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'The key of the property.', readOnly: true })
      .exactOptional(),
    self: z
      .string()
      .meta({ description: 'The URL of the property.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Property key details.' })

export type PropertyKey = z.infer<typeof PropertyKeySchema>

export const PropertyKeysSchema = z
  .strictObject({
    keys: z
      .array(PropertyKeySchema)
      .meta({ description: 'Property key details.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'List of property keys.' })

export type PropertyKeys = z.infer<typeof PropertyKeysSchema>

export const RequestCreateDTOSchema = z.strictObject({
  channel: z
    .string()
    .meta({ description: '(Experimental) Shows extra information for the request channel.' })
    .exactOptional(),
  form: FormSchema.meta({
    description:
      "Provides answers to the form associated with a request type. Omit Jira fields from `requestFieldValues` if they're linked to form answers. For form answers in ADF format, set `isAdfRequest` to true.",
  }).exactOptional(),
  isAdfRequest: z
    .boolean()
    .meta({
      description:
        '(Experimental) Whether to accept rich text fields in Atlassian Document Format (ADF).',
    })
    .exactOptional(),
  raiseOnBehalfOf: z
    .string()
    .meta({
      description: 'The `accountId` of the customer that the request is being raised on behalf of.',
    })
    .exactOptional(),
  requestFieldValues: z
    .record(z.string(), z.any())
    .meta({
      description:
        'JSON map of Jira field IDs and their values representing the content of the request.',
    })
    .exactOptional(),
  requestParticipants: z
    .array(z.string())
    .meta({
      description:
        'List of customers to participate in the request, as a list of `accountId` values.',
    })
    .exactOptional(),
  requestTypeId: z
    .string()
    .meta({ description: 'ID of the request type for the request.' })
    .exactOptional(),
  serviceDeskId: z
    .string()
    .meta({ description: 'ID of the service desk in which to create the request.' })
    .exactOptional(),
})

export type RequestCreateDTO = z.infer<typeof RequestCreateDTOSchema>

export const RequestFieldValidationErrorDTOSchema = z.strictObject({
  field: z
    .string()
    .meta({
      description:
        "The id of the request field that failed validation (matches a key in 'requestFieldValues').",
    })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'A human-readable explanation of why this field failed validation.' })
    .exactOptional(),
})

export type RequestFieldValidationErrorDTO = z.infer<typeof RequestFieldValidationErrorDTOSchema>

export const RequestNotificationSubscriptionDTOSchema = z.strictObject({
  subscribed: z
    .boolean()
    .meta({
      description:
        "Indicates whether the user is subscribed (true) or not (false) to the request's notifications.",
    })
    .exactOptional(),
})

export type RequestNotificationSubscriptionDTO = z.infer<
  typeof RequestNotificationSubscriptionDTOSchema
>

export const RequestParticipantUpdateDTOSchema = z.strictObject({
  accountIds: z
    .array(z.string())
    .meta({
      description:
        'List of users, specified by account IDs, to add to or remove as participants in the request.',
    })
    .exactOptional(),
  usernames: z
    .array(z.string())
    .meta({
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
    })
    .exactOptional(),
})

export type RequestParticipantUpdateDTO = z.infer<typeof RequestParticipantUpdateDTOSchema>

export const RequestTypeCreateDTOSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Description of the request type on the service desk.' })
    .exactOptional(),
  helpText: z
    .string()
    .meta({ description: 'Help text for the request type on the service desk.' })
    .exactOptional(),
  issueTypeId: z
    .string()
    .meta({ description: 'ID of the request type to add to the service desk.' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the request type on the service desk.' })
    .exactOptional(),
})

export type RequestTypeCreateDTO = z.infer<typeof RequestTypeCreateDTOSchema>

export const RequestTypePermissionCheckRequestDTOSchema = z.strictObject({
  accountId: z.string().meta({ description: 'The account ID of a user.' }).exactOptional(),
  permissions: z
    .array(z.enum(['canCreateRequest', 'canAdminister']))
    .meta({ description: 'List of requested permissions.' })
    .exactOptional(),
  requestTypeIds: z
    .array(z.int32())
    .meta({ description: 'List of request type IDs.' })
    .exactOptional(),
})

export type RequestTypePermissionCheckRequestDTO = z.infer<
  typeof RequestTypePermissionCheckRequestDTOSchema
>

export const RequestTypePermissionCheckResponseSchema = z.strictObject({
  canAdminister: z
    .array(z.int32())
    .meta({
      description: 'List of request type IDs for which the user has permission to administer.',
    })
    .exactOptional(),
  canCreateRequest: z
    .array(z.int32())
    .meta({ description: 'List of request type IDs for which the user can create requests.' })
    .exactOptional(),
})

export type RequestTypePermissionCheckResponse = z.infer<
  typeof RequestTypePermissionCheckResponseSchema
>

export const RequestValidationResultDTOSchema = z.strictObject({
  errorMessage: z
    .string()
    .meta({
      description:
        'A single, human-readable summary describing why validation failed. Null when valid.',
    })
    .exactOptional(),
  errorMessages: z
    .array(z.string())
    .meta({
      description:
        'General validation errors that are not attributable to a single field. Empty when valid.',
    })
    .exactOptional(),
  fieldErrors: z
    .array(RequestFieldValidationErrorDTOSchema)
    .meta({
      description:
        'Field-level validation errors, keyed by the failing request field id. Empty when valid.',
    })
    .exactOptional(),
  formErrors: z
    .array(FormValidationErrorDTOSchema)
    .meta({
      description:
        'ProForma form validation errors, if a form was supplied. Empty when valid or no form was present.',
    })
    .exactOptional(),
  reasonKey: z
    .string()
    .meta({
      description:
        'A machine-readable reason key categorising the overall failure. Null when valid.',
    })
    .exactOptional(),
  valid: z
    .boolean()
    .meta({
      description:
        'True when the payload is both structurally and semantically valid and safe to create.',
    })
    .exactOptional(),
})

export type RequestValidationResultDTO = z.infer<typeof RequestValidationResultDTOSchema>

export const ServiceDeskCustomerDTOSchema = z.strictObject({
  accountIds: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'List of users, specified by account IDs, to add to or remove from a service desk.',
    })
    .exactOptional(),
  usernames: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
    })
    .exactOptional(),
})

export type ServiceDeskCustomerDTO = z.infer<typeof ServiceDeskCustomerDTOSchema>

export const ServiceDeskCustomerInviteDTOSchema = z.strictObject({
  displayName: z
    .string()
    .meta({ description: "Customer's name for display in the UI." })
    .exactOptional(),
  email: z.string().meta({ description: "Customer's email address." }).exactOptional(),
})

export type ServiceDeskCustomerInviteDTO = z.infer<typeof ServiceDeskCustomerInviteDTOSchema>

export const SoftwareInfoDTOSchema = z.strictObject({
  _links: SelfLinkDTOSchema.meta({ description: 'REST API URL of the instance.' }).exactOptional(),
  buildChangeSet: z
    .string()
    .meta({ description: 'Reference of the change set included in the build.' })
    .exactOptional(),
  buildDate: DateDTOSchema.meta({ description: 'Date of the current build.' }).exactOptional(),
  isLicensedForUse: z
    .boolean()
    .meta({ description: 'Indicates whether the instance is licensed (true) or not (false).' })
    .exactOptional(),
  platformVersion: z
    .string()
    .meta({ description: 'Jira Platform version upon which Service Desk is based.' })
    .exactOptional(),
  version: z.string().meta({ description: 'Jira Service Management version.' }).exactOptional(),
})

export type SoftwareInfoDTO = z.infer<typeof SoftwareInfoDTOSchema>

export const UsersOrganizationUpdateDTOSchema = z.looseObject({
  accountIds: z
    .array(z.string())
    .meta({
      description:
        'List of customers, specific by account IDs, to add to or remove from the organization.',
    })
    .exactOptional(),
  organizationId: z
    .int32()
    .meta({ description: 'The organizationId in which users need to be added' })
    .exactOptional(),
  usernames: z
    .array(z.string())
    .meta({
      description:
        'This property is no longer available and will be removed from the documentation soon. See the [deprecation notice](https://developer.atlassian.com/cloud/jira/platform/deprecation-notice-user-privacy-api-migration-guide/) for details. Use `accountIds` instead.',
    })
    .exactOptional(),
})

export type UsersOrganizationUpdateDTO = z.infer<typeof UsersOrganizationUpdateDTOSchema>

export const XB3ParentspanidParamsSchema = z.string()
export const XB3SampledParamsSchema = z.enum(['0', '1'])
export const XB3SpanidParamsSchema = z.string()
export const XB3TraceidParamsSchema = z.string()

export const OAuth2SecurityScheme = {
  description: 'OAuth2 scopes for Jira',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.atlassian.com/authorize',
      scopes: {
        'delete:organization.property:jira-service-management':
          'Allows the app to delete organisation entity properties',
        'delete:organization.user:jira-service-management':
          'Allows the app to remove members from organisations',
        'delete:organization:jira-service-management': 'Allows the app to delete organisations',
        'delete:request.feedback:jira-service-management':
          'Allows the app to remove feedback data from requests',
        'delete:request.notification:jira-service-management':
          'Allows the app to remove the subscription status of the user from requests',
        'delete:request.participant:jira-service-management':
          'Allows the app to remove participants (user) data from requests',
        'delete:requesttype.property:jira-service-management':
          'Allows the app to delete request type entity properties',
        'delete:servicedesk.customer:jira-service-management':
          'Allows the app the delete customers from service desks',
        'delete:servicedesk.organization:jira-service-management':
          'Allows the app the delete organisations from service desks',
        'delete:servicedesk.property:jira-service-management':
          'Allows the app to delete service desk entity properties',
        'manage:jira-configuration':
          'Configure Jira settings that require the Jira administrators permission, for example, create projects and custom fields, view workflows, manage issue link types.',
        'manage:jira-project':
          'Create and edit project settings and create new project-level objects, for example, versions, components.',
        'manage:jira-webhook':
          'Manage Jira webhooks. Enables an OAuth app to register and unregister dynamic webhooks in Jira. It also provides for fetching of registered webhooks.',
        'manage:servicedesk-customer':
          'Manage Jira Service Management customers and organizations | Create, manage and delete customers and organizations.<br>Add and remove customers and organizations from service desks.',
        'read:customer:jira-service-management':
          'Allows the app to read customer accounts information',
        'read:jira-user':
          'View user information in Jira that you have access to, including usernames, email addresses, and avatars.',
        'read:jira-work':
          'Read project and issue data. Search for issues and objects associated with issues (such as attachments and worklogs).',
        'read:knowledgebase:jira-service-management':
          'Allows the app to search and list KB articles',
        'read:mail-logs.connectivity:jira-service-management':
          'Allows the app to read email connectivity logs',
        'read:mail-logs.processing:jira-service-management':
          'Allows the app to read incoming email processing logs',
        'read:organization.property:jira-service-management':
          'Allows the app to read organisation entity properties',
        'read:organization.user:jira-service-management':
          'Allows the app to read organisation membership information',
        'read:organization:jira-service-management':
          'Allows the app to read organisation information',
        'read:queue:jira-service-management': 'Allows the app to list queues',
        'read:request.action:jira-service-management':
          'Allows the app to read which actions can be performed on requests',
        'read:request.approval:jira-service-management':
          'Allows the app to read approval data from requests',
        'read:request.attachment:jira-service-management':
          'Allows the app to read attachment data from requests',
        'read:request.comment:jira-service-management':
          'Allows the app to read comment data from requests',
        'read:request.feedback:jira-service-management':
          'Allows the app to read feedback data from requests',
        'read:request.notification:jira-service-management':
          'Allows the app to read the subscription status of the user for requests',
        'read:request.participant:jira-service-management':
          'Allows the app to read participant (user) data from requests',
        'read:request.sla:jira-service-management': 'Allows the app to read SLA data from requests',
        'read:request.status:jira-service-management':
          'Allows the app to read status/transition data from requests',
        'read:request:jira-service-management': 'Allows the app to list & search requests',
        'read:requesttype.property:jira-service-management':
          'Allows the app to read request type desk entity properties',
        'read:requesttype:jira-service-management': 'Allows the app to list & search request types',
        'read:servicedesk-request':
          'Read customer request data, including approvals, attachments, comments, request participants, and status/transitions.<br>Read service desk and request types, including searching for request types and reading request type fields, properties and groups.',
        'read:servicedesk.customer:jira-service-management':
          'Allows the app the list customers of service desks',
        'read:servicedesk.organization:jira-service-management':
          'Allows the app to list organisations to service desks',
        'read:servicedesk.property:jira-service-management':
          'Allows the app to read service desk entity properties',
        'read:servicedesk:jira-service-management': 'Allows the app to list & search service desks',
        'write:customer:jira-service-management':
          'Allows the app to create customer accounts (user)',
        'write:jira-work':
          'Create and edit issues in Jira, post comments, create worklogs, and delete issues.',
        'write:organization.property:jira-service-management':
          'Allows the app to write organisation entity properties',
        'write:organization.user:jira-service-management':
          'Allows the app to add members to organisations',
        'write:organization:jira-service-management': 'Allows the app to create organisations',
        'write:request.approval:jira-service-management':
          'Allows the app to act on approvals of requests (e.g approve, deny, …)',
        'write:request.attachment:jira-service-management':
          'Allows the app to add attachments to requests',
        'write:request.comment:jira-service-management':
          'Allows the app to add comments to requests',
        'write:request.feedback:jira-service-management':
          'Allows the app to write feedback data on requests',
        'write:request.notification:jira-service-management':
          'Allows the app to change the subscription status of the user for requests',
        'write:request.participant:jira-service-management':
          'Allows the app to add participants (user) data from requests',
        'write:request.status:jira-service-management':
          'Allows the app to execute transitions on requests',
        'write:request:jira-service-management': 'Allows the app to create requests',
        'write:requesttype.property:jira-service-management':
          'Allows the app to write request type entity properties',
        'write:requesttype:jira-service-management':
          'Allows the app to create or modify request types',
        'write:servicedesk-request':
          'Create and manage Jira Service Management requests | Create and edit customer requests, including add comments and attachments, approve, share (add request participants), subscribe, and transition.',
        'write:servicedesk.customer:jira-service-management':
          'Allows the app the add customers to service desks',
        'write:servicedesk.organization:jira-service-management':
          'Allows the app the add organisations to service desks',
        'write:servicedesk.property:jira-service-management':
          'Allows the app to write service desk entity properties',
        'write:servicedesk:jira-service-management':
          'Allows the app the add organisations, customers and request types to service desks',
      },
      tokenUrl: 'https://auth.atlassian.com/oauth/token',
    },
  },
  type: 'oauth2',
}
export const BasicAuthSecurityScheme = {
  description: 'You can access this resource via basic auth.',
  scheme: 'basic',
  type: 'http',
}

export const getRestServicedeskapiAssetsWorkspaceHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PagedDTOAssetsWorkspaceDTOSchema,
})

export const postRestServicedeskapiCustomerHandler = defineHandler({
  query: z.object({ strictConflictStatusCode: z.stringbool().exactOptional() }),
  json: CustomerCreateDTOSchema,
  response: UserDTOSchema,
})

export const postRestServicedeskapiCustomerSkipPermissionCheckHandler = defineHandler({
  query: z.object({ strictConflictStatusCode: z.stringbool().exactOptional() }),
  json: CustomerCreateDTOSchema,
  response: UserDTOSchema,
})

export const putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessHandler =
  defineHandler({ param: z.object({ accountId: z.string() }), response: z.any() })

export const getRestServicedeskapiInfoHandler = defineHandler({ response: SoftwareInfoDTOSchema })

export const getRestServicedeskapiInsightWorkspaceHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: PagedDTOInsightWorkspaceDTOSchema,
})

export const getRestServicedeskapiKnowledgebaseArticleHandler = defineHandler({
  query: z.object({
    query: z.string(),
    highlight: z.stringbool().default(false),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    prev: z.stringbool().default(false).exactOptional(),
  }),
  response: PagedDTOArticleDTOSchema,
})

export const getRestServicedeskapiKnowledgebaseArticleViewPageIdHandler = defineHandler({
  param: z.object({ pageId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.string(),
})

export const getRestServicedeskapiOrganizationHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  response: PagedDTOOrganizationDTOSchema,
})

export const postRestServicedeskapiOrganizationHandler = defineHandler({
  json: OrganizationCreateDTOSchema,
  response: OrganizationDTOSchema,
})

export const getRestServicedeskapiOrganizationOrganizationIdHandler = defineHandler({
  param: z.object({
    organizationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: OrganizationDTOSchema,
})

export const deleteRestServicedeskapiOrganizationOrganizationIdHandler = defineHandler({
  param: z.object({
    organizationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getRestServicedeskapiOrganizationOrganizationIdPropertyHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: PropertyKeysSchema,
})

export const getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), propertyKey: z.string() }),
    response: EntityPropertySchema,
  })

export const putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), propertyKey: z.string() }),
    json: z.any(),
    response: z.any(),
  })

export const deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler =
  defineHandler({ param: z.object({ organizationId: z.string(), propertyKey: z.string() }) })

export const getRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: z.object({
    organizationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOUserDTOSchema,
})

export const postRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: z.object({
    organizationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: UsersOrganizationUpdateDTOSchema,
})

export const deleteRestServicedeskapiOrganizationOrganizationIdUserHandler = defineHandler({
  param: z.object({
    organizationId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: UsersOrganizationUpdateDTOSchema,
})

export const getRestServicedeskapiRequestHandler = defineHandler({
  query: z.object({
    searchTerm: z.string().exactOptional(),
    requestOwnership: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
    requestStatus: z.string().exactOptional(),
    approvalStatus: z.string().exactOptional(),
    organizationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    serviceDeskId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    requestTypeId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOCustomerRequestDTOSchema,
})

export const postRestServicedeskapiRequestHandler = defineHandler({
  json: RequestCreateDTOSchema,
  response: CustomerRequestDTOSchema,
})

export const postRestServicedeskapiRequestValidateHandler = defineHandler({
  json: RequestCreateDTOSchema,
  response: RequestValidationResultDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
  }),
  response: CustomerRequestDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOApprovalDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler = defineHandler({
  param: z.object({
    issueIdOrKey: z.string(),
    approvalId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ApprovalDTOSchema,
})

export const postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler = defineHandler({
  param: z.object({
    issueIdOrKey: z.string(),
    approvalId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  json: ApprovalDecisionRequestDTOSchema,
  response: ApprovalDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50),
  }),
  response: PagedDTOAttachmentDTOSchema,
})

export const postRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: AttachmentCreateDTOSchema,
  response: AttachmentCreateResultDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), attachmentId: z.coerce.bigint().pipe(z.int64()) }),
  response: z.any(),
})

export const getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailHandler =
  defineHandler({
    param: z.object({ issueIdOrKey: z.string(), attachmentId: z.coerce.bigint().pipe(z.int64()) }),
    response: z.any(),
  })

export const getRestServicedeskapiRequestIssueIdOrKeyCommentHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    public: z.stringbool().exactOptional(),
    internal: z.stringbool().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOCommentDTOSchema,
})

export const postRestServicedeskapiRequestIssueIdOrKeyCommentHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: CommentCreateDTOSchema,
  response: CommentDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), commentId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
  }),
  response: CommentDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentHandler =
  defineHandler({
    param: z.object({ issueIdOrKey: z.string(), commentId: z.coerce.bigint().pipe(z.int64()) }),
    query: z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    response: PagedDTOAttachmentDTOSchema,
  })

export const getRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  response: RequestNotificationSubscriptionDTOSchema,
})

export const putRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
})

export const deleteRestServicedeskapiRequestIssueIdOrKeyNotificationHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
})

export const getRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOUserDTOSchema,
})

export const postRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: RequestParticipantUpdateDTOSchema,
  response: PagedDTOUserDTOSchema,
})

export const deleteRestServicedeskapiRequestIssueIdOrKeyParticipantHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: RequestParticipantUpdateDTOSchema,
  response: PagedDTOUserDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeySlaHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOSlaInformationDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string(), slaMetricId: z.coerce.bigint().pipe(z.int64()) }),
  response: SlaInformationDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyStatusHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOCustomerRequestStatusDTOSchema,
})

export const getRestServicedeskapiRequestIssueIdOrKeyTransitionHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOCustomerTransitionDTOSchema,
})

export const postRestServicedeskapiRequestIssueIdOrKeyTransitionHandler = defineHandler({
  param: z.object({ issueIdOrKey: z.string() }),
  json: CustomerTransitionExecutionDTOSchema,
})

export const getRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: z.object({ requestIdOrKey: z.string() }),
  response: CSATFeedbackFullDTOSchema,
})

export const postRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: z.object({ requestIdOrKey: z.string() }),
  json: CSATFeedbackFullDTOSchema,
  response: CSATFeedbackFullDTOSchema,
})

export const deleteRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler = defineHandler({
  param: z.object({ requestIdOrKey: z.string() }),
  response: z.any(),
})

export const getRestServicedeskapiRequesttypeHandler = defineHandler({
  query: z.object({
    searchQuery: z.string().exactOptional(),
    serviceDeskId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
    includeHiddenRequestTypesInSearch: z.stringbool().default(false).exactOptional(),
    restrictionStatus: z.string().exactOptional(),
  }),
  response: PagedDTORequestTypeDTOSchema,
})

export const getRestServicedeskapiServicedeskHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOServiceDeskDTOSchema,
})

export const getRestServicedeskapiServicedeskServiceDeskIdHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  response: ServiceDeskDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileHandler =
  defineHandler({
    param: z.object({ serviceDeskId: z.string() }),
    form: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.strictObject({
          bytes: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .exactOptional(),
          contentType: z.string().exactOptional(),
          empty: z.stringbool().exactOptional(),
          inputStream: z.object({}).exactOptional(),
          name: z.string().exactOptional(),
          originalFilename: z.string().exactOptional(),
          resource: z
            .strictObject({
              contentAsByteArray: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                )
                .exactOptional(),
              description: z.string().exactOptional(),
              file: z.file().exactOptional(),
              filename: z.string().exactOptional(),
              inputStream: z.object({}).exactOptional(),
              open: z.stringbool().exactOptional(),
              readable: z.stringbool().exactOptional(),
              uri: z.url().exactOptional(),
              url: z.url().exactOptional(),
            })
            .exactOptional(),
          size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        }),
      ),
    ),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  query: z.object({
    query: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOUserDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  json: ServiceDeskCustomerDTOSchema,
})

export const deleteRestServicedeskapiServicedeskServiceDeskIdCustomerHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  json: ServiceDeskCustomerDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerInviteHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  query: z.object({ strictConflictStatusCode: z.stringbool().exactOptional() }),
  json: ServiceDeskCustomerInviteDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckHandler =
  defineHandler({
    param: z.object({ serviceDeskId: z.string() }),
    json: ServiceDeskCustomerDTOSchema,
    response: z.any(),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleHandler =
  defineHandler({
    param: z.object({ serviceDeskId: z.string() }),
    query: z.object({
      query: z.string(),
      highlight: z.stringbool().default(false).exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      prev: z.stringbool().default(false).exactOptional(),
    }),
    response: PagedDTOArticleDTOSchema,
  })

export const getRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    accountId: z.string().exactOptional(),
  }),
  response: PagedDTOOrganizationDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  json: OrganizationServiceDeskUpdateDTOSchema,
})

export const deleteRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  json: OrganizationServiceDeskUpdateDTOSchema,
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  query: z.object({
    includeCount: z.stringbool().default(false).exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOQueueDTOSchema,
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string(), queueId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ includeCount: z.stringbool().default(false).exactOptional() }),
  response: QueueDTOSchema,
})

export const getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string(), queueId: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTOIssueBeanSchema,
})

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  query: z.object({
    groupId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().default('')),
      )
      .exactOptional(),
    searchQuery: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    includeHiddenRequestTypesInSearch: z.stringbool().default(false).exactOptional(),
    restrictionStatus: z.string().exactOptional(),
  }),
  response: PagedDTORequestTypeDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  json: RequestTypeCreateDTOSchema,
  response: RequestTypeDTOSchema,
})

export const postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckHandler =
  defineHandler({
    param: z.object({ serviceDeskId: z.string() }),
    json: RequestTypePermissionCheckRequestDTOSchema,
    response: RequestTypePermissionCheckResponseSchema,
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler =
  defineHandler({
    param: z.object({ serviceDeskId: z.string(), requestTypeId: z.string() }),
    query: z.object({
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().default('')),
        )
        .exactOptional(),
    }),
    response: RequestTypeDTOSchema,
  })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler =
  defineHandler({
    param: z.object({
      serviceDeskId: z.string(),
      requestTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldHandler =
  defineHandler({
    param: z.object({
      serviceDeskId: z.string(),
      requestTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
    query: z.object({
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().default('')),
        )
        .exactOptional(),
    }),
    response: CustomerRequestCreateMetaDTOSchema,
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyHandler =
  defineHandler({
    param: z.object({
      requestTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      serviceDeskId: z.string(),
    }),
    response: PropertyKeysSchema,
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: z.object({
      serviceDeskId: z.string(),
      requestTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      propertyKey: z.string(),
    }),
    response: EntityPropertySchema,
  })

export const putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: z.object({
      serviceDeskId: z.string(),
      requestTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      propertyKey: z.string(),
    }),
    response: z.any(),
  })

export const deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler =
  defineHandler({
    param: z.object({
      serviceDeskId: z.string(),
      requestTypeId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      propertyKey: z.string(),
    }),
  })

export const getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupHandler = defineHandler({
  param: z.object({ serviceDeskId: z.string() }),
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: PagedDTORequestTypeGroupDTOSchema,
})
