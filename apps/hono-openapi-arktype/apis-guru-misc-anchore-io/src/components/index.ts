import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccessCredentialSchema = type({
  'created_at?': type('string').describe('The timestamp of creation of the credential'),
  type: type("'password'").describe('The type of credential'),
  value: type('string').describe('The credential value (e.g. the password)'),
})
  .describe(
    "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
  )
  .configure({ ref: 'AccessCredential' })

export type AccessCredential = typeof AccessCredentialSchema.infer

export const AccountSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the account was created'),
  'email?': type('string').describe('Optional email address associated with the account'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp of the last update to the account metadata itself (not users or creds)',
  ),
  name: type('string').describe('The account identifier, not updatable after creation'),
  'state?': type("'enabled' | 'disabled' | 'deleting'").describe(
    'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
  ),
  'type?': type("'user' | 'admin' | 'service'").describe(
    "The user type (admin vs user). If not specified in a POST request, 'user' is default",
  ),
})
  .describe('Account information')
  .configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const AccountCreationRequestSchema = type({
  'email?': type('string')
    .and(
      /[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
    )
    .describe('An optional email to associate with the account for contact purposes'),
  name: type('string')
    .and(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
    .describe(
      'The account name to use. This will identify the account and must be globally unique in the system.',
    ),
})
  .describe('An account to create/add to the system. If already exists will return 400.')
  .configure({ ref: 'AccountCreationRequest' })

export type AccountCreationRequest = typeof AccountCreationRequestSchema.infer

export const AccountListSchema = type(AccountSchema).array().configure({ ref: 'AccountList' })

export type AccountList = typeof AccountListSchema.infer

export const AccountStatusSchema = type({
  'state?': type("'enabled' | 'disabled'").describe('The status of the account'),
})
  .describe('A summary of account status')
  .configure({ ref: 'AccountStatus' })

export type AccountStatus = typeof AccountStatusSchema.infer

export const AnalysisArchiveAddResultSchema = type({
  'detail?': type('string').describe('Details on the status, e.g. the error message'),
  'digest?': type('string').describe('The image digest requested to be added'),
  'status?': type("'archived' | 'archiving' | 'error'").describe(
    "The status of the archive add operation. Typically either 'archived' or 'error'",
  ),
})
  .describe('The result of adding a single digest to the archive')
  .configure({ ref: 'AnalysisArchiveAddResult' })

export type AnalysisArchiveAddResult = typeof AnalysisArchiveAddResultSchema.infer

export const AddAnalysisArchiveResultSchema = type(AnalysisArchiveAddResultSchema)
  .array()
  .describe('List of analysis archive add results')
  .configure({ ref: 'AddAnalysisArchiveResult' })

export type AddAnalysisArchiveResult = typeof AddAnalysisArchiveResultSchema.infer

export const ImageSelectorSchema = type({
  'registry?': type('string').describe(
    'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
  ),
  'repository?': type('string').describe(
    'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
  ),
  'tag?': type('string').describe(
    'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
  ),
})
  .describe(
    'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
  )
  .configure({ ref: 'ImageSelector' })

export type ImageSelector = typeof ImageSelectorSchema.infer

export const AnalysisArchiveTransitionRuleExcludeSchema = type({
  'expiration_days?': type('number.integer').describe(
    'How long the image selected will be excluded from the archive transition',
  ),
  'selector?': ImageSelectorSchema,
})
  .describe('Which Images to exclude from auto-archiving logic')
  .configure({ ref: 'AnalysisArchiveTransitionRuleExclude' })

export type AnalysisArchiveTransitionRuleExclude =
  typeof AnalysisArchiveTransitionRuleExcludeSchema.infer

export const AnalysisArchiveTransitionRuleSchema = type({
  'analysis_age_days?': type('number.integer').describe(
    'Matches if the analysis is strictly older than this number of days',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'exclude?': AnalysisArchiveTransitionRuleExcludeSchema,
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'max_images_per_account?': type('number.integer').describe(
    'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
  ),
  'rule_id?': type('string').describe('Unique identifier for archive rule'),
  'selector?': ImageSelectorSchema,
  'system_global?': type('boolean').describe(
    'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
  ),
  'tag_versions_newer?': type('number.integer').describe(
    'Number of images mapped to the tag that are newer',
  ),
  transition: type("'archive' | 'delete'").describe(
    'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
  ),
})
  .describe('A rule for auto-archiving image analysis by time and/or tag-history')
  .configure({ ref: 'AnalysisArchiveTransitionRule' })

export type AnalysisArchiveTransitionRule = typeof AnalysisArchiveTransitionRuleSchema.infer

export const AnalysisArchiveRulesSchema = type(AnalysisArchiveTransitionRuleSchema)
  .array()
  .describe(
    'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
  )
  .configure({ ref: 'AnalysisArchiveRules' })

export type AnalysisArchiveRules = typeof AnalysisArchiveRulesSchema.infer

export const AnalysisArchiveRulesSummarySchema = type({
  'count?': type('number.integer').describe('The number of rules for this account'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The newest last_updated timestamp from the set of rules'),
})
  .describe('Summary of the transition rule set')
  .configure({ ref: 'AnalysisArchiveRulesSummary' })

export type AnalysisArchiveRulesSummary = typeof AnalysisArchiveRulesSummarySchema.infer

export const AnalysisArchiveSourceSchema = type(
  type({
    digest: type('string')
      .and(/^sha256:[a-fA-F0-9]{64}$/)
      .describe(
        'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
      ),
  }),
)
  .or('null')
  .describe(
    'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
  )
  .configure({ ref: 'AnalysisArchiveSource' })

export type AnalysisArchiveSource = typeof AnalysisArchiveSourceSchema.infer

export const AnalysisArchiveSummarySchema = type({
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the most recent archived image'),
  'total_data_bytes?': type('number.integer').describe(
    'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
  ),
  'total_image_count?': type('number.integer').describe(
    'The number of unique images (digests) in the archive',
  ),
  'total_tag_count?': type('number.integer').describe(
    'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
  ),
})
  .describe(
    'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
  )
  .configure({ ref: 'AnalysisArchiveSummary' })

export type AnalysisArchiveSummary = typeof AnalysisArchiveSummarySchema.infer

export const AnalysisArchiveTransitionHistorySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'imageDigest?': 'string',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rule_id?': 'string',
  'transition?': "'archive' | 'delete'",
  'transition_task_id?': type('string').describe('The task that created & updated this entry'),
})
  .describe('A rule for auto-archiving image analysis by time and/or tag-history')
  .configure({ ref: 'AnalysisArchiveTransitionHistory' })

export type AnalysisArchiveTransitionHistory = typeof AnalysisArchiveTransitionHistorySchema.infer

export const AnalysisUpdateEvalSchema = type({
  'analysis_status?': 'string',
  'annotations?': type({}),
  'image_digest?': 'string',
})
  .describe('Evaluation Results for an entity (current or last)')
  .configure({ ref: 'AnalysisUpdateEval' })

export type AnalysisUpdateEval = typeof AnalysisUpdateEvalSchema.infer

export const NotificationBaseSchema = type({
  'created_at?': 'number.integer',
  'dataId?': 'string',
  'last_updated?': 'number.integer',
  'max_tries?': 'number.integer',
  'queueId?': 'string',
  'record_state_key?': 'string',
  'record_state_val?': 'string | null',
  'tries?': 'number.integer',
  'userId?': 'string',
})
  .describe('base object for Notifications (every notification has this basic structure)')
  .configure({ ref: 'NotificationBase' })

export type NotificationBase = typeof NotificationBaseSchema.infer

export const BaseNotificationDataSchema = type({
  'notification_type?': 'string',
  'notification_user?': 'string',
  'notification_user_email?': 'string',
})
  .describe('Every notification has a payload, which follows this basic structure')
  .configure({ ref: 'BaseNotificationData' })

export type BaseNotificationData = typeof BaseNotificationDataSchema.infer

export const GenericNotificationPayloadSchema = type({
  'notificationId?': 'string',
  'subscription_key?': 'string',
  'subscription_type?': 'string',
  'userId?': 'string',
})
  .describe('Parent class for Notification Payloads')
  .configure({ ref: 'GenericNotificationPayload' })

export type GenericNotificationPayload = typeof GenericNotificationPayloadSchema.infer

export const AnalysisUpdateNotificationPayloadSchema = type(GenericNotificationPayloadSchema)
  .and(
    type({
      'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
      'curr_eval?': AnalysisUpdateEvalSchema,
      'last_eval?': AnalysisUpdateEvalSchema,
    }),
  )
  .configure({ ref: 'AnalysisUpdateNotificationPayload' })

export type AnalysisUpdateNotificationPayload = typeof AnalysisUpdateNotificationPayloadSchema.infer

export const AnalysisUpdateNotificationDataSchema = type(BaseNotificationDataSchema)
  .and(type({ 'notification_payload?': AnalysisUpdateNotificationPayloadSchema }))
  .configure({ ref: 'AnalysisUpdateNotificationData' })

export type AnalysisUpdateNotificationData = typeof AnalysisUpdateNotificationDataSchema.infer

export const AnalysisUpdateNotificationSchema = type(NotificationBaseSchema)
  .and(
    type({ 'data?': AnalysisUpdateNotificationDataSchema }).describe(
      'The Notification Object definition for Tag Update Notifications',
    ),
  )
  .configure({ ref: 'AnalysisUpdateNotification' })

export type AnalysisUpdateNotification = typeof AnalysisUpdateNotificationSchema.infer

export const AnchoreErrorCodeSchema = type({
  'description?': type('string').describe('Description of the error code'),
  'name?': type('string').describe('Error code name'),
})
  .describe('A description of an anchore error code (name, description)')
  .configure({ ref: 'AnchoreErrorCode' })

export type AnchoreErrorCode = typeof AnchoreErrorCodeSchema.infer

export const ImageContentSchema = type({})
  .describe(
    'A metadata content record for a specific image, containing different content type entries',
  )
  .configure({ ref: 'ImageContent' })

export type ImageContent = typeof ImageContentSchema.infer

export const ImageDetailSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dockerfile?': 'string | null',
  'fulldigest?': type('string').describe(
    'Full docker-pullable digest string including the registry url and repository necessary get the image',
  ),
  'fulltag?': type('string').describe('Full docker-pullable tag string referencing the image'),
  'imageDigest?': type('string').describe(
    'The parent Anchore Image record to which this detail maps',
  ),
  'imageId?': 'string',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'registry?': 'string',
  'repo?': 'string',
  'userId?': 'string',
})
  .describe(
    'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
  )
  .configure({ ref: 'ImageDetail' })

export type ImageDetail = typeof ImageDetailSchema.infer

export const AnchoreImageSchema = type({
  'analysis_status?': type(
    "'not_analyzed' | 'analyzing' | 'analyzed' | 'analysis_failed'",
  ).describe('A state value for the current status of the analysis progress of the image'),
  'annotations?': type({}),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'imageDigest?': 'string',
  'image_content?': ImageContentSchema,
  'image_detail?': type(ImageDetailSchema)
    .array()
    .describe('Details specific to an image reference and type such as tag and image source'),
  'image_status?': type("'active' | 'inactive' | 'disabled'").describe('State of the image'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'record_version?': type('string').describe(
    'The version of the record, used for internal schema updates and data migrations.',
  ),
  'userId?': 'string',
})
  .describe(
    'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
  )
  .configure({ ref: 'AnchoreImage' })

export type AnchoreImage = typeof AnchoreImageSchema.infer

export const AnchoreImageListSchema = type(AnchoreImageSchema)
  .array()
  .describe('A list of Anchore Images')
  .configure({ ref: 'AnchoreImageList' })

export type AnchoreImageList = typeof AnchoreImageListSchema.infer

export const AnchoreImageTagSummarySchema = type({
  'analysis_status?': 'string',
  'analyzed_at?': 'number.integer',
  'created_at?': 'number.integer',
  'fulltag?': 'string',
  'imageDigest?': 'string',
  'imageId?': 'string',
  'image_status?': 'string',
  'parentDigest?': 'string',
  'tag_detected_at?': 'number.integer',
})
  .describe('A unique image in the engine.')
  .configure({ ref: 'AnchoreImageTagSummary' })

export type AnchoreImageTagSummary = typeof AnchoreImageTagSummarySchema.infer

export const AnchoreImageTagSummaryListSchema = type(AnchoreImageTagSummarySchema)
  .array()
  .describe('a list of AnchoreImageTagSummary objects')
  .configure({ ref: 'AnchoreImageTagSummaryList' })

export type AnchoreImageTagSummaryList = typeof AnchoreImageTagSummaryListSchema.infer

export const AnnotationsSchema = type({})
  .describe('Simple key/value pairs where the value may be optional')
  .configure({ ref: 'Annotations' })

export type Annotations = typeof AnnotationsSchema.infer

export const ApiErrorResponseSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'detail?': type({}).describe(
    'Details structure for additional information about the error if available. Content and structure will be error specific.',
  ),
  'error_type?': 'string',
  'message?': 'string',
})
  .describe('Generic HTTP API error response')
  .configure({ ref: 'ApiErrorResponse' })

export type ApiErrorResponse = typeof ApiErrorResponseSchema.infer

export const ArchiveSummarySchema = type({
  'images?': AnalysisArchiveSummarySchema,
  'rules?': AnalysisArchiveRulesSummarySchema,
})
  .describe(
    "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
  )
  .configure({ ref: 'ArchiveSummary' })

export type ArchiveSummary = typeof ArchiveSummarySchema.infer

export const TagEntrySchema = type({
  'detected_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
  ),
  'pullstring?': type('string').describe(
    'The pullable string for the tag. E.g. "docker.io/library/node:latest"',
  ),
  'registry?': type('string').describe('The registry hostname:port section of the pull string'),
  'repository?': type('string').describe('The repository section of the pull string'),
  'tag?': type('string').describe('The tag-only section of the pull string'),
})
  .describe('A docker-pullable tag value as well as deconstructed components')
  .configure({ ref: 'TagEntry' })

export type TagEntry = typeof TagEntrySchema.infer

export const ArchivedAnalysisSchema = type({
  'analyzed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'annotations?': type({}).describe('User provided annotations as key-value pairs'),
  'archive_size_bytes?': type('number.integer').describe(
    'The size, in bytes, of the analysis archive file',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'imageDigest?': type('string').describe(
    'The image digest (digest of the manifest describing the image, per docker spec)',
  ),
  'image_detail?': type(TagEntrySchema)
    .array()
    .describe('List of tags associated with the image digest'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parentDigest?': type('string').describe(
    'The digest of a parent manifest (for manifest-list images)',
  ),
  'status?': type("'archiving' | 'archived' | 'deleting' | 'deleted'").describe(
    'The archival status',
  ),
}).configure({ ref: 'ArchivedAnalysis' })

export type ArchivedAnalysis = typeof ArchivedAnalysisSchema.infer

export const ArchivedAnalysesSchema = type(ArchivedAnalysisSchema)
  .array()
  .describe('List of archived analyses')
  .configure({ ref: 'ArchivedAnalyses' })

export type ArchivedAnalyses = typeof ArchivedAnalysesSchema.infer

export const CVSSV2ScoresSchema = type({
  'base_score?': 'number | null',
  'exploitability_score?': 'number | null',
  'impact_score?': 'number | null',
}).configure({ ref: 'CVSSV2Scores' })

export type CVSSV2Scores = typeof CVSSV2ScoresSchema.infer

export const CVSSV3ScoresSchema = type({
  'base_score?': 'number | null',
  'exploitability_score?': 'number | null',
  'impact_score?': 'number | null',
}).configure({ ref: 'CVSSV3Scores' })

export type CVSSV3Scores = typeof CVSSV3ScoresSchema.infer

export const ContentFilesResponseSchema = type({
  'content?': type(
    type({
      'filename?': 'string',
      'gid?': 'number.integer',
      'linkdest?': 'string | null',
      'mode?': 'string',
      'sha256?': 'string | null',
      'size?': 'number.integer',
      'type?': 'string',
      'uid?': 'number.integer',
    }),
  ).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
})
  .describe('File content listings from images')
  .configure({ ref: 'ContentFilesResponse' })

export type ContentFilesResponse = typeof ContentFilesResponseSchema.infer

export const ContentJAVAPackageResponseSchema = type({
  'content?': type(
    type({
      'cpes?': type('string[]').describe(
        'A list of Common Platform Enumerations that may uniquely identify the package',
      ),
      'implementation-version?': 'string',
      'location?': 'string',
      'maven-version?': 'string',
      'origin?': 'string',
      'package?': 'string',
      'specification-version?': 'string',
      'type?': 'string',
    }),
  ).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
})
  .describe('Java package content listings from images')
  .configure({ ref: 'ContentJAVAPackageResponse' })

export type ContentJAVAPackageResponse = typeof ContentJAVAPackageResponseSchema.infer

export const MalwareScanSchema = type({
  'enabled?': type('boolean').describe('Indicates if the scanner is enabled'),
  'findings?': type(
    type({
      'path?': type('string').describe("A path for a file in the image's rootfs"),
      'signature?': type('string').describe('The malware signature found at the path'),
    }),
  ).array(),
  'metadata?': type({}).describe(
    'Open schema for scanner-specific metadata related to the scan result',
  ),
  'scanner?': type('string').describe('The name of the scanner that produced the finding'),
})
  .describe('A single scan from a scanner')
  .configure({ ref: 'MalwareScan' })

export type MalwareScan = typeof MalwareScanSchema.infer

export const ContentMalwareResponseSchema = type({
  'content?': type(MalwareScanSchema)
    .array()
    .describe('List of malware scan results, one per scanner configured to run'),
  'content_type?': 'string',
  'imageDigest?': 'string',
})
  .describe('Malware listing response')
  .configure({ ref: 'ContentMalwareResponse' })

export type ContentMalwareResponse = typeof ContentMalwareResponseSchema.infer

export const ContentPackageResponseSchema = type({
  'content?': type(
    type({
      'cpes?': type('string[]').describe(
        'A list of Common Platform Enumerations that may uniquely identify the package',
      ),
      'license?': type('string').describe("Deprecated in favor of the 'licenses' field\""),
      'licenses?': 'string[]',
      'location?': 'string',
      'origin?': 'string',
      'package?': 'string',
      'size?': 'string',
      'type?': 'string',
      'version?': 'string',
    }),
  ).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
})
  .describe('Package content listings from images')
  .configure({ ref: 'ContentPackageResponse' })

export type ContentPackageResponse = typeof ContentPackageResponseSchema.infer

export const ContentResponseSchema = type({
  'content?': type(type({})).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
})
  .describe('Generic wrapper for content listings from images')
  .configure({ ref: 'ContentResponse' })

export type ContentResponse = typeof ContentResponseSchema.infer

export const CredentialListSchema = type(AccessCredentialSchema)
  .array()
  .configure({ ref: 'CredentialList' })

export type CredentialList = typeof CredentialListSchema.infer

export const DeleteImageResponseSchema = type({
  'detail?': 'string',
  digest: 'string',
  status: type("'not_found' | 'deleting' | 'delete_failed'").describe(
    'Current status of the image deletion',
  ),
})
  .describe('Image deletion response containing status and details')
  .configure({ ref: 'DeleteImageResponse' })

export type DeleteImageResponse = typeof DeleteImageResponseSchema.infer

export const DeleteImageResponseListSchema = type(DeleteImageResponseSchema)
  .array()
  .describe('A list of delete image responses')
  .configure({ ref: 'DeleteImageResponseList' })

export type DeleteImageResponseList = typeof DeleteImageResponseListSchema.infer

export const EventDescriptionSchema = type({
  'message?': type('string').describe('The message associated with the event type'),
  'name?': type('string').describe(
    'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
  ),
  'resource_type?': type('string').describe('The type of resource this event is generated from'),
  'type?': type('string').describe(
    'The fully qualified event type as would be seen in the event payload',
  ),
})
  .describe('A description of an event type')
  .configure({ ref: 'EventDescription' })

export type EventDescription = typeof EventDescriptionSchema.infer

export const EventSubcategorySchema = type({
  'description?': 'string',
  'events?': type(EventDescriptionSchema).array(),
  'name?': 'string',
})
  .describe('A collection of events related to each other')
  .configure({ ref: 'EventSubcategory' })

export type EventSubcategory = typeof EventSubcategorySchema.infer

export const EventCategorySchema = type({
  'category?': 'string',
  'description?': 'string',
  'subcategories?': type(EventSubcategorySchema).array(),
})
  .describe('A collection of event subcategories')
  .configure({ ref: 'EventCategory' })

export type EventCategory = typeof EventCategorySchema.infer

export const EventResponseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'event?': type({
    'category?': 'string',
    'details?': type({}),
    'level?': 'string',
    'message?': 'string',
    'resource?': type({ 'id?': 'string', 'type?': 'string', 'user_id?': 'string' }),
    'source?': type({
      'base_url?': 'string',
      'hostid?': 'string',
      'request_id?': 'string',
      'servicename?': 'string',
    }),
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'type?': 'string',
  }),
  'generated_uuid?': 'string',
})
  .describe(
    'A record of occurance of an asynchronous event triggered either by system or by user activity',
  )
  .configure({ ref: 'EventResponse' })

export type EventResponse = typeof EventResponseSchema.infer

export const EventTypesListSchema = type(EventCategorySchema)
  .array()
  .describe('Array of EventCategory objects')
  .configure({ ref: 'EventTypesList' })

export type EventTypesList = typeof EventTypesListSchema.infer

export const EventsListSchema = type({
  'item_count?': type('number.integer').describe('Number of events in this page'),
  'next_page?': type('boolean').describe(
    'Boolean flag, True indicates there are more events and False otherwise',
  ),
  'page?': type('number.integer').describe('Page number of this result set'),
  'results?': type(EventResponseSchema).array().describe('List of events'),
})
  .describe('Response envelope for paginated listing of events')
  .configure({ ref: 'EventsList' })

export type EventsList = typeof EventsListSchema.infer

export const FeedGroupMetadataSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_sync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string',
  'record_count?': 'number.integer',
}).configure({ ref: 'FeedGroupMetadata' })

export type FeedGroupMetadata = typeof FeedGroupMetadataSchema.infer

export const FeedMetadataSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the metadata record was created in engine (first seen on source)'),
  'groups?': type(FeedGroupMetadataSchema).array(),
  'last_full_sync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': type('string').describe('name of the feed'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the metadata was last updated'),
})
  .describe('Metadata on a single feed based on what the engine finds from querying the endpoints')
  .configure({ ref: 'FeedMetadata' })

export type FeedMetadata = typeof FeedMetadataSchema.infer

export const GroupSyncResultSchema = type({
  'group?': type('string').describe('The name of the group'),
  'status?': "'success' | 'failure'",
  'total_time_seconds?': type('number').describe('The duration of the group sync in seconds'),
  'updated_image_count?': type('number.integer').describe(
    "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
  ),
  'updated_record_count?': type('number.integer').describe(
    'The number of feed data records synced down as either updates or new records',
  ),
}).configure({ ref: 'GroupSyncResult' })

export type GroupSyncResult = typeof GroupSyncResultSchema.infer

export const FeedSyncResultSchema = type({
  'feed?': type('string').describe('The name of the feed synced'),
  'groups?': type(GroupSyncResultSchema).array().describe('Array of group sync results'),
  'status?': type("'success' | 'failure'").describe('The result of the sync operations, either co'),
  'total_time_seconds?': type('number').describe(
    'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
  ),
})
  .describe('The result of a sync of a single feed')
  .configure({ ref: 'FeedSyncResult' })

export type FeedSyncResult = typeof FeedSyncResultSchema.infer

export const FeedSyncResultsSchema = type(FeedSyncResultSchema)
  .array()
  .describe(
    'An array of feed sync summaries representing the result of an explicit feed sync operation',
  )
  .configure({ ref: 'FeedSyncResults' })

export type FeedSyncResults = typeof FeedSyncResultsSchema.infer

export const RegexContentMatchSchema = type({
  'lines?': type('number.integer[]').describe(
    'A list of line numbers in the file that matched the regex',
  ),
  'name?': type('string').describe('The name associated with the regular expression'),
  'regex?': type('string').describe('The regular expression used for the match'),
})
  .describe('Match of a named regex on a file')
  .configure({ ref: 'RegexContentMatch' })

export type RegexContentMatch = typeof RegexContentMatchSchema.infer

export const FileContentSearchResultSchema = type({
  'matches?': type(RegexContentMatchSchema).array(),
  'path?': 'string',
})
  .describe('The retrieved file entry including content (b64 encoded)')
  .configure({ ref: 'FileContentSearchResult' })

export type FileContentSearchResult = typeof FileContentSearchResultSchema.infer

export const FileContentSearchListSchema = type(FileContentSearchResultSchema)
  .array()
  .describe('Simple array of RetrievedFileMetadata objects')
  .configure({ ref: 'FileContentSearchList' })

export type FileContentSearchList = typeof FileContentSearchListSchema.infer

export const TriggerParamSpecSchema = type({
  'description?': 'string',
  'example?': type('string | null').describe(
    'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
  ),
  'name?': type('string').describe('Parameter name as it appears in policy document'),
  'required?': type('boolean').describe('Is this a required parameter or optional'),
  'state?': type("'active' | 'deprecated' | 'eol'").describe('State of the trigger parameter'),
  'superceded_by?': type('string | null').describe(
    'The name of another trigger that supercedes this on functionally if this is deprecated',
  ),
  'validator?': type({}).describe(
    'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
  ),
}).configure({ ref: 'TriggerParamSpec' })

export type TriggerParamSpec = typeof TriggerParamSpecSchema.infer

export const TriggerSpecSchema = type({
  'description?': type('string').describe(
    'Trigger description for what it tests and when it will fire during evaluation',
  ),
  'name?': type('string').describe('Name of the trigger as it would appear in a policy document'),
  'parameters?': type(TriggerParamSpecSchema)
    .array()
    .describe('The list of parameters that are valid for this trigger'),
  'state?': type("'active' | 'deprecated' | 'eol'").describe('State of the trigger'),
  'superceded_by?': type('string | null').describe(
    'The name of another trigger that supercedes this on functionally if this is deprecated',
  ),
})
  .describe('Definition of a trigger and its parameters')
  .configure({ ref: 'TriggerSpec' })

export type TriggerSpec = typeof TriggerSpecSchema.infer

export const GateSpecSchema = type({
  'description?': type('string').describe('Description of the gate'),
  'name?': type('string').describe('Gate name, as it would appear in a policy document'),
  'state?': type("'active' | 'deprecated' | 'eol'").describe(
    "State of the gate and transitively all triggers it contains if not 'active'",
  ),
  'superceded_by?': type('string | null').describe(
    'The name of another trigger that supercedes this on functionally if this is deprecated',
  ),
  'triggers?': type(TriggerSpecSchema)
    .array()
    .describe('List of the triggers that can fire for this Gate'),
})
  .describe(
    'A description of the set of gates available in this engine and the triggers and parameters supported',
  )
  .configure({ ref: 'GateSpec' })

export type GateSpec = typeof GateSpecSchema.infer

export const ImageAnalysisReferencesSchema = type(type('string').describe('Image digest'))
  .array()
  .describe('List of image digests to archive')
  .configure({ ref: 'ImageAnalysisReferences' })

export type ImageAnalysisReferences = typeof ImageAnalysisReferencesSchema.infer

export const ImageAnalysisReportSchema = type({})
  .describe('Analysis report json to be imported')
  .configure({ ref: 'ImageAnalysisReport' })

export type ImageAnalysisReport = typeof ImageAnalysisReportSchema.infer

export const RegistryDigestSourceSchema = type(
  type({
    'creation_timestamp_override?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
    ),
    'dockerfile?': type('string')
      .and(/^[a-zA-Z0-9+\/=]+$/)
      .describe('Base64 encoded content of the dockerfile used to build the image, if available.'),
    pullstring: type('string').describe(
      'A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)',
    ),
    tag: type('string').describe(
      'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
    ),
  }),
)
  .or('null')
  .describe(
    'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
  )
  .configure({ ref: 'RegistryDigestSource' })

export type RegistryDigestSource = typeof RegistryDigestSourceSchema.infer

export const ImportContentDigestsSchema = type({
  'dockerfile?': type('string').describe('Digest for reference content for dockerfile'),
  image_config: type('string').describe('Digest for reference content for image config'),
  manifest: type('string').describe('Digest to reference content for the image manifest'),
  packages: type('string').describe('Digest to use for the packages content'),
  'parent_manifest?': type('string').describe('Digest for reference content for parent manifest'),
})
  .describe('Digest of content to use in the final import')
  .configure({ ref: 'ImportContentDigests' })

export type ImportContentDigests = typeof ImportContentDigestsSchema.infer

export const ImageImportManifestSchema = type(
  type({
    contents: ImportContentDigestsSchema,
    digest: 'string',
    'local_image_id?': type('string').describe('An "imageId" as used by Docker if available'),
    operation_uuid: 'string',
    'parent_digest?': type('string').describe(
      "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
    ),
    tags: type(type('string').describe('Full docker reference tags')).array(),
  }),
)
  .or('null')
  .configure({ ref: 'ImageImportManifest' })

export type ImageImportManifest = typeof ImageImportManifestSchema.infer

export const RegistryTagSourceSchema = type(
  type({
    'dockerfile?': type('string')
      .and(/^[a-zA-Z0-9+\/=]+$/)
      .describe('Base64 encoded content of the dockerfile used to build the image, if available.'),
    pullstring: type('string').describe(
      'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
    ),
  }),
)
  .or('null')
  .describe('An image reference using a tag in a registry, this is the most common source type.')
  .configure({ ref: 'RegistryTagSource' })

export type RegistryTagSource = typeof RegistryTagSourceSchema.infer

export const ImageSourceSchema = type({
  'archive?': AnalysisArchiveSourceSchema,
  'digest?': RegistryDigestSourceSchema,
  'import?': ImageImportManifestSchema,
  'tag?': RegistryTagSourceSchema,
})
  .describe('A set of analysis source types. Only one may be set in any given request.')
  .configure({ ref: 'ImageSource' })

export type ImageSource = typeof ImageSourceSchema.infer

export const ImageAnalysisRequestSchema = type({
  'annotations?': type({}).describe(
    'Annotations to be associated with the added image in key/value form',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
  ),
  'digest?': type('string').describe(
    "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
  ),
  'dockerfile?': type('string')
    .and(/^[a-zA-Z0-9+\/=]+$/)
    .describe(
      "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
    ),
  'image_type?': type('string').describe(
    'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
  ),
  'source?': ImageSourceSchema,
  'tag?': type('string').describe(
    "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
  ),
})
  .describe(
    'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
  )
  .configure({ ref: 'ImageAnalysisRequest' })

export type ImageAnalysisRequest = typeof ImageAnalysisRequestSchema.infer

export const ImageContentDeleteResponseSchema = type({}).configure({
  ref: 'ImageContentDeleteResponse',
})

export type ImageContentDeleteResponse = typeof ImageContentDeleteResponseSchema.infer

export const ImageFilterSchema = type({ 'digest?': 'string', 'tag?': 'string' })
  .describe('Filter for an image list by id, tag, or digest, but not both')
  .configure({ ref: 'ImageFilter' })

export type ImageFilter = typeof ImageFilterSchema.infer

export const ImageImportContentResponseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'digest?': 'string',
}).configure({ ref: 'ImageImportContentResponse' })

export type ImageImportContentResponse = typeof ImageImportContentResponseSchema.infer

export const ImageImportOperationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'pending' | 'queued' | 'processing' | 'complete' | 'failed' | 'expired'",
  'uuid?': 'string',
})
  .describe(
    'An import record, creating a unique identifier for referencing the operation as well as its state',
  )
  .configure({ ref: 'ImageImportOperation' })

export type ImageImportOperation = typeof ImageImportOperationSchema.infer

export const ImageImportsSchema = type(ImageImportOperationSchema)
  .array()
  .configure({ ref: 'ImageImports' })

export type ImageImports = typeof ImageImportsSchema.infer

export const ImportPackageRelationshipSchema = type({
  child: 'string',
  'metadata?': 'unknown',
  parent: 'string',
  type: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportPackageRelationship' })

export type ImportPackageRelationship = typeof ImportPackageRelationshipSchema.infer

export const ImportPackageLocationSchema = type({
  'layerID?': 'string',
  path: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportPackageLocation' })

export type ImportPackageLocation = typeof ImportPackageLocationSchema.infer

export const ImportPackageSchema = type({
  cpes: 'string[]',
  'foundBy?': 'string',
  'id?': 'string',
  language: 'string',
  licenses: 'string[]',
  locations: type(ImportPackageLocationSchema).array(),
  'metadata?': type({}),
  metadataType: 'string',
  name: 'string',
  'purl?': 'string',
  type: 'string',
  version: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportPackage' })

export type ImportPackage = typeof ImportPackageSchema.infer

export const ImportDescriptorSchema = type({
  name: 'string',
  version: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportDescriptor' })

export type ImportDescriptor = typeof ImportDescriptorSchema.infer

export const ImportDistributionSchema = type({
  idLike: 'string',
  name: 'string',
  version: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportDistribution' })

export type ImportDistribution = typeof ImportDistributionSchema.infer

export const ImportSchemaSchema = type({
  url: 'string',
  version: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportSchema' })

export type ImportSchema = typeof ImportSchemaSchema.infer

export const ImportSourceSchema = type({
  target: 'unknown',
  type: 'string',
  '+': 'delete',
}).configure({ ref: 'ImportSource' })

export type ImportSource = typeof ImportSourceSchema.infer

export const ImagePackageManifestSchema = type({
  'artifactRelationships?': type(ImportPackageRelationshipSchema).array(),
  artifacts: type(ImportPackageSchema).array(),
  'descriptor?': ImportDescriptorSchema,
  distro: ImportDistributionSchema,
  'schema?': ImportSchemaSchema,
  source: ImportSourceSchema,
  '+': 'delete',
}).configure({ ref: 'ImagePackageManifest' })

export type ImagePackageManifest = typeof ImagePackageManifestSchema.infer

export const ImageRefSchema = type({ type: "'tag' | 'digest' | 'id'", value: 'string' })
  .describe('A reference to an image')
  .configure({ ref: 'ImageRef' })

export type ImageRef = typeof ImageRefSchema.infer

export const ImageReferenceSchema = type({
  'analyzed_at?': type('string').describe(
    "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
  ),
  'digest?': type('string').describe('The image digest'),
  'id?': type('string').describe('The image id if available'),
  'tag_history?': type(TagEntrySchema).array(),
})
  .describe(
    'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
  )
  .configure({ ref: 'ImageReference' })

export type ImageReference = typeof ImageReferenceSchema.infer

export const ImageSelectionRuleSchema = type({
  'id?': 'string',
  image: ImageRefSchema,
  name: 'string',
  registry: 'string',
  repository: 'string',
}).configure({ ref: 'ImageSelectionRule' })

export type ImageSelectionRule = typeof ImageSelectionRuleSchema.infer

export const PackageReferenceSchema = type({
  'name?': type('string').describe('Package name'),
  'type?': type('string').describe(
    'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
  ),
  'version?': type('string | null').describe(
    'A version for the package. If null, then references all versions',
  ),
  'will_not_fix?': type('boolean').describe(
    'Whether a vendor will or will not fix a vulnerabitlity',
  ),
})
  .describe('A record of a software item which is vulnerable or carries a fix for a vulnerability')
  .configure({ ref: 'PackageReference' })

export type PackageReference = typeof PackageReferenceSchema.infer

export const ImageWithPackagesSchema = type({
  'image?': ImageReferenceSchema,
  'packages?': type(PackageReferenceSchema).array(),
})
  .describe('An image record that contains packages')
  .configure({ ref: 'ImageWithPackages' })

export type ImageWithPackages = typeof ImageWithPackagesSchema.infer

export const ImportContentDigestListSchema = type(
  type('string').describe('String digest of an uploaded content'),
)
  .array()
  .configure({ ref: 'ImportContentDigestList' })

export type ImportContentDigestList = typeof ImportContentDigestListSchema.infer

export const LocalAnalysisSourceSchema = type({ 'digest?': 'string' }).configure({
  ref: 'LocalAnalysisSource',
})

export type LocalAnalysisSource = typeof LocalAnalysisSourceSchema.infer

export const MappingRuleSchema = type({
  'id?': 'string',
  image: ImageRefSchema,
  name: 'string',
  'policy_id?': type('string').describe(
    'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
  ),
  'policy_ids?': type(type('string').describe('PolicyId to evaluate'))
    .array()
    .describe('List of policyIds to evaluate in order, to completion'),
  registry: 'string',
  repository: 'string',
  'whitelist_ids?': 'string[]',
}).configure({ ref: 'MappingRule' })

export type MappingRule = typeof MappingRuleSchema.infer

export const MetadataResponseSchema = type({
  'imageDigest?': 'string',
  'metadata?': 'unknown',
  'metadata_type?': 'string',
})
  .describe('Generic wrapper for metadata listings from images')
  .configure({ ref: 'MetadataResponse' })

export type MetadataResponse = typeof MetadataResponseSchema.infer

export const NativeSbomSchema = type({}).configure({ ref: 'NativeSbom' })

export type NativeSbom = typeof NativeSbomSchema.infer

export const NvdDataObjectSchema = type({
  'cvss_v2?': CVSSV2ScoresSchema,
  'cvss_v3?': CVSSV3ScoresSchema,
  'id?': type('string').describe('NVD Vulnerability ID'),
}).configure({ ref: 'NvdDataObject' })

export type NvdDataObject = typeof NvdDataObjectSchema.infer

export const NvdDataListSchema = type(NvdDataObjectSchema)
  .array()
  .describe('List of Nvd Data objects')
  .configure({ ref: 'NvdDataList' })

export type NvdDataList = typeof NvdDataListSchema.infer

export const PaginationPropertiesSchema = type({
  'next_page?': type('string').describe(
    'True if additional pages exist (page + 1) or False if this is the last page',
  ),
  'page?': type('string').describe(
    'The page number returned (should match the requested page query string param)',
  ),
  'returned_count?': type('number.integer').describe('The number of items sent in this response'),
})
  .describe(
    'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
  )
  .configure({ ref: 'PaginationProperties' })

export type PaginationProperties = typeof PaginationPropertiesSchema.infer

export const PaginatedImageListSchema = type(PaginationPropertiesSchema)
  .and(type({ 'images?': type(ImageWithPackagesSchema).array() }))
  .describe('Pagination wrapped list of images that match some filter')
  .configure({ ref: 'PaginatedImageList' })

export type PaginatedImageList = typeof PaginatedImageListSchema.infer

export const VulnerabilityReferenceSchema = type({
  'source?': type('string').describe('The reference source'),
  'tags?': 'string[]',
  'url?': type('string').describe('The reference url'),
})
  .describe('An external link/reference')
  .configure({ ref: 'VulnerabilityReference' })

export type VulnerabilityReference = typeof VulnerabilityReferenceSchema.infer

export const VendorDataObjectSchema = type({
  'cvss_v2?': CVSSV2ScoresSchema,
  'cvss_v3?': CVSSV3ScoresSchema,
  'id?': type('string').describe('Vendor Vulnerability ID'),
}).configure({ ref: 'VendorDataObject' })

export type VendorDataObject = typeof VendorDataObjectSchema.infer

export const VendorDataListSchema = type(VendorDataObjectSchema)
  .array()
  .describe('List of Vendor Data objects')
  .configure({ ref: 'VendorDataList' })

export type VendorDataList = typeof VendorDataListSchema.infer

export const StandaloneVulnerabilitySchema = type({
  'affected_packages?': type(PackageReferenceSchema)
    .array()
    .describe(
      'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
    ),
  'description?': type('string').describe('Description of the vulnerability if available'),
  'id?': type('string').describe(
    'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
  ),
  'link?': type('string').describe(
    'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
  ),
  'namespace?': type('string').describe(
    'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
  ),
  'nvd_data?': NvdDataListSchema,
  'references?': type(VulnerabilityReferenceSchema)
    .array()
    .describe('List of references including'),
  'severity?': type("'Unknown' | 'Negligible' | 'Low' | 'Medium' | 'High' | 'Critical'").describe(
    'Severity label specific to the namepsace',
  ),
  'vendor_data?': VendorDataListSchema,
})
  .describe(
    'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
  )
  .configure({ ref: 'StandaloneVulnerability' })

export type StandaloneVulnerability = typeof StandaloneVulnerabilitySchema.infer

export const PaginatedVulnerabilityListSchema = type(PaginationPropertiesSchema)
  .and(
    type({
      'vulnerabilities?': type(StandaloneVulnerabilitySchema)
        .array()
        .describe('The listing of matching vulnerabilities for the query subject to pagination'),
    }),
  )
  .describe('A paginated listing of vulnerability records sorted by ID in descending order')
  .configure({ ref: 'PaginatedVulnerabilityList' })

export type PaginatedVulnerabilityList = typeof PaginatedVulnerabilityListSchema.infer

export const VulnerablePackageReferenceSchema = type({
  'name?': type('string').describe('Package name'),
  'namespace?': type('string').describe('Vulnerability namespace of affected package'),
  'severity?': type('string').describe('Severity of vulnerability affecting package'),
  'type?': type('string').describe(
    'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
  ),
  'version?': type('string | null').describe(
    'A version for the package. If null, then references all versions',
  ),
})
  .describe('A record of a software item which is vulnerable or carries a fix for a vulnerability')
  .configure({ ref: 'VulnerablePackageReference' })

export type VulnerablePackageReference = typeof VulnerablePackageReferenceSchema.infer

export const VulnerableImageSchema = type({
  'affected_packages?': type(VulnerablePackageReferenceSchema).array(),
  'image?': ImageReferenceSchema,
})
  .describe(
    'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
  )
  .configure({ ref: 'VulnerableImage' })

export type VulnerableImage = typeof VulnerableImageSchema.infer

export const PaginatedVulnerableImageListSchema = type(PaginationPropertiesSchema)
  .and(type({ 'images?': type(VulnerableImageSchema).array() }))
  .describe('Pagination wrapped list of images with vulnerabilties that match some filter')
  .configure({ ref: 'PaginatedVulnerableImageList' })

export type PaginatedVulnerableImageList = typeof PaginatedVulnerableImageListSchema.infer

export const PolicyRuleSchema = type({
  action: "'GO' | 'STOP' | 'WARN'",
  gate: 'string',
  'id?': 'string',
  'params?': type(type({ name: 'string', value: 'string' })).array(),
  trigger: 'string',
})
  .describe('A rule that defines and decision value if the match is found true for a given image.')
  .configure({ ref: 'PolicyRule' })

export type PolicyRule = typeof PolicyRuleSchema.infer

export const PolicySchema = type({
  'comment?': 'string',
  id: 'string',
  'name?': 'string',
  'rules?': type(PolicyRuleSchema).array(),
  version: 'string',
}).configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const WhitelistItemSchema = type({
  'expires_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:\:\d+)?[A-Z]?$/),
  gate: 'string',
  'id?': 'string',
  trigger_id: 'string',
})
  .describe(
    'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
  )
  .configure({ ref: 'WhitelistItem' })

export type WhitelistItem = typeof WhitelistItemSchema.infer

export const WhitelistSchema = type({
  'comment?': 'string',
  id: 'string',
  'items?': type(WhitelistItemSchema).array(),
  'name?': 'string',
  version: 'string',
})
  .describe('A collection of whitelist items to match a policy evaluation against.')
  .configure({ ref: 'Whitelist' })

export type Whitelist = typeof WhitelistSchema.infer

export const PolicyBundleSchema = type({
  'blacklisted_images?': type(ImageSelectionRuleSchema)
    .array()
    .describe(
      'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
    ),
  'comment?': type('string').describe('Description of the bundle, human readable'),
  id: type('string').describe('Id of the bundle'),
  mappings: type(MappingRuleSchema)
    .array()
    .describe(
      'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
    ),
  'name?': type('string').describe('Human readable name for the bundle'),
  policies: type(PolicySchema)
    .array()
    .describe(
      'Policies which define the go/stop/warn status of an image using rule matches on image properties',
    ),
  version: type('string').describe('Version id for this bundle format'),
  'whitelisted_images?': type(ImageSelectionRuleSchema)
    .array()
    .describe(
      'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
    ),
  'whitelists?': type(WhitelistSchema)
    .array()
    .describe(
      'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
    ),
})
  .describe(
    'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
  )
  .configure({ ref: 'PolicyBundle' })

export type PolicyBundle = typeof PolicyBundleSchema.infer

export const PolicyBundleRecordSchema = type({
  'active?': type('boolean').describe(
    'True if the bundle is currently defined to be used automatically',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'policyId?': type('string').describe("The bundle's identifier"),
  'policy_source?': type('string').describe(
    'Source location of where the policy bundle originated',
  ),
  'policybundle?': PolicyBundleSchema,
  'userId?': type('string').describe('UserId of the user that owns the bundle'),
})
  .describe('A policy bundle plus some metadata')
  .configure({ ref: 'PolicyBundleRecord' })

export type PolicyBundleRecord = typeof PolicyBundleRecordSchema.infer

export const PolicyBundleListSchema = type(PolicyBundleRecordSchema)
  .array()
  .describe('List of PolicyBundleRecord objects')
  .configure({ ref: 'PolicyBundleList' })

export type PolicyBundleList = typeof PolicyBundleListSchema.infer

export const PolicyEvalNotificationPayloadSchema = type(GenericNotificationPayloadSchema)
  .and(
    type({
      'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
      'curr_eval?': type({}).describe('The Current Policy Evaluation result'),
      'last_eval?': type({}).describe('The Previous Policy Evaluation result'),
    }),
  )
  .configure({ ref: 'PolicyEvalNotificationPayload' })

export type PolicyEvalNotificationPayload = typeof PolicyEvalNotificationPayloadSchema.infer

export const PolicyEvalNotificationDataSchema = type(BaseNotificationDataSchema)
  .and(type({ 'notification_payload?': PolicyEvalNotificationPayloadSchema }))
  .configure({ ref: 'PolicyEvalNotificationData' })

export type PolicyEvalNotificationData = typeof PolicyEvalNotificationDataSchema.infer

export const PolicyEvalNotificationSchema = type(NotificationBaseSchema)
  .and(
    type({ 'data?': PolicyEvalNotificationDataSchema }).describe(
      'The Notification Object definition for Policy Eval Notifications',
    ),
  )
  .configure({ ref: 'PolicyEvalNotification' })

export type PolicyEvalNotification = typeof PolicyEvalNotificationSchema.infer

export const PolicyEvaluationSchema = type({})
  .describe('Evaluation response object')
  .configure({ ref: 'PolicyEvaluation' })

export type PolicyEvaluation = typeof PolicyEvaluationSchema.infer

export const PolicyEvaluationListSchema = type(PolicyEvaluationSchema)
  .array()
  .describe('Evaluation response object')
  .configure({ ref: 'PolicyEvaluationList' })

export type PolicyEvaluationList = typeof PolicyEvaluationListSchema.infer

export const RegistryConfigurationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_upated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'registry?': type('string').describe(
    'hostname:port string for accessing the registry, as would be used in a docker pull operation',
  ),
  'registry_name?': type('string').describe('human readable name associated with registry record'),
  'registry_type?': type('string').describe('Type of registry'),
  'registry_user?': type('string').describe(
    'Username portion of credential to use for this registry',
  ),
  'registry_verify?': type('boolean').describe('Use TLS/SSL verification for the registry URL'),
  'userId?': type('string').describe('Engine user that owns this registry entry'),
})
  .describe(
    'A registry entry describing the endpoint and credentials for a registry to pull images from',
  )
  .configure({ ref: 'RegistryConfiguration' })

export type RegistryConfiguration = typeof RegistryConfigurationSchema.infer

export const RegistryConfigurationListSchema = type(RegistryConfigurationSchema)
  .array()
  .describe('List of registry configurations')
  .configure({ ref: 'RegistryConfigurationList' })

export type RegistryConfigurationList = typeof RegistryConfigurationListSchema.infer

export const RegistryConfigurationRequestSchema = type({
  'registry?': type('string').describe(
    'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
  ),
  'registry_name?': type('string').describe('human readable name associated with registry record'),
  'registry_pass?': type('string').describe(
    'Password portion of credential to use for this registry',
  ),
  'registry_type?': type('string').describe('Type of registry'),
  'registry_user?': type('string').describe(
    'Username portion of credential to use for this registry',
  ),
  'registry_verify?': type('boolean').describe('Use TLS/SSL verification for the registry URL'),
})
  .describe('A registry record describing the endpoint and credentials for a registry')
  .configure({ ref: 'RegistryConfigurationRequest' })

export type RegistryConfigurationRequest = typeof RegistryConfigurationRequestSchema.infer

export const RepositoryTagListSchema = type('string[]')
  .describe('List of discovered tags in a repository')
  .configure({ ref: 'RepositoryTagList' })

export type RepositoryTagList = typeof RepositoryTagListSchema.infer

export const RetrievedFileSchema = type({ 'b64_content?': 'string', 'path?': 'string' })
  .describe('The retrieved file entry including content (b64 encoded)')
  .configure({ ref: 'RetrievedFile' })

export type RetrievedFile = typeof RetrievedFileSchema.infer

export const RetrievedFileListSchema = type(RetrievedFileSchema)
  .array()
  .describe('Simple array of RetrievedFileMetadata objects')
  .configure({ ref: 'RetrievedFileList' })

export type RetrievedFileList = typeof RetrievedFileListSchema.infer

export const SecretSearchResultSchema = type({
  'matches?': type(RegexContentMatchSchema).array(),
  'path?': 'string',
})
  .describe('The retrieved file entry including content (b64 encoded)')
  .configure({ ref: 'SecretSearchResult' })

export type SecretSearchResult = typeof SecretSearchResultSchema.infer

export const SecretSearchListSchema = type(SecretSearchResultSchema)
  .array()
  .describe('Simple array of RetrievedFileMetadata objects')
  .configure({ ref: 'SecretSearchList' })

export type SecretSearchList = typeof SecretSearchListSchema.infer

export const StatusResponseSchema = type({
  'available?': 'boolean',
  'busy?': 'boolean',
  'db_version?': 'string',
  'detail?': type({}),
  'message?': 'string',
  'up?': 'boolean',
  'version?': 'string',
})
  .describe('System status response')
  .configure({ ref: 'StatusResponse' })

export type StatusResponse = typeof StatusResponseSchema.infer

export const ServiceSchema = type({
  'base_url?': type('string').describe('The url to reach the service, including port as needed'),
  'hostid?': type('string').describe('The unique id of the host on which the service is executing'),
  'service_detail?': StatusResponseSchema,
  'servicename?': type('string').describe('Registered service name'),
  'status?': 'boolean',
  'status_message?': type('string').describe(
    "A state indicating the condition of the service. Normal operation is 'registered'",
  ),
  'version?': type('string').describe(
    'The version of the service as reported by the service implementation on registration',
  ),
})
  .describe('A service status record')
  .configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const ServiceListSchema = type(ServiceSchema)
  .array()
  .describe('A list of service objects')
  .configure({ ref: 'ServiceList' })

export type ServiceList = typeof ServiceListSchema.infer

export const ServiceVersionSchema = type({
  'api?': type({ 'version?': type('string').describe('Semantic version of the api') }).describe(
    'Api Version string',
  ),
  'db?': type({ 'schema_version?': type('string').describe('Semantic version of the db schema') }),
  'service?': type({
    'version?': type('string').describe('Semantic Version string of the service implementation'),
  }),
})
  .describe('Version information for a service')
  .configure({ ref: 'ServiceVersion' })

export type ServiceVersion = typeof ServiceVersionSchema.infer

export const SubscriptionSchema = type({
  'active?': type('boolean').describe('Is the subscription currently active'),
  'subscription_id?': type('string').describe('the unique id for this subscription record'),
  'subscription_key?': type('string').describe(
    'The key value that the subscription references. E.g. a tag value or a repo name.',
  ),
  'subscription_type?': type('string').describe('The type of the subscription'),
  'subscription_value?': type('string | null').describe('The value of the subscription target'),
  'userId?': type('string').describe('The userId of the subscribed user'),
})
  .describe('Subscription entry')
  .configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionListSchema = type(SubscriptionSchema)
  .array()
  .describe('List of subscriptions')
  .configure({ ref: 'SubscriptionList' })

export type SubscriptionList = typeof SubscriptionListSchema.infer

export const SubscriptionRequestSchema = type({
  'subscription_key?': 'string',
  'subscription_type?': 'string',
  'subscription_value?': 'string | null',
})
  .describe('A subscription entry to add to the system')
  .configure({ ref: 'SubscriptionRequest' })

export type SubscriptionRequest = typeof SubscriptionRequestSchema.infer

export const SubscriptionUpdateSchema = type({
  'active?': type('boolean').describe('Toggle the subscription processing on or off'),
  'subscription_value?': type('string | null').describe(
    'The new subscription value, e.g. the new tag to be subscribed to',
  ),
})
  .describe('A modification to a subscription entry to change its status or value')
  .configure({ ref: 'SubscriptionUpdate' })

export type SubscriptionUpdate = typeof SubscriptionUpdateSchema.infer

export const SystemStatusResponseSchema = type({ 'service_states?': ServiceListSchema })
  .describe('System status response')
  .configure({ ref: 'SystemStatusResponse' })

export type SystemStatusResponse = typeof SystemStatusResponseSchema.infer

export const TagUpdateNotificationPayloadSchema = type(GenericNotificationPayloadSchema)
  .and(
    type({
      'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
      'curr_eval?': type('unknown[]').describe('A list containing the current image digest'),
      'last_eval?': type('unknown[]').describe('A list containing the previous image digests'),
    }),
  )
  .configure({ ref: 'TagUpdateNotificationPayload' })

export type TagUpdateNotificationPayload = typeof TagUpdateNotificationPayloadSchema.infer

export const TagUpdateNotificationDataSchema = type(BaseNotificationDataSchema)
  .and(type({ 'notification_payload?': TagUpdateNotificationPayloadSchema }))
  .configure({ ref: 'TagUpdateNotificationData' })

export type TagUpdateNotificationData = typeof TagUpdateNotificationDataSchema.infer

export const TagUpdateNotificationSchema = type(NotificationBaseSchema)
  .and(
    type({ 'data?': TagUpdateNotificationDataSchema }).describe(
      'The Notification Object definition for Tag Update Notifications',
    ),
  )
  .configure({ ref: 'TagUpdateNotification' })

export type TagUpdateNotification = typeof TagUpdateNotificationSchema.infer

export const TokenResponseSchema = type({
  token: type('string').describe('The token content'),
}).configure({ ref: 'TokenResponse' })

export type TokenResponse = typeof TokenResponseSchema.infer

export const UserSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestampt the user record was created'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the last update to this record'),
  'source?': type('string').describe(
    'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
  ),
  'type?': type("'native' | 'internal' | 'external'").describe("The user's type"),
  username: type('string').describe('The username to authenticate with'),
})
  .describe(
    'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
  )
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserCreationRequestSchema = type({
  password: type('string')
    .and(/.{6,128}$/)
    .describe('The initial password for the user, must be at least 6 characters, up to 128'),
  username: type('string')
    .and(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
    .describe('The username to create'),
})
  .describe(
    'A payload for creating a new user, includes the username and password in a single request',
  )
  .configure({ ref: 'UserCreationRequest' })

export type UserCreationRequest = typeof UserCreationRequestSchema.infer

export const UserListSchema = type(UserSchema).array().configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const VulnDiffResultSchema = type({
  'added?': 'unknown[]',
  'removed?': 'unknown[]',
  'updated?': 'unknown[]',
})
  .describe('The results of the comparing two vulnerability records during an update')
  .configure({ ref: 'VulnDiffResult' })

export type VulnDiffResult = typeof VulnDiffResultSchema.infer

export const VulnUpdateNotificationPayloadSchema = type(GenericNotificationPayloadSchema)
  .and(
    type({
      'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
      'diff_vulnerability_result?': VulnDiffResultSchema,
      'imageDigest?': 'string',
    }),
  )
  .configure({ ref: 'VulnUpdateNotificationPayload' })

export type VulnUpdateNotificationPayload = typeof VulnUpdateNotificationPayloadSchema.infer

export const VulnUpdateNotificationDataSchema = type(BaseNotificationDataSchema)
  .and(type({ 'notification_payload?': VulnUpdateNotificationPayloadSchema }))
  .configure({ ref: 'VulnUpdateNotificationData' })

export type VulnUpdateNotificationData = typeof VulnUpdateNotificationDataSchema.infer

export const VulnUpdateNotificationSchema = type(NotificationBaseSchema)
  .and(
    type({ 'data?': VulnUpdateNotificationDataSchema }).describe(
      'The Notification Object definition for Tag Update Notifications',
    ),
  )
  .configure({ ref: 'VulnUpdateNotification' })

export type VulnUpdateNotification = typeof VulnUpdateNotificationSchema.infer

export const VulnerabilitySchema = type({
  'feed?': type('string').describe('The name of the feed where vulnerability match was made'),
  'feed_group?': type('string').describe(
    'The name of the feed group where vulnerability match was made',
  ),
  'fix?': type('string').describe('The package containing a fix, if available'),
  'nvd_data?': NvdDataListSchema,
  'package?': type('string').describe(
    'The package name and version that are vulnerable in the image',
  ),
  'package_cpe?': type('string').describe(
    'The CPE string (if applicable) describing the package to vulnerability match',
  ),
  'package_name?': type('string').describe('The name of the vulnerable package artifact'),
  'package_path?': type('string').describe(
    'The location (if applicable) of the vulnerable package in the container filesystem',
  ),
  'package_type?': type('string').describe('The type of vulnerable package'),
  'package_version?': type('string').describe('The version of the vulnerable package artifact'),
  'severity?': type('string').describe('The severity of the vulnerability'),
  'url?': type('string').describe('The url for more information about the vulnerability'),
  'vendor_data?': VendorDataListSchema,
  'vuln?': type('string').describe(
    'The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123',
  ),
  'will_not_fix?': type('boolean').describe(
    'Whether a vendor will fix or not fix the vulnerability',
  ),
}).configure({ ref: 'Vulnerability' })

export type Vulnerability = typeof VulnerabilitySchema.infer

export const VulnerabilityListSchema = type(VulnerabilitySchema)
  .array()
  .describe('List of Vulnerability objects')
  .configure({ ref: 'VulnerabilityList' })

export type VulnerabilityList = typeof VulnerabilityListSchema.infer

export const VulnerabilityResponseSchema = type({
  'imageDigest?': 'string',
  'vulnerabilities?': VulnerabilityListSchema,
  'vulnerability_type?': 'string',
})
  .describe('envelope containing list of vulnerabilities')
  .configure({ ref: 'VulnerabilityResponse' })

export type VulnerabilityResponse = typeof VulnerabilityResponseSchema.infer

export const AsAccountParameterParamsSchema = resolver(type('string'))

export const AccessCredentialRequestBody = {
  content: { 'application/json': { schema: resolver(AccessCredentialSchema) } },
  required: true,
}
export const RegistryConfigurationRequestRequestBody = {
  content: { 'application/json': { schema: resolver(RegistryConfigurationRequestSchema) } },
  required: true,
}
