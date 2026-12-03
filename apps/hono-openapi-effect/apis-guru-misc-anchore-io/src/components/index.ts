import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AccessCredentialSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp of creation of the credential' }),
  ),
  type: Schema.Literal('password').annotate({ description: 'The type of credential' }),
  value: Schema.String.annotate({ description: 'The credential value (e.g. the password)' }),
})
  .annotate({
    description:
      "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
  })
  .annotate({ identifier: 'AccessCredential' })

export type AccessCredential = Schema.Schema.Type<typeof AccessCredentialSchema>

export const AccountSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the account was created' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional email address associated with the account' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp of the last update to the account metadata itself (not users or creds)',
    }),
  ),
  name: Schema.String.annotate({
    description: 'The account identifier, not updatable after creation',
  }),
  state: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled', 'deleting']).annotate({
      description:
        'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['user', 'admin', 'service']).annotate({
      description:
        "The user type (admin vs user). If not specified in a POST request, 'user' is default",
    }),
  ),
})
  .annotate({ description: 'Account information' })
  .annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountCreationRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
      ),
    ).annotate({
      description: 'An optional email to associate with the account for contact purposes',
    }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/),
  ).annotate({
    description:
      'The account name to use. This will identify the account and must be globally unique in the system.',
  }),
})
  .annotate({
    description: 'An account to create/add to the system. If already exists will return 400.',
  })
  .annotate({ identifier: 'AccountCreationRequest' })

export type AccountCreationRequest = Schema.Schema.Type<typeof AccountCreationRequestSchema>

export const AccountListSchema = Schema.Array(AccountSchema).annotate({ identifier: 'AccountList' })

export type AccountList = Schema.Schema.Type<typeof AccountListSchema>

export const AccountStatusSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({ description: 'The status of the account' }),
  ),
})
  .annotate({ description: 'A summary of account status' })
  .annotate({ identifier: 'AccountStatus' })

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const AnalysisArchiveAddResultSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details on the status, e.g. the error message' }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'The image digest requested to be added' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['archived', 'archiving', 'error']).annotate({
      description:
        "The status of the archive add operation. Typically either 'archived' or 'error'",
    }),
  ),
})
  .annotate({ description: 'The result of adding a single digest to the archive' })
  .annotate({ identifier: 'AnalysisArchiveAddResult' })

export type AnalysisArchiveAddResult = Schema.Schema.Type<typeof AnalysisArchiveAddResultSchema>

export const AddAnalysisArchiveResultSchema = Schema.Array(AnalysisArchiveAddResultSchema)
  .annotate({ description: 'List of analysis archive add results' })
  .annotate({ identifier: 'AddAnalysisArchiveResult' })

export type AddAnalysisArchiveResult = Schema.Schema.Type<typeof AddAnalysisArchiveResultSchema>

export const ImageSelectorSchema = Schema.Struct({
  registry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
    }),
  ),
})
  .annotate({
    description:
      'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
  })
  .annotate({ identifier: 'ImageSelector' })

export type ImageSelector = Schema.Schema.Type<typeof ImageSelectorSchema>

export const AnalysisArchiveTransitionRuleExcludeSchema = Schema.Struct({
  expiration_days: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(-1)))
    .annotate({
      description: 'How long the image selected will be excluded from the archive transition',
    }),
  selector: Schema.optionalKey(ImageSelectorSchema),
})
  .annotate({ description: 'Which Images to exclude from auto-archiving logic' })
  .annotate({ identifier: 'AnalysisArchiveTransitionRuleExclude' })

export type AnalysisArchiveTransitionRuleExclude = Schema.Schema.Type<
  typeof AnalysisArchiveTransitionRuleExcludeSchema
>

export const AnalysisArchiveTransitionRuleSchema = Schema.Struct({
  analysis_age_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Matches if the analysis is strictly older than this number of days',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  exclude: Schema.optionalKey(AnalysisArchiveTransitionRuleExcludeSchema),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  max_images_per_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
    }),
  ),
  rule_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for archive rule' }),
  ),
  selector: Schema.optionalKey(ImageSelectorSchema),
  system_global: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
    }),
  ),
  tag_versions_newer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of images mapped to the tag that are newer',
    }),
  ),
  transition: Schema.Literals(['archive', 'delete']).annotate({
    description:
      'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
  }),
})
  .annotate({ description: 'A rule for auto-archiving image analysis by time and/or tag-history' })
  .annotate({ identifier: 'AnalysisArchiveTransitionRule' })

export type AnalysisArchiveTransitionRule = Schema.Schema.Type<
  typeof AnalysisArchiveTransitionRuleSchema
>

export const AnalysisArchiveRulesSchema = Schema.Array(AnalysisArchiveTransitionRuleSchema)
  .annotate({
    description:
      'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
  })
  .annotate({ identifier: 'AnalysisArchiveRules' })

export type AnalysisArchiveRules = Schema.Schema.Type<typeof AnalysisArchiveRulesSchema>

export const AnalysisArchiveRulesSummarySchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of rules for this account',
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The newest last_updated timestamp from the set of rules' }),
  ),
})
  .annotate({ description: 'Summary of the transition rule set' })
  .annotate({ identifier: 'AnalysisArchiveRulesSummary' })

export type AnalysisArchiveRulesSummary = Schema.Schema.Type<
  typeof AnalysisArchiveRulesSummarySchema
>

export const AnalysisArchiveSourceSchema = Schema.NullOr(
  Schema.Struct({
    digest: Schema.String.check(Schema.isPattern(/^sha256:[a-fA-F0-9]{64}$/)).annotate({
      description:
        'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
    }),
  }),
)
  .annotate({
    description:
      'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
  })
  .annotate({ identifier: 'AnalysisArchiveSource' })

export type AnalysisArchiveSource = Schema.Schema.Type<typeof AnalysisArchiveSourceSchema>

export const AnalysisArchiveSummarySchema = Schema.Struct({
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of the most recent archived image' }),
  ),
  total_data_bytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
    }),
  ),
  total_image_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of unique images (digests) in the archive',
    }),
  ),
  total_tag_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
    }),
  ),
})
  .annotate({
    description:
      'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
  })
  .annotate({ identifier: 'AnalysisArchiveSummary' })

export type AnalysisArchiveSummary = Schema.Schema.Type<typeof AnalysisArchiveSummarySchema>

export const AnalysisArchiveTransitionHistorySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  imageDigest: Schema.optionalKey(Schema.String),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  rule_id: Schema.optionalKey(Schema.String),
  transition: Schema.optionalKey(Schema.Literals(['archive', 'delete'])),
  transition_task_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The task that created & updated this entry' }),
  ),
})
  .annotate({ description: 'A rule for auto-archiving image analysis by time and/or tag-history' })
  .annotate({ identifier: 'AnalysisArchiveTransitionHistory' })

export type AnalysisArchiveTransitionHistory = Schema.Schema.Type<
  typeof AnalysisArchiveTransitionHistorySchema
>

export const AnalysisUpdateEvalSchema = Schema.Struct({
  analysis_status: Schema.optionalKey(Schema.String),
  annotations: Schema.optionalKey(Schema.Struct({})),
  image_digest: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Evaluation Results for an entity (current or last)' })
  .annotate({ identifier: 'AnalysisUpdateEval' })

export type AnalysisUpdateEval = Schema.Schema.Type<typeof AnalysisUpdateEvalSchema>

export const NotificationBaseSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  dataId: Schema.optionalKey(Schema.String),
  last_updated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_tries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  queueId: Schema.optionalKey(Schema.String),
  record_state_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  record_state_val: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userId: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'base object for Notifications (every notification has this basic structure)',
  })
  .annotate({ identifier: 'NotificationBase' })

export type NotificationBase = Schema.Schema.Type<typeof NotificationBaseSchema>

export const BaseNotificationDataSchema = Schema.Struct({
  notification_type: Schema.optionalKey(Schema.String),
  notification_user: Schema.optionalKey(Schema.String),
  notification_user_email: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Every notification has a payload, which follows this basic structure' })
  .annotate({ identifier: 'BaseNotificationData' })

export type BaseNotificationData = Schema.Schema.Type<typeof BaseNotificationDataSchema>

export const GenericNotificationPayloadSchema = Schema.Struct({
  notificationId: Schema.optionalKey(Schema.String),
  subscription_key: Schema.optionalKey(Schema.String),
  subscription_type: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Parent class for Notification Payloads' })
  .annotate({ identifier: 'GenericNotificationPayload' })

export type GenericNotificationPayload = Schema.Schema.Type<typeof GenericNotificationPayloadSchema>

export const AnalysisUpdateNotificationPayloadSchema = (() => {
  const M0 = GenericNotificationPayloadSchema
  const M1 = Schema.Struct({
    annotations: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'List of Corresponding Image Annotations',
      }),
    ),
    curr_eval: Schema.optionalKey(AnalysisUpdateEvalSchema),
    last_eval: Schema.optionalKey(AnalysisUpdateEvalSchema),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'AnalysisUpdateNotificationPayload' })

export type AnalysisUpdateNotificationPayload = Schema.Schema.Type<
  typeof AnalysisUpdateNotificationPayloadSchema
>

export const AnalysisUpdateNotificationDataSchema = (() => {
  const M0 = BaseNotificationDataSchema
  const M1 = Schema.Struct({
    notification_payload: Schema.optionalKey(AnalysisUpdateNotificationPayloadSchema),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'AnalysisUpdateNotificationData' })

export type AnalysisUpdateNotificationData = Schema.Schema.Type<
  typeof AnalysisUpdateNotificationDataSchema
>

export const AnalysisUpdateNotificationSchema = (() => {
  const M0 = NotificationBaseSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(AnalysisUpdateNotificationDataSchema),
  }).annotate({ description: 'The Notification Object definition for Tag Update Notifications' })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'AnalysisUpdateNotification' })

export type AnalysisUpdateNotification = Schema.Schema.Type<typeof AnalysisUpdateNotificationSchema>

export const AnchoreErrorCodeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the error code' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Error code name' })),
})
  .annotate({ description: 'A description of an anchore error code (name, description)' })
  .annotate({ identifier: 'AnchoreErrorCode' })

export type AnchoreErrorCode = Schema.Schema.Type<typeof AnchoreErrorCodeSchema>

export const ImageContentSchema = Schema.Struct({})
  .annotate({
    description:
      'A metadata content record for a specific image, containing different content type entries',
  })
  .annotate({ identifier: 'ImageContent' })

export type ImageContent = Schema.Schema.Type<typeof ImageContentSchema>

export const ImageDetailSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dockerfile: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fulldigest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full docker-pullable digest string including the registry url and repository necessary get the image',
    }),
  ),
  fulltag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full docker-pullable tag string referencing the image',
    }),
  ),
  imageDigest: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The parent Anchore Image record to which this detail maps',
    }),
  ),
  imageId: Schema.optionalKey(Schema.String),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  registry: Schema.optionalKey(Schema.String),
  repo: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
  })
  .annotate({ identifier: 'ImageDetail' })

export type ImageDetail = Schema.Schema.Type<typeof ImageDetailSchema>

export const AnchoreImageSchema = Schema.Struct({
  analysis_status: Schema.optionalKey(
    Schema.Literals(['not_analyzed', 'analyzing', 'analyzed', 'analysis_failed']).annotate({
      description: 'A state value for the current status of the analysis progress of the image',
    }),
  ),
  annotations: Schema.optionalKey(Schema.Struct({})),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  imageDigest: Schema.optionalKey(Schema.String),
  image_content: Schema.optionalKey(ImageContentSchema),
  image_detail: Schema.optionalKey(
    Schema.Array(ImageDetailSchema).annotate({
      description: 'Details specific to an image reference and type such as tag and image source',
    }),
  ),
  image_status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive', 'disabled']).annotate({
      description: 'State of the image',
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  record_version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the record, used for internal schema updates and data migrations.',
    }),
  ),
  userId: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
  })
  .annotate({ identifier: 'AnchoreImage' })

export type AnchoreImage = Schema.Schema.Type<typeof AnchoreImageSchema>

export const AnchoreImageListSchema = Schema.Array(AnchoreImageSchema)
  .annotate({ description: 'A list of Anchore Images' })
  .annotate({ identifier: 'AnchoreImageList' })

export type AnchoreImageList = Schema.Schema.Type<typeof AnchoreImageListSchema>

export const AnchoreImageTagSummarySchema = Schema.Struct({
  analysis_status: Schema.optionalKey(Schema.String),
  analyzed_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  fulltag: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
  imageId: Schema.optionalKey(Schema.String),
  image_status: Schema.optionalKey(Schema.String),
  parentDigest: Schema.optionalKey(Schema.String),
  tag_detected_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'A unique image in the engine.' })
  .annotate({ identifier: 'AnchoreImageTagSummary' })

export type AnchoreImageTagSummary = Schema.Schema.Type<typeof AnchoreImageTagSummarySchema>

export const AnchoreImageTagSummaryListSchema = Schema.Array(AnchoreImageTagSummarySchema)
  .annotate({ description: 'a list of AnchoreImageTagSummary objects' })
  .annotate({ identifier: 'AnchoreImageTagSummaryList' })

export type AnchoreImageTagSummaryList = Schema.Schema.Type<typeof AnchoreImageTagSummaryListSchema>

export const AnnotationsSchema = Schema.Struct({})
  .annotate({ description: 'Simple key/value pairs where the value may be optional' })
  .annotate({ identifier: 'Annotations' })

export type Annotations = Schema.Schema.Type<typeof AnnotationsSchema>

export const ApiErrorResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  detail: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Details structure for additional information about the error if available. Content and structure will be error specific.',
    }),
  ),
  error_type: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Generic HTTP API error response' })
  .annotate({ identifier: 'ApiErrorResponse' })

export type ApiErrorResponse = Schema.Schema.Type<typeof ApiErrorResponseSchema>

export const ArchiveSummarySchema = Schema.Struct({
  images: Schema.optionalKey(AnalysisArchiveSummarySchema),
  rules: Schema.optionalKey(AnalysisArchiveRulesSummarySchema),
})
  .annotate({
    description:
      "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
  })
  .annotate({ identifier: 'ArchiveSummary' })

export type ArchiveSummary = Schema.Schema.Type<typeof ArchiveSummarySchema>

export const TagEntrySchema = Schema.Struct({
  detected_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
    }),
  ),
  pullstring: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pullable string for the tag. E.g. "docker.io/library/node:latest"',
    }),
  ),
  registry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The registry hostname:port section of the pull string',
    }),
  ),
  repository: Schema.optionalKey(
    Schema.String.annotate({ description: 'The repository section of the pull string' }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tag-only section of the pull string' }),
  ),
})
  .annotate({ description: 'A docker-pullable tag value as well as deconstructed components' })
  .annotate({ identifier: 'TagEntry' })

export type TagEntry = Schema.Schema.Type<typeof TagEntrySchema>

export const ArchivedAnalysisSchema = Schema.Struct({
  analyzed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  annotations: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'User provided annotations as key-value pairs' }),
  ),
  archive_size_bytes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The size, in bytes, of the analysis archive file',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  imageDigest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The image digest (digest of the manifest describing the image, per docker spec)',
    }),
  ),
  image_detail: Schema.optionalKey(
    Schema.Array(TagEntrySchema).annotate({
      description: 'List of tags associated with the image digest',
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  parentDigest: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The digest of a parent manifest (for manifest-list images)',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['archiving', 'archived', 'deleting', 'deleted']).annotate({
      description: 'The archival status',
    }),
  ),
}).annotate({ identifier: 'ArchivedAnalysis' })

export type ArchivedAnalysis = Schema.Schema.Type<typeof ArchivedAnalysisSchema>

export const ArchivedAnalysesSchema = Schema.Array(ArchivedAnalysisSchema)
  .annotate({ description: 'List of archived analyses' })
  .annotate({ identifier: 'ArchivedAnalyses' })

export type ArchivedAnalyses = Schema.Schema.Type<typeof ArchivedAnalysesSchema>

export const CVSSV2ScoresSchema = Schema.Struct({
  base_score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exploitability_score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  impact_score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CVSSV2Scores' })

export type CVSSV2Scores = Schema.Schema.Type<typeof CVSSV2ScoresSchema>

export const CVSSV3ScoresSchema = Schema.Struct({
  base_score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  exploitability_score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  impact_score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({ identifier: 'CVSSV3Scores' })

export type CVSSV3Scores = Schema.Schema.Type<typeof CVSSV3ScoresSchema>

export const ContentFilesResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        filename: Schema.optionalKey(Schema.String),
        gid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        linkdest: Schema.optionalKey(Schema.NullOr(Schema.String)),
        mode: Schema.optionalKey(Schema.String),
        sha256: Schema.optionalKey(Schema.NullOr(Schema.String)),
        size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        type: Schema.optionalKey(Schema.String),
        uid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ),
  ),
  content_type: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'File content listings from images' })
  .annotate({ identifier: 'ContentFilesResponse' })

export type ContentFilesResponse = Schema.Schema.Type<typeof ContentFilesResponseSchema>

export const ContentJAVAPackageResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cpes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'A list of Common Platform Enumerations that may uniquely identify the package',
          }),
        ),
        'implementation-version': Schema.optionalKey(Schema.String),
        location: Schema.optionalKey(Schema.String),
        'maven-version': Schema.optionalKey(Schema.String),
        origin: Schema.optionalKey(Schema.String),
        package: Schema.optionalKey(Schema.String),
        'specification-version': Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  content_type: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Java package content listings from images' })
  .annotate({ identifier: 'ContentJAVAPackageResponse' })

export type ContentJAVAPackageResponse = Schema.Schema.Type<typeof ContentJAVAPackageResponseSchema>

export const MalwareScanSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if the scanner is enabled' }),
  ),
  findings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        path: Schema.optionalKey(
          Schema.String.annotate({ description: "A path for a file in the image's rootfs" }),
        ),
        signature: Schema.optionalKey(
          Schema.String.annotate({ description: 'The malware signature found at the path' }),
        ),
      }),
    ),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Open schema for scanner-specific metadata related to the scan result',
    }),
  ),
  scanner: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the scanner that produced the finding' }),
  ),
})
  .annotate({ description: 'A single scan from a scanner' })
  .annotate({ identifier: 'MalwareScan' })

export type MalwareScan = Schema.Schema.Type<typeof MalwareScanSchema>

export const ContentMalwareResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(MalwareScanSchema).annotate({
      description: 'List of malware scan results, one per scanner configured to run',
    }),
  ),
  content_type: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Malware listing response' })
  .annotate({ identifier: 'ContentMalwareResponse' })

export type ContentMalwareResponse = Schema.Schema.Type<typeof ContentMalwareResponseSchema>

export const ContentPackageResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        cpes: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'A list of Common Platform Enumerations that may uniquely identify the package',
          }),
        ),
        license: Schema.optionalKey(
          Schema.String.annotate({ description: "Deprecated in favor of the 'licenses' field\"" }),
        ),
        licenses: Schema.optionalKey(Schema.Array(Schema.String)),
        location: Schema.optionalKey(Schema.String),
        origin: Schema.optionalKey(Schema.String),
        package: Schema.optionalKey(Schema.String),
        size: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        version: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  content_type: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Package content listings from images' })
  .annotate({ identifier: 'ContentPackageResponse' })

export type ContentPackageResponse = Schema.Schema.Type<typeof ContentPackageResponseSchema>

export const ContentResponseSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  content_type: Schema.optionalKey(Schema.String),
  imageDigest: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Generic wrapper for content listings from images' })
  .annotate({ identifier: 'ContentResponse' })

export type ContentResponse = Schema.Schema.Type<typeof ContentResponseSchema>

export const CredentialListSchema = Schema.Array(AccessCredentialSchema).annotate({
  identifier: 'CredentialList',
})

export type CredentialList = Schema.Schema.Type<typeof CredentialListSchema>

export const DeleteImageResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  digest: Schema.String,
  status: Schema.Literals(['not_found', 'deleting', 'delete_failed']).annotate({
    description: 'Current status of the image deletion',
  }),
})
  .annotate({ description: 'Image deletion response containing status and details' })
  .annotate({ identifier: 'DeleteImageResponse' })

export type DeleteImageResponse = Schema.Schema.Type<typeof DeleteImageResponseSchema>

export const DeleteImageResponseListSchema = Schema.Array(DeleteImageResponseSchema)
  .annotate({ description: 'A list of delete image responses' })
  .annotate({ identifier: 'DeleteImageResponseList' })

export type DeleteImageResponseList = Schema.Schema.Type<typeof DeleteImageResponseListSchema>

export const EventDescriptionSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message associated with the event type' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of resource this event is generated from' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fully qualified event type as would be seen in the event payload',
    }),
  ),
})
  .annotate({ description: 'A description of an event type' })
  .annotate({ identifier: 'EventDescription' })

export type EventDescription = Schema.Schema.Type<typeof EventDescriptionSchema>

export const EventSubcategorySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  events: Schema.optionalKey(Schema.Array(EventDescriptionSchema)),
  name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'A collection of events related to each other' })
  .annotate({ identifier: 'EventSubcategory' })

export type EventSubcategory = Schema.Schema.Type<typeof EventSubcategorySchema>

export const EventCategorySchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  subcategories: Schema.optionalKey(Schema.Array(EventSubcategorySchema)),
})
  .annotate({ description: 'A collection of event subcategories' })
  .annotate({ identifier: 'EventCategory' })

export type EventCategory = Schema.Schema.Type<typeof EventCategorySchema>

export const EventResponseSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  event: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(Schema.String),
      details: Schema.optionalKey(Schema.Struct({})),
      level: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
      resource: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
        }),
      ),
      source: Schema.optionalKey(
        Schema.Struct({
          base_url: Schema.optionalKey(Schema.String),
          hostid: Schema.optionalKey(Schema.String),
          request_id: Schema.optionalKey(Schema.String),
          servicename: Schema.optionalKey(Schema.String),
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  generated_uuid: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'A record of occurance of an asynchronous event triggered either by system or by user activity',
  })
  .annotate({ identifier: 'EventResponse' })

export type EventResponse = Schema.Schema.Type<typeof EventResponseSchema>

export const EventTypesListSchema = Schema.Array(EventCategorySchema)
  .annotate({ description: 'Array of EventCategory objects' })
  .annotate({ identifier: 'EventTypesList' })

export type EventTypesList = Schema.Schema.Type<typeof EventTypesListSchema>

export const EventsListSchema = Schema.Struct({
  item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of events in this page' }),
  ),
  next_page: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean flag, True indicates there are more events and False otherwise',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Page number of this result set' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(EventResponseSchema).annotate({ description: 'List of events' }),
  ),
})
  .annotate({ description: 'Response envelope for paginated listing of events' })
  .annotate({ identifier: 'EventsList' })

export type EventsList = Schema.Schema.Type<typeof EventsListSchema>

export const FeedGroupMetadataSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_sync: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  record_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'FeedGroupMetadata' })

export type FeedGroupMetadata = Schema.Schema.Type<typeof FeedGroupMetadataSchema>

export const FeedMetadataSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the metadata record was created in engine (first seen on source)',
    }),
  ),
  groups: Schema.optionalKey(Schema.Array(FeedGroupMetadataSchema)),
  last_full_sync: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of the feed' })),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the metadata was last updated' }),
  ),
})
  .annotate({
    description:
      'Metadata on a single feed based on what the engine finds from querying the endpoints',
  })
  .annotate({ identifier: 'FeedMetadata' })

export type FeedMetadata = Schema.Schema.Type<typeof FeedMetadataSchema>

export const GroupSyncResultSchema = Schema.Struct({
  group: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the group' })),
  status: Schema.optionalKey(Schema.Literals(['success', 'failure'])),
  total_time_seconds: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The duration of the group sync in seconds' }),
  ),
  updated_image_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
    }),
  ),
  updated_record_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of feed data records synced down as either updates or new records',
    }),
  ),
}).annotate({ identifier: 'GroupSyncResult' })

export type GroupSyncResult = Schema.Schema.Type<typeof GroupSyncResultSchema>

export const FeedSyncResultSchema = Schema.Struct({
  feed: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the feed synced' })),
  groups: Schema.optionalKey(
    Schema.Array(GroupSyncResultSchema).annotate({ description: 'Array of group sync results' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['success', 'failure']).annotate({
      description: 'The result of the sync operations, either co',
    }),
  ),
  total_time_seconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
    }),
  ),
})
  .annotate({ description: 'The result of a sync of a single feed' })
  .annotate({ identifier: 'FeedSyncResult' })

export type FeedSyncResult = Schema.Schema.Type<typeof FeedSyncResultSchema>

export const FeedSyncResultsSchema = Schema.Array(FeedSyncResultSchema)
  .annotate({
    description:
      'An array of feed sync summaries representing the result of an explicit feed sync operation',
  })
  .annotate({ identifier: 'FeedSyncResults' })

export type FeedSyncResults = Schema.Schema.Type<typeof FeedSyncResultsSchema>

export const RegexContentMatchSchema = Schema.Struct({
  lines: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'A list of line numbers in the file that matched the regex',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name associated with the regular expression' }),
  ),
  regex: Schema.optionalKey(
    Schema.String.annotate({ description: 'The regular expression used for the match' }),
  ),
})
  .annotate({ description: 'Match of a named regex on a file' })
  .annotate({ identifier: 'RegexContentMatch' })

export type RegexContentMatch = Schema.Schema.Type<typeof RegexContentMatchSchema>

export const FileContentSearchResultSchema = Schema.Struct({
  matches: Schema.optionalKey(Schema.Array(RegexContentMatchSchema)),
  path: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The retrieved file entry including content (b64 encoded)' })
  .annotate({ identifier: 'FileContentSearchResult' })

export type FileContentSearchResult = Schema.Schema.Type<typeof FileContentSearchResultSchema>

export const FileContentSearchListSchema = Schema.Array(FileContentSearchResultSchema)
  .annotate({ description: 'Simple array of RetrievedFileMetadata objects' })
  .annotate({ identifier: 'FileContentSearchList' })

export type FileContentSearchList = Schema.Schema.Type<typeof FileContentSearchListSchema>

export const TriggerParamSpecSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  example: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Parameter name as it appears in policy document' }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this a required parameter or optional' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'deprecated', 'eol']).annotate({
      description: 'State of the trigger parameter',
    }),
  ),
  superceded_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of another trigger that supercedes this on functionally if this is deprecated',
    }),
  ),
  validator: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
    }),
  ),
}).annotate({ identifier: 'TriggerParamSpec' })

export type TriggerParamSpec = Schema.Schema.Type<typeof TriggerParamSpecSchema>

export const TriggerSpecSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trigger description for what it tests and when it will fire during evaluation',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the trigger as it would appear in a policy document',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(TriggerParamSpecSchema).annotate({
      description: 'The list of parameters that are valid for this trigger',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'deprecated', 'eol']).annotate({
      description: 'State of the trigger',
    }),
  ),
  superceded_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of another trigger that supercedes this on functionally if this is deprecated',
    }),
  ),
})
  .annotate({ description: 'Definition of a trigger and its parameters' })
  .annotate({ identifier: 'TriggerSpec' })

export type TriggerSpec = Schema.Schema.Type<typeof TriggerSpecSchema>

export const GateSpecSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the gate' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gate name, as it would appear in a policy document' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'deprecated', 'eol']).annotate({
      description: "State of the gate and transitively all triggers it contains if not 'active'",
    }),
  ),
  superceded_by: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of another trigger that supercedes this on functionally if this is deprecated',
    }),
  ),
  triggers: Schema.optionalKey(
    Schema.Array(TriggerSpecSchema).annotate({
      description: 'List of the triggers that can fire for this Gate',
    }),
  ),
})
  .annotate({
    description:
      'A description of the set of gates available in this engine and the triggers and parameters supported',
  })
  .annotate({ identifier: 'GateSpec' })

export type GateSpec = Schema.Schema.Type<typeof GateSpecSchema>

export const ImageAnalysisReferencesSchema = Schema.Array(
  Schema.String.annotate({ description: 'Image digest' }),
)
  .annotate({ description: 'List of image digests to archive' })
  .annotate({ identifier: 'ImageAnalysisReferences' })

export type ImageAnalysisReferences = Schema.Schema.Type<typeof ImageAnalysisReferencesSchema>

export const ImageAnalysisReportSchema = Schema.Struct({})
  .annotate({ description: 'Analysis report json to be imported' })
  .annotate({ identifier: 'ImageAnalysisReport' })

export type ImageAnalysisReport = Schema.Schema.Type<typeof ImageAnalysisReportSchema>

export const RegistryDigestSourceSchema = Schema.NullOr(
  Schema.Struct({
    creation_timestamp_override: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
      }),
    ),
    dockerfile: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9+\/=]+$/)).annotate({
        description:
          'Base64 encoded content of the dockerfile used to build the image, if available.',
      }),
    ),
    pullstring: Schema.String.annotate({
      description: 'A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)',
    }),
    tag: Schema.String.annotate({
      description:
        'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
    }),
  }),
)
  .annotate({
    description:
      'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
  })
  .annotate({ identifier: 'RegistryDigestSource' })

export type RegistryDigestSource = Schema.Schema.Type<typeof RegistryDigestSourceSchema>

export const ImportContentDigestsSchema = Schema.Struct({
  dockerfile: Schema.optionalKey(
    Schema.String.annotate({ description: 'Digest for reference content for dockerfile' }),
  ),
  image_config: Schema.String.annotate({
    description: 'Digest for reference content for image config',
  }),
  manifest: Schema.String.annotate({
    description: 'Digest to reference content for the image manifest',
  }),
  packages: Schema.String.annotate({ description: 'Digest to use for the packages content' }),
  parent_manifest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Digest for reference content for parent manifest' }),
  ),
})
  .annotate({ description: 'Digest of content to use in the final import' })
  .annotate({ identifier: 'ImportContentDigests' })

export type ImportContentDigests = Schema.Schema.Type<typeof ImportContentDigestsSchema>

export const ImageImportManifestSchema = Schema.NullOr(
  Schema.Struct({
    contents: ImportContentDigestsSchema,
    digest: Schema.String,
    local_image_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'An "imageId" as used by Docker if available' }),
    ),
    operation_uuid: Schema.String,
    parent_digest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
      }),
    ),
    tags: Schema.Array(
      Schema.String.annotate({
        description: 'Full docker reference tags',
        jsonSchemaExamples: ['docker.io/library/nginx:latest'],
      }),
    ),
  }),
).annotate({ identifier: 'ImageImportManifest' })

export type ImageImportManifest = Schema.Schema.Type<typeof ImageImportManifestSchema>

export const RegistryTagSourceSchema = Schema.NullOr(
  Schema.Struct({
    dockerfile: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9+\/=]+$/)).annotate({
        description:
          'Base64 encoded content of the dockerfile used to build the image, if available.',
      }),
    ),
    pullstring: Schema.String.annotate({
      description:
        'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
    }),
  }),
)
  .annotate({
    description:
      'An image reference using a tag in a registry, this is the most common source type.',
  })
  .annotate({ identifier: 'RegistryTagSource' })

export type RegistryTagSource = Schema.Schema.Type<typeof RegistryTagSourceSchema>

export const ImageSourceSchema = Schema.Struct({
  archive: Schema.optionalKey(AnalysisArchiveSourceSchema),
  digest: Schema.optionalKey(RegistryDigestSourceSchema),
  import: Schema.optionalKey(ImageImportManifestSchema),
  tag: Schema.optionalKey(RegistryTagSourceSchema),
})
  .annotate({
    description: 'A set of analysis source types. Only one may be set in any given request.',
  })
  .annotate({ identifier: 'ImageSource' })

export type ImageSource = Schema.Schema.Type<typeof ImageSourceSchema>

export const ImageAnalysisRequestSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Annotations to be associated with the added image in key/value form',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
    }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
    }),
  ),
  dockerfile: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9+\/=]+$/)).annotate({
      description:
        "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
    }),
  ),
  image_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
    }),
  ),
  source: Schema.optionalKey(ImageSourceSchema),
  tag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
    }),
  ),
})
  .annotate({
    description:
      'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
  })
  .annotate({ identifier: 'ImageAnalysisRequest' })

export type ImageAnalysisRequest = Schema.Schema.Type<typeof ImageAnalysisRequestSchema>

export const ImageContentDeleteResponseSchema = Schema.Struct({}).annotate({
  identifier: 'ImageContentDeleteResponse',
})

export type ImageContentDeleteResponse = Schema.Schema.Type<typeof ImageContentDeleteResponseSchema>

export const ImageFilterSchema = Schema.Struct({
  digest: Schema.optionalKey(Schema.String),
  tag: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Filter for an image list by id, tag, or digest, but not both' })
  .annotate({ identifier: 'ImageFilter' })

export type ImageFilter = Schema.Schema.Type<typeof ImageFilterSchema>

export const ImageImportContentResponseSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  digest: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ImageImportContentResponse' })

export type ImageImportContentResponse = Schema.Schema.Type<typeof ImageImportContentResponseSchema>

export const ImageImportOperationSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'queued', 'processing', 'complete', 'failed', 'expired']),
  ),
  uuid: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'An import record, creating a unique identifier for referencing the operation as well as its state',
  })
  .annotate({ identifier: 'ImageImportOperation' })

export type ImageImportOperation = Schema.Schema.Type<typeof ImageImportOperationSchema>

export const ImageImportsSchema = Schema.Array(ImageImportOperationSchema).annotate({
  identifier: 'ImageImports',
})

export type ImageImports = Schema.Schema.Type<typeof ImageImportsSchema>

export const ImportPackageRelationshipSchema = Schema.Struct({
  child: Schema.String,
  metadata: Schema.optionalKey(Schema.Unknown),
  parent: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ImportPackageRelationship' })

export type ImportPackageRelationship = Schema.Schema.Type<typeof ImportPackageRelationshipSchema>

export const ImportPackageLocationSchema = Schema.Struct({
  layerID: Schema.optionalKey(Schema.String),
  path: Schema.String,
}).annotate({ identifier: 'ImportPackageLocation' })

export type ImportPackageLocation = Schema.Schema.Type<typeof ImportPackageLocationSchema>

export const ImportPackageSchema = Schema.Struct({
  cpes: Schema.Array(Schema.String),
  foundBy: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  language: Schema.String,
  licenses: Schema.Array(Schema.String),
  locations: Schema.Array(ImportPackageLocationSchema),
  metadata: Schema.optionalKey(Schema.Struct({})),
  metadataType: Schema.String,
  name: Schema.String,
  purl: Schema.optionalKey(Schema.String),
  type: Schema.String,
  version: Schema.String,
}).annotate({ identifier: 'ImportPackage' })

export type ImportPackage = Schema.Schema.Type<typeof ImportPackageSchema>

export const ImportDescriptorSchema = Schema.Struct({
  name: Schema.String,
  version: Schema.String,
}).annotate({ identifier: 'ImportDescriptor' })

export type ImportDescriptor = Schema.Schema.Type<typeof ImportDescriptorSchema>

export const ImportDistributionSchema = Schema.Struct({
  idLike: Schema.String,
  name: Schema.String,
  version: Schema.String,
}).annotate({ identifier: 'ImportDistribution' })

export type ImportDistribution = Schema.Schema.Type<typeof ImportDistributionSchema>

export const ImportSchemaSchema = Schema.Struct({
  url: Schema.String,
  version: Schema.String,
}).annotate({ identifier: 'ImportSchema' })

export type ImportSchema = Schema.Schema.Type<typeof ImportSchemaSchema>

export const ImportSourceSchema = Schema.Struct({
  target: Schema.Unknown,
  type: Schema.String,
}).annotate({ identifier: 'ImportSource' })

export type ImportSource = Schema.Schema.Type<typeof ImportSourceSchema>

export const ImagePackageManifestSchema = Schema.Struct({
  artifactRelationships: Schema.optionalKey(Schema.Array(ImportPackageRelationshipSchema)),
  artifacts: Schema.Array(ImportPackageSchema),
  descriptor: Schema.optionalKey(ImportDescriptorSchema),
  distro: ImportDistributionSchema,
  schema: Schema.optionalKey(ImportSchemaSchema),
  source: ImportSourceSchema,
}).annotate({ identifier: 'ImagePackageManifest' })

export type ImagePackageManifest = Schema.Schema.Type<typeof ImagePackageManifestSchema>

export const ImageRefSchema = Schema.Struct({
  type: Schema.Literals(['tag', 'digest', 'id']),
  value: Schema.String,
})
  .annotate({ description: 'A reference to an image' })
  .annotate({ identifier: 'ImageRef' })

export type ImageRef = Schema.Schema.Type<typeof ImageRefSchema>

export const ImageReferenceSchema = Schema.Struct({
  analyzed_at: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
    }),
  ),
  digest: Schema.optionalKey(Schema.String.annotate({ description: 'The image digest' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The image id if available' })),
  tag_history: Schema.optionalKey(Schema.Array(TagEntrySchema)),
})
  .annotate({
    description:
      'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
  })
  .annotate({ identifier: 'ImageReference' })

export type ImageReference = Schema.Schema.Type<typeof ImageReferenceSchema>

export const ImageSelectionRuleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  image: ImageRefSchema,
  name: Schema.String,
  registry: Schema.String,
  repository: Schema.String,
}).annotate({ identifier: 'ImageSelectionRule' })

export type ImageSelectionRule = Schema.Schema.Type<typeof ImageSelectionRuleSchema>

export const PackageReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Package name' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
    }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A version for the package. If null, then references all versions',
    }),
  ),
  will_not_fix: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether a vendor will or will not fix a vulnerabitlity',
    }),
  ),
})
  .annotate({
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  })
  .annotate({ identifier: 'PackageReference' })

export type PackageReference = Schema.Schema.Type<typeof PackageReferenceSchema>

export const ImageWithPackagesSchema = Schema.Struct({
  image: Schema.optionalKey(ImageReferenceSchema),
  packages: Schema.optionalKey(Schema.Array(PackageReferenceSchema)),
})
  .annotate({ description: 'An image record that contains packages' })
  .annotate({ identifier: 'ImageWithPackages' })

export type ImageWithPackages = Schema.Schema.Type<typeof ImageWithPackagesSchema>

export const ImportContentDigestListSchema = Schema.Array(
  Schema.String.annotate({ description: 'String digest of an uploaded content' }),
).annotate({ identifier: 'ImportContentDigestList' })

export type ImportContentDigestList = Schema.Schema.Type<typeof ImportContentDigestListSchema>

export const LocalAnalysisSourceSchema = Schema.Struct({
  digest: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'LocalAnalysisSource' })

export type LocalAnalysisSource = Schema.Schema.Type<typeof LocalAnalysisSourceSchema>

export const MappingRuleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  image: ImageRefSchema,
  name: Schema.String,
  policy_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
    }),
  ),
  policy_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'PolicyId to evaluate' })).annotate({
      description: 'List of policyIds to evaluate in order, to completion',
    }),
  ),
  registry: Schema.String,
  repository: Schema.String,
  whitelist_ids: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'MappingRule' })

export type MappingRule = Schema.Schema.Type<typeof MappingRuleSchema>

export const MetadataResponseSchema = Schema.Struct({
  imageDigest: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Unknown),
  metadata_type: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Generic wrapper for metadata listings from images' })
  .annotate({ identifier: 'MetadataResponse' })

export type MetadataResponse = Schema.Schema.Type<typeof MetadataResponseSchema>

export const NativeSbomSchema = Schema.Struct({}).annotate({ identifier: 'NativeSbom' })

export type NativeSbom = Schema.Schema.Type<typeof NativeSbomSchema>

export const NvdDataObjectSchema = Schema.Struct({
  cvss_v2: Schema.optionalKey(CVSSV2ScoresSchema),
  cvss_v3: Schema.optionalKey(CVSSV3ScoresSchema),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'NVD Vulnerability ID' })),
}).annotate({ identifier: 'NvdDataObject' })

export type NvdDataObject = Schema.Schema.Type<typeof NvdDataObjectSchema>

export const NvdDataListSchema = Schema.Array(NvdDataObjectSchema)
  .annotate({ description: 'List of Nvd Data objects' })
  .annotate({ identifier: 'NvdDataList' })

export type NvdDataList = Schema.Schema.Type<typeof NvdDataListSchema>

export const PaginationPropertiesSchema = Schema.Struct({
  next_page: Schema.optionalKey(
    Schema.String.annotate({
      description: 'True if additional pages exist (page + 1) or False if this is the last page',
    }),
  ),
  page: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page number returned (should match the requested page query string param)',
    }),
  ),
  returned_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items sent in this response',
    }),
  ),
})
  .annotate({
    description:
      'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
  })
  .annotate({ identifier: 'PaginationProperties' })

export type PaginationProperties = Schema.Schema.Type<typeof PaginationPropertiesSchema>

export const PaginatedImageListSchema = (() => {
  const M0 = PaginationPropertiesSchema
  const M1 = Schema.Struct({ images: Schema.optionalKey(Schema.Array(ImageWithPackagesSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({ description: 'Pagination wrapped list of images that match some filter' })
  .annotate({ identifier: 'PaginatedImageList' })

export type PaginatedImageList = Schema.Schema.Type<typeof PaginatedImageListSchema>

export const VulnerabilityReferenceSchema = Schema.Struct({
  source: Schema.optionalKey(Schema.String.annotate({ description: 'The reference source' })),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The reference url' })),
})
  .annotate({ description: 'An external link/reference' })
  .annotate({ identifier: 'VulnerabilityReference' })

export type VulnerabilityReference = Schema.Schema.Type<typeof VulnerabilityReferenceSchema>

export const VendorDataObjectSchema = Schema.Struct({
  cvss_v2: Schema.optionalKey(CVSSV2ScoresSchema),
  cvss_v3: Schema.optionalKey(CVSSV3ScoresSchema),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Vendor Vulnerability ID' })),
}).annotate({ identifier: 'VendorDataObject' })

export type VendorDataObject = Schema.Schema.Type<typeof VendorDataObjectSchema>

export const VendorDataListSchema = Schema.Array(VendorDataObjectSchema)
  .annotate({ description: 'List of Vendor Data objects' })
  .annotate({ identifier: 'VendorDataList' })

export type VendorDataList = Schema.Schema.Type<typeof VendorDataListSchema>

export const StandaloneVulnerabilitySchema = Schema.Struct({
  affected_packages: Schema.optionalKey(
    Schema.Array(PackageReferenceSchema).annotate({
      description:
        'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the vulnerability if available' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
    }),
  ),
  nvd_data: Schema.optionalKey(NvdDataListSchema),
  references: Schema.optionalKey(
    Schema.Array(VulnerabilityReferenceSchema).annotate({
      description: 'List of references including',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']).annotate({
      description: 'Severity label specific to the namepsace',
    }),
  ),
  vendor_data: Schema.optionalKey(VendorDataListSchema),
})
  .annotate({
    description:
      'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
  })
  .annotate({ identifier: 'StandaloneVulnerability' })

export type StandaloneVulnerability = Schema.Schema.Type<typeof StandaloneVulnerabilitySchema>

export const PaginatedVulnerabilityListSchema = (() => {
  const M0 = PaginationPropertiesSchema
  const M1 = Schema.Struct({
    vulnerabilities: Schema.optionalKey(
      Schema.Array(StandaloneVulnerabilitySchema).annotate({
        description: 'The listing of matching vulnerabilities for the query subject to pagination',
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'A paginated listing of vulnerability records sorted by ID in descending order',
  })
  .annotate({ identifier: 'PaginatedVulnerabilityList' })

export type PaginatedVulnerabilityList = Schema.Schema.Type<typeof PaginatedVulnerabilityListSchema>

export const VulnerablePackageReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Package name' })),
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vulnerability namespace of affected package' }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Severity of vulnerability affecting package' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
    }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A version for the package. If null, then references all versions',
    }),
  ),
})
  .annotate({
    description:
      'A record of a software item which is vulnerable or carries a fix for a vulnerability',
  })
  .annotate({ identifier: 'VulnerablePackageReference' })

export type VulnerablePackageReference = Schema.Schema.Type<typeof VulnerablePackageReferenceSchema>

export const VulnerableImageSchema = Schema.Struct({
  affected_packages: Schema.optionalKey(Schema.Array(VulnerablePackageReferenceSchema)),
  image: Schema.optionalKey(ImageReferenceSchema),
})
  .annotate({
    description:
      'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
  })
  .annotate({ identifier: 'VulnerableImage' })

export type VulnerableImage = Schema.Schema.Type<typeof VulnerableImageSchema>

export const PaginatedVulnerableImageListSchema = (() => {
  const M0 = PaginationPropertiesSchema
  const M1 = Schema.Struct({ images: Schema.optionalKey(Schema.Array(VulnerableImageSchema)) })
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()
  .annotate({
    description: 'Pagination wrapped list of images with vulnerabilties that match some filter',
  })
  .annotate({ identifier: 'PaginatedVulnerableImageList' })

export type PaginatedVulnerableImageList = Schema.Schema.Type<
  typeof PaginatedVulnerableImageListSchema
>

export const PolicyRuleSchema = Schema.Struct({
  action: Schema.Literals(['GO', 'STOP', 'WARN']),
  gate: Schema.String,
  id: Schema.optionalKey(Schema.String),
  params: Schema.optionalKey(
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
  trigger: Schema.String,
})
  .annotate({
    description:
      'A rule that defines and decision value if the match is found true for a given image.',
  })
  .annotate({ identifier: 'PolicyRule' })

export type PolicyRule = Schema.Schema.Type<typeof PolicyRuleSchema>

export const PolicySchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  id: Schema.String,
  name: Schema.optionalKey(Schema.String),
  rules: Schema.optionalKey(Schema.Array(PolicyRuleSchema)),
  version: Schema.String,
}).annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const WhitelistItemSchema = Schema.Struct({
  expires_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.isPattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:\:\d+)?[A-Z]?$/),
    ),
  ),
  gate: Schema.String,
  id: Schema.optionalKey(Schema.String),
  trigger_id: Schema.String,
})
  .annotate({
    description:
      'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
  })
  .annotate({ identifier: 'WhitelistItem' })

export type WhitelistItem = Schema.Schema.Type<typeof WhitelistItemSchema>

export const WhitelistSchema = Schema.Struct({
  comment: Schema.optionalKey(Schema.String),
  id: Schema.String,
  items: Schema.optionalKey(Schema.Array(WhitelistItemSchema)),
  name: Schema.optionalKey(Schema.String),
  version: Schema.String,
})
  .annotate({
    description: 'A collection of whitelist items to match a policy evaluation against.',
  })
  .annotate({ identifier: 'Whitelist' })

export type Whitelist = Schema.Schema.Type<typeof WhitelistSchema>

export const PolicyBundleSchema = Schema.Struct({
  blacklisted_images: Schema.optionalKey(
    Schema.Array(ImageSelectionRuleSchema).annotate({
      description:
        'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the bundle, human readable' }),
  ),
  id: Schema.String.annotate({ description: 'Id of the bundle' }),
  mappings: Schema.Array(MappingRuleSchema).annotate({
    description:
      'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human readable name for the bundle' }),
  ),
  policies: Schema.Array(PolicySchema).annotate({
    description:
      'Policies which define the go/stop/warn status of an image using rule matches on image properties',
  }),
  version: Schema.String.annotate({ description: 'Version id for this bundle format' }),
  whitelisted_images: Schema.optionalKey(
    Schema.Array(ImageSelectionRuleSchema).annotate({
      description:
        'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
    }),
  ),
  whitelists: Schema.optionalKey(
    Schema.Array(WhitelistSchema).annotate({
      description:
        'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
    }),
  ),
})
  .annotate({
    description:
      'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
  })
  .annotate({ identifier: 'PolicyBundle' })

export type PolicyBundle = Schema.Schema.Type<typeof PolicyBundleSchema>

export const PolicyBundleRecordSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the bundle is currently defined to be used automatically',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  policyId: Schema.optionalKey(Schema.String.annotate({ description: "The bundle's identifier" })),
  policy_source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source location of where the policy bundle originated',
    }),
  ),
  policybundle: Schema.optionalKey(PolicyBundleSchema),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'UserId of the user that owns the bundle' }),
  ),
})
  .annotate({ description: 'A policy bundle plus some metadata' })
  .annotate({ identifier: 'PolicyBundleRecord' })

export type PolicyBundleRecord = Schema.Schema.Type<typeof PolicyBundleRecordSchema>

export const PolicyBundleListSchema = Schema.Array(PolicyBundleRecordSchema)
  .annotate({ description: 'List of PolicyBundleRecord objects' })
  .annotate({ identifier: 'PolicyBundleList' })

export type PolicyBundleList = Schema.Schema.Type<typeof PolicyBundleListSchema>

export const PolicyEvalNotificationPayloadSchema = (() => {
  const M0 = GenericNotificationPayloadSchema
  const M1 = Schema.Struct({
    annotations: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'List of Corresponding Image Annotations',
      }),
    ),
    curr_eval: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'The Current Policy Evaluation result' }),
    ),
    last_eval: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'The Previous Policy Evaluation result' }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'PolicyEvalNotificationPayload' })

export type PolicyEvalNotificationPayload = Schema.Schema.Type<
  typeof PolicyEvalNotificationPayloadSchema
>

export const PolicyEvalNotificationDataSchema = (() => {
  const M0 = BaseNotificationDataSchema
  const M1 = Schema.Struct({
    notification_payload: Schema.optionalKey(PolicyEvalNotificationPayloadSchema),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'PolicyEvalNotificationData' })

export type PolicyEvalNotificationData = Schema.Schema.Type<typeof PolicyEvalNotificationDataSchema>

export const PolicyEvalNotificationSchema = (() => {
  const M0 = NotificationBaseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(PolicyEvalNotificationDataSchema) }).annotate(
    { description: 'The Notification Object definition for Policy Eval Notifications' },
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'PolicyEvalNotification' })

export type PolicyEvalNotification = Schema.Schema.Type<typeof PolicyEvalNotificationSchema>

export const PolicyEvaluationSchema = Schema.Struct({})
  .annotate({ description: 'Evaluation response object' })
  .annotate({ identifier: 'PolicyEvaluation' })

export type PolicyEvaluation = Schema.Schema.Type<typeof PolicyEvaluationSchema>

export const PolicyEvaluationListSchema = Schema.Array(PolicyEvaluationSchema)
  .annotate({ description: 'Evaluation response object' })
  .annotate({ identifier: 'PolicyEvaluationList' })

export type PolicyEvaluationList = Schema.Schema.Type<typeof PolicyEvaluationListSchema>

export const RegistryConfigurationSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_upated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  registry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'hostname:port string for accessing the registry, as would be used in a docker pull operation',
    }),
  ),
  registry_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'human readable name associated with registry record' }),
  ),
  registry_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of registry' })),
  registry_user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username portion of credential to use for this registry',
    }),
  ),
  registry_verify: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use TLS/SSL verification for the registry URL' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Engine user that owns this registry entry' }),
  ),
})
  .annotate({
    description:
      'A registry entry describing the endpoint and credentials for a registry to pull images from',
  })
  .annotate({ identifier: 'RegistryConfiguration' })

export type RegistryConfiguration = Schema.Schema.Type<typeof RegistryConfigurationSchema>

export const RegistryConfigurationListSchema = Schema.Array(RegistryConfigurationSchema)
  .annotate({ description: 'List of registry configurations' })
  .annotate({ identifier: 'RegistryConfigurationList' })

export type RegistryConfigurationList = Schema.Schema.Type<typeof RegistryConfigurationListSchema>

export const RegistryConfigurationRequestSchema = Schema.Struct({
  registry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
    }),
  ),
  registry_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'human readable name associated with registry record' }),
  ),
  registry_pass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Password portion of credential to use for this registry',
    }),
  ),
  registry_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of registry' })),
  registry_user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username portion of credential to use for this registry',
    }),
  ),
  registry_verify: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use TLS/SSL verification for the registry URL' }),
  ),
})
  .annotate({
    description: 'A registry record describing the endpoint and credentials for a registry',
  })
  .annotate({ identifier: 'RegistryConfigurationRequest' })

export type RegistryConfigurationRequest = Schema.Schema.Type<
  typeof RegistryConfigurationRequestSchema
>

export const RepositoryTagListSchema = Schema.Array(Schema.String)
  .annotate({ description: 'List of discovered tags in a repository' })
  .annotate({ identifier: 'RepositoryTagList' })

export type RepositoryTagList = Schema.Schema.Type<typeof RepositoryTagListSchema>

export const RetrievedFileSchema = Schema.Struct({
  b64_content: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The retrieved file entry including content (b64 encoded)' })
  .annotate({ identifier: 'RetrievedFile' })

export type RetrievedFile = Schema.Schema.Type<typeof RetrievedFileSchema>

export const RetrievedFileListSchema = Schema.Array(RetrievedFileSchema)
  .annotate({ description: 'Simple array of RetrievedFileMetadata objects' })
  .annotate({ identifier: 'RetrievedFileList' })

export type RetrievedFileList = Schema.Schema.Type<typeof RetrievedFileListSchema>

export const SecretSearchResultSchema = Schema.Struct({
  matches: Schema.optionalKey(Schema.Array(RegexContentMatchSchema)),
  path: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'The retrieved file entry including content (b64 encoded)' })
  .annotate({ identifier: 'SecretSearchResult' })

export type SecretSearchResult = Schema.Schema.Type<typeof SecretSearchResultSchema>

export const SecretSearchListSchema = Schema.Array(SecretSearchResultSchema)
  .annotate({ description: 'Simple array of RetrievedFileMetadata objects' })
  .annotate({ identifier: 'SecretSearchList' })

export type SecretSearchList = Schema.Schema.Type<typeof SecretSearchListSchema>

export const StatusResponseSchema = Schema.Struct({
  available: Schema.optionalKey(Schema.Boolean),
  busy: Schema.optionalKey(Schema.Boolean),
  db_version: Schema.optionalKey(Schema.String),
  detail: Schema.optionalKey(Schema.Struct({})),
  message: Schema.optionalKey(Schema.String),
  up: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'System status response' })
  .annotate({ identifier: 'StatusResponse' })

export type StatusResponse = Schema.Schema.Type<typeof StatusResponseSchema>

export const ServiceSchema = Schema.Struct({
  base_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to reach the service, including port as needed',
    }),
  ),
  hostid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id of the host on which the service is executing',
    }),
  ),
  service_detail: Schema.optionalKey(StatusResponseSchema),
  servicename: Schema.optionalKey(
    Schema.String.annotate({ description: 'Registered service name' }),
  ),
  status: Schema.optionalKey(Schema.Boolean),
  status_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A state indicating the condition of the service. Normal operation is 'registered'",
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the service as reported by the service implementation on registration',
    }),
  ),
})
  .annotate({ description: 'A service status record' })
  .annotate({ identifier: 'Service' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ServiceListSchema = Schema.Array(ServiceSchema)
  .annotate({ description: 'A list of service objects' })
  .annotate({ identifier: 'ServiceList' })

export type ServiceList = Schema.Schema.Type<typeof ServiceListSchema>

export const ServiceVersionSchema = Schema.Struct({
  api: Schema.optionalKey(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'Semantic version of the api' }),
      ),
    }).annotate({ description: 'Api Version string' }),
  ),
  db: Schema.optionalKey(
    Schema.Struct({
      schema_version: Schema.optionalKey(
        Schema.String.annotate({ description: 'Semantic version of the db schema' }),
      ),
    }),
  ),
  service: Schema.optionalKey(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Semantic Version string of the service implementation',
        }),
      ),
    }),
  ),
})
  .annotate({ description: 'Version information for a service' })
  .annotate({ identifier: 'ServiceVersion' })

export type ServiceVersion = Schema.Schema.Type<typeof ServiceVersionSchema>

export const SubscriptionSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the subscription currently active' }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'the unique id for this subscription record' }),
  ),
  subscription_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key value that the subscription references. E.g. a tag value or a repo name.',
    }),
  ),
  subscription_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the subscription' }),
  ),
  subscription_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The value of the subscription target' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The userId of the subscribed user' }),
  ),
})
  .annotate({ description: 'Subscription entry' })
  .annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionListSchema = Schema.Array(SubscriptionSchema)
  .annotate({ description: 'List of subscriptions' })
  .annotate({ identifier: 'SubscriptionList' })

export type SubscriptionList = Schema.Schema.Type<typeof SubscriptionListSchema>

export const SubscriptionRequestSchema = Schema.Struct({
  subscription_key: Schema.optionalKey(Schema.String),
  subscription_type: Schema.optionalKey(Schema.String),
  subscription_value: Schema.optionalKey(Schema.NullOr(Schema.String)),
})
  .annotate({ description: 'A subscription entry to add to the system' })
  .annotate({ identifier: 'SubscriptionRequest' })

export type SubscriptionRequest = Schema.Schema.Type<typeof SubscriptionRequestSchema>

export const SubscriptionUpdateSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggle the subscription processing on or off' }),
  ),
  subscription_value: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The new subscription value, e.g. the new tag to be subscribed to',
    }),
  ),
})
  .annotate({ description: 'A modification to a subscription entry to change its status or value' })
  .annotate({ identifier: 'SubscriptionUpdate' })

export type SubscriptionUpdate = Schema.Schema.Type<typeof SubscriptionUpdateSchema>

export const SystemStatusResponseSchema = Schema.Struct({
  service_states: Schema.optionalKey(ServiceListSchema),
})
  .annotate({ description: 'System status response' })
  .annotate({ identifier: 'SystemStatusResponse' })

export type SystemStatusResponse = Schema.Schema.Type<typeof SystemStatusResponseSchema>

export const TagUpdateNotificationPayloadSchema = (() => {
  const M0 = GenericNotificationPayloadSchema
  const M1 = Schema.Struct({
    annotations: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'List of Corresponding Image Annotations',
      }),
    ),
    curr_eval: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description: 'A list containing the current image digest',
      }),
    ),
    last_eval: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description: 'A list containing the previous image digests',
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'TagUpdateNotificationPayload' })

export type TagUpdateNotificationPayload = Schema.Schema.Type<
  typeof TagUpdateNotificationPayloadSchema
>

export const TagUpdateNotificationDataSchema = (() => {
  const M0 = BaseNotificationDataSchema
  const M1 = Schema.Struct({
    notification_payload: Schema.optionalKey(TagUpdateNotificationPayloadSchema),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'TagUpdateNotificationData' })

export type TagUpdateNotificationData = Schema.Schema.Type<typeof TagUpdateNotificationDataSchema>

export const TagUpdateNotificationSchema = (() => {
  const M0 = NotificationBaseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(TagUpdateNotificationDataSchema) }).annotate({
    description: 'The Notification Object definition for Tag Update Notifications',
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'TagUpdateNotification' })

export type TagUpdateNotification = Schema.Schema.Type<typeof TagUpdateNotificationSchema>

export const TokenResponseSchema = Schema.Struct({
  token: Schema.String.annotate({ description: 'The token content' }),
}).annotate({ identifier: 'TokenResponse' })

export type TokenResponse = Schema.Schema.Type<typeof TokenResponseSchema>

export const UserSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestampt the user record was created' }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of the last update to this record' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['native', 'internal', 'external']).annotate({
      description: "The user's type",
    }),
  ),
  username: Schema.String.annotate({ description: 'The username to authenticate with' }),
})
  .annotate({
    description:
      'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
  })
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserCreationRequestSchema = Schema.Struct({
  password: Schema.String.check(Schema.isPattern(/.{6,128}$/)).annotate({
    description: 'The initial password for the user, must be at least 6 characters, up to 128',
  }),
  username: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/),
  ).annotate({ description: 'The username to create' }),
})
  .annotate({
    description:
      'A payload for creating a new user, includes the username and password in a single request',
  })
  .annotate({ identifier: 'UserCreationRequest' })

export type UserCreationRequest = Schema.Schema.Type<typeof UserCreationRequestSchema>

export const UserListSchema = Schema.Array(UserSchema).annotate({ identifier: 'UserList' })

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const VulnDiffResultSchema = Schema.Struct({
  added: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  removed: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  updated: Schema.optionalKey(Schema.Array(Schema.Unknown)),
})
  .annotate({
    description: 'The results of the comparing two vulnerability records during an update',
  })
  .annotate({ identifier: 'VulnDiffResult' })

export type VulnDiffResult = Schema.Schema.Type<typeof VulnDiffResultSchema>

export const VulnUpdateNotificationPayloadSchema = (() => {
  const M0 = GenericNotificationPayloadSchema
  const M1 = Schema.Struct({
    annotations: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'List of Corresponding Image Annotations',
      }),
    ),
    diff_vulnerability_result: Schema.optionalKey(VulnDiffResultSchema),
    imageDigest: Schema.optionalKey(Schema.String),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'VulnUpdateNotificationPayload' })

export type VulnUpdateNotificationPayload = Schema.Schema.Type<
  typeof VulnUpdateNotificationPayloadSchema
>

export const VulnUpdateNotificationDataSchema = (() => {
  const M0 = BaseNotificationDataSchema
  const M1 = Schema.Struct({
    notification_payload: Schema.optionalKey(VulnUpdateNotificationPayloadSchema),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'VulnUpdateNotificationData' })

export type VulnUpdateNotificationData = Schema.Schema.Type<typeof VulnUpdateNotificationDataSchema>

export const VulnUpdateNotificationSchema = (() => {
  const M0 = NotificationBaseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(VulnUpdateNotificationDataSchema) }).annotate(
    { description: 'The Notification Object definition for Tag Update Notifications' },
  )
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})().annotate({ identifier: 'VulnUpdateNotification' })

export type VulnUpdateNotification = Schema.Schema.Type<typeof VulnUpdateNotificationSchema>

export const VulnerabilitySchema = Schema.Struct({
  feed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the feed where vulnerability match was made',
    }),
  ),
  feed_group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the feed group where vulnerability match was made',
    }),
  ),
  fix: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package containing a fix, if available' }),
  ),
  nvd_data: Schema.optionalKey(NvdDataListSchema),
  package: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The package name and version that are vulnerable in the image',
    }),
  ),
  package_cpe: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The CPE string (if applicable) describing the package to vulnerability match',
    }),
  ),
  package_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the vulnerable package artifact' }),
  ),
  package_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location (if applicable) of the vulnerable package in the container filesystem',
    }),
  ),
  package_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of vulnerable package' }),
  ),
  package_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the vulnerable package artifact' }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The severity of the vulnerability' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url for more information about the vulnerability' }),
  ),
  vendor_data: Schema.optionalKey(VendorDataListSchema),
  vuln: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123',
    }),
  ),
  will_not_fix: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether a vendor will fix or not fix the vulnerability',
    }),
  ),
}).annotate({ identifier: 'Vulnerability' })

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const VulnerabilityListSchema = Schema.Array(VulnerabilitySchema)
  .annotate({ description: 'List of Vulnerability objects' })
  .annotate({ identifier: 'VulnerabilityList' })

export type VulnerabilityList = Schema.Schema.Type<typeof VulnerabilityListSchema>

export const VulnerabilityResponseSchema = Schema.Struct({
  imageDigest: Schema.optionalKey(Schema.String),
  vulnerabilities: Schema.optionalKey(VulnerabilityListSchema),
  vulnerability_type: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'envelope containing list of vulnerabilities' })
  .annotate({ identifier: 'VulnerabilityResponse' })

export type VulnerabilityResponse = Schema.Schema.Type<typeof VulnerabilityResponseSchema>

export const AsAccountParameterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AccessCredentialRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessCredentialSchema)) },
  },
  required: true,
}
export const RegistryConfigurationRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(RegistryConfigurationRequestSchema)),
    },
  },
  required: true,
}
