import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArchiveSchema = type({
  id: type('string').describe('The unique identifier that represents an archive.'),
  type: type("'archive'").describe('The value is always `archive`.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The name of the archive.\n\nThe following restrictions to the archive name apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.',
    ),
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the archive in bytes.'),
  description: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  )
    .or('null')
    .describe('The description of the archive.'),
  owned_by: type({
    id: type('string').describe(
      'The unique identifier that represents a user who owns the archive.',
    ),
    type: type('string').describe('The value is always `user`.'),
  }).describe('The part of an archive API response that describes the user who owns the archive.'),
}).describe(
  'An archive is a folder dedicated to storing content that is\nredundant, outdated, or trivial. Content in an archive is not accessible to its\nowner and collaborators.\nTo use this feature, you must request GCM scope for your Box application.',
)

export type Archive = typeof ArchiveSchema.infer

export const ArchivesSchema = type(
  type({
    'entries?': type(ArchiveSchema)
      .array()
      .describe('A list in which each entry represents an archive object.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of archives.')

export type Archives = typeof ArchivesSchema.infer

export const ClientErrorSchema = type({
  'type?': type("'error'").describe('The value will always be `error`.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status of the response.',
  ),
  'code?': type
    .enumerated(
      'created',
      'accepted',
      'no_content',
      'redirect',
      'not_modified',
      'bad_request',
      'unauthorized',
      'forbidden',
      'not_found',
      'method_not_allowed',
      'conflict',
      'precondition_failed',
      'too_many_requests',
      'internal_server_error',
      'unavailable',
      'item_name_invalid',
      'insufficient_scope',
    )
    .describe('A Box-specific error code.'),
  'message?': type('string').describe('A short message describing the error.'),
  'context_info?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe(
      'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
    ),
  'help_url?': type('string').describe(
    'A URL that links to more information about why this error occurred.',
  ),
  'request_id?': type('string').describe(
    'A unique identifier for this response, which can be used\nwhen contacting Box support.',
  ),
}).describe('A generic error.')

export type ClientError = typeof ClientErrorSchema.infer

export const CollaborationPermissionsSchema = type({
  'is_co_owner_role_enabled?': type('boolean').describe(
    'The co-owner role is enabled for collaboration.',
  ),
  'is_editor_role_enabled?': type('boolean').describe(
    'The editor role is enabled for collaboration.',
  ),
  'is_previewer_role_enabled?': type('boolean').describe(
    'The previewer role is enabled for collaboration.',
  ),
  'is_previewer_uploader_role_enabled?': type('boolean').describe(
    'The previewer uploader role is enabled for collaboration.',
  ),
  'is_uploader_role_enabled?': type('boolean').describe(
    'The uploader role is enabled for collaboration.',
  ),
  'is_viewer_role_enabled?': type('boolean').describe(
    'The viewer role is enabled for collaboration.',
  ),
  'is_viewer_uploader_role_enabled?': type('boolean').describe(
    'The viewer uploader role is enabled for collaboration.',
  ),
}).describe('The collaboration permissions.')

export type CollaborationPermissions = typeof CollaborationPermissionsSchema.infer

export const CustomSessionDurationGroupItemSchema = type({
  'id?': type('string').describe('Group ID (numerical).'),
  'name?': type('string').describe('Group Name.'),
}).describe('A custom session duration group item.')

export type CustomSessionDurationGroupItem = typeof CustomSessionDurationGroupItemSchema.infer

export const DocGenBatchBaseSchema = type({
  id: type('string').describe('The unique identifier that represents a Box Doc Gen batch.'),
  type: type("'docgen_batch'").describe('The value will always be `docgen_batch`.'),
}).describe(
  'The basic representation of a Box Doc Gen batch object. A Box Doc Gen batch contains one or more Box Doc Gen jobs.',
)

export type DocGenBatchBase = typeof DocGenBatchBaseSchema.infer

export const FileReferenceSchema = type({
  type: type("'file'").describe('The value will always be `file`.'),
  id: type('string').describe('ID of the object.'),
}).describe('File reference.')

export type FileReference = typeof FileReferenceSchema.infer

export const FileVersionBaseSchema = type({
  id: type('string').describe('The unique identifier that represent a file version.'),
  type: type("'file_version'").describe('The value will always be `file_version`.'),
}).describe(
  'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
)

export type FileVersionBase = typeof FileVersionBaseSchema.infer

export const DocGenDocumentGenerationDataSchema = type({
  generated_file_name: type('string').describe('File name of the output file.'),
  user_input: type({ '[string]': 'unknown' }),
  'external_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'An optional identifier supplied by the caller for this Box Doc Gen job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
    ),
}).describe('The schema for for creating a Box Doc Gen job request.')

export type DocGenDocumentGenerationData = typeof DocGenDocumentGenerationDataSchema.infer

export const DocGenBatchCreateRequestSchema = type({
  file: type(FileReferenceSchema).and(
    type('unknown').describe('A Box Doc Gen template that is used to generate the document.'),
  ),
  'file_version?': type(FileVersionBaseSchema).and(
    type('unknown').describe('File version of a template.'),
  ),
  input_source: type('string').describe(
    'Source of input. The value has to be `api` for all the API-based document generation requests.',
  ),
  destination_folder: type(
    type({
      type: type("'folder'").describe('The value will always be `folder`.'),
      id: type('string').describe('ID of the folder.'),
    }).describe('Folder reference.'),
  ).and(type('unknown').describe('Destination folder for the generated files.')),
  output_type: type('string').describe('Type of the output file.'),
  document_generation_data: type(DocGenDocumentGenerationDataSchema).array(),
}).describe('The schema for creating a Box Doc Gen job batch request.')

export type DocGenBatchCreateRequest = typeof DocGenBatchCreateRequestSchema.infer

export const DocGenJobBaseSchema = type({
  id: type('string').describe('The unique identifier that represent a Box Doc Gen job.'),
  type: type("'docgen_job'").describe('The value will always be `docgen_job`.'),
}).describe('The basic representation of a Box Doc Gen job.')

export type DocGenJobBase = typeof DocGenJobBaseSchema.infer

export const DocGenJobSchema = type(DocGenJobBaseSchema)
  .and(
    type({
      'external_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'An optional identifier supplied by the caller when the Box Doc Gen\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        ),
      'batch?': type(DocGenBatchBaseSchema).and(
        type('unknown').describe('Box Doc Gen batch that the job belongs to.'),
      ),
      'template_file?': type(FileReferenceSchema).and(
        type('unknown').describe('Box Doc Gen template used in the job.'),
      ),
      'template_file_version?': type(FileVersionBaseSchema).and(
        type('unknown').describe('File version of a template.'),
      ),
      'output_file?': type(
        type(FileReferenceSchema).or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        ),
      ).and(
        type('unknown').describe(
          'The output file of the job. This property is `null` until the job is completed.',
        ),
      ),
      'output_file_version?': type(
        type(FileVersionBaseSchema).or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        ),
      ).and(
        type('unknown').describe(
          'File version of the output file. This property is `null` until the job is completed.',
        ),
      ),
      'status?': type(
        "'submitted' | 'completed' | 'failed' | 'completed_with_error' | 'pending'",
      ).describe('Status of the job.'),
      'output_type?': type('string').describe('Type of the generated file.'),
      'failures?': type(
        type({
          errors: type('string[]').describe(
            'A list of errors that occurred during document generation.',
          ),
          warnings: type('string[]').describe(
            'A list of warnings that occurred during document generation.',
          ),
        }),
      )
        .or('null')
        .describe('Errors and warnings that occurred during document generation.'),
    }),
  )
  .describe('A standard representation of a Box Doc Gen job.')

export type DocGenJob = typeof DocGenJobSchema.infer

export const UserBaseSchema = type({
  id: type('string').describe('The unique identifier for this user.'),
  type: type("'user'").describe('The value will always be `user`.'),
}).describe('A mini representation of a user, used when\nnested within another resource.')

export type UserBase = typeof UserBaseSchema.infer

export const EnterpriseReferenceSchema = type({
  'id?': type('string').describe('The unique identifier for this enterprise.'),
  'type?': type("'enterprise'").describe('The value will always be `enterprise`.'),
}).describe('A reference to an enterprise, used when\nnested within another resource.')

export type EnterpriseReference = typeof EnterpriseReferenceSchema.infer

export const DocGenJobFullSchema = type(DocGenJobSchema)
  .and(
    type({
      'created_at?': type('string').describe('Time of job creation.'),
      'created_by?': type(UserBaseSchema).and(
        type('unknown').describe('User who created the job.'),
      ),
      'enterprise?': type(EnterpriseReferenceSchema).and(
        type('unknown').describe('ID of the enterprise.'),
      ),
      'source?': type('string').describe('Source of the request.'),
    }),
  )
  .describe('A full representation of a Box Doc Gen job.')

export type DocGenJobFull = typeof DocGenJobFullSchema.infer

export const DocGenJobsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(DocGenJobSchema).array().describe('List of jobs.') }))
  .describe('A list of Box Doc Gen jobs with a standard set of parameters.')

export type DocGenJobs = typeof DocGenJobsSchema.infer

export const DocGenJobsFullSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(DocGenJobFullSchema).array().describe('List of jobs.') }))
  .describe('A list of Box Doc Gen jobs with a full set of parameters.')

export type DocGenJobsFull = typeof DocGenJobsFullSchema.infer

export const DocGenTagSchema = type({
  tag_content: type('string').describe('The content of the tag.'),
  tag_type: type(
    "'text' | 'arithmetic' | 'conditional' | 'for-loop' | 'table-loop' | 'image'",
  ).describe('Type of the tag.'),
  json_paths: type('string[]').describe('List of the paths.'),
}).describe('A Box Doc Gen template tag object.')

export type DocGenTag = typeof DocGenTagSchema.infer

export const DocGenTagsSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(DocGenTagSchema).array().describe('List of tags.') }))
  .describe('A list of Box Doc Gen tags.')

export type DocGenTags = typeof DocGenTagsSchema.infer

export const DocGenTagsProcessingMessageSchema = type({
  message: type('string').describe(
    'A message informing the user that document tags are still being processed.',
  ),
}).describe('A message informing the user that document tags are still being processed.')

export type DocGenTagsProcessingMessage = typeof DocGenTagsProcessingMessageSchema.infer

export const DocGenTemplateBaseSchema = type({
  'file?': type(FileReferenceSchema).and(
    type('unknown').describe('Enable the file to generate a document from.'),
  ),
}).describe(
  'A base representation of a Box Doc Gen template, used when\nnested within another resource.',
)

export type DocGenTemplateBase = typeof DocGenTemplateBaseSchema.infer

export const DocGenTemplateSchema = type(DocGenTemplateBaseSchema)
  .and(type({ 'file_name?': type('string | null').describe('The name of the template.') }))
  .describe('A Box Doc Gen template object.')

export type DocGenTemplate = typeof DocGenTemplateSchema.infer

export const DocGenTemplateCreateRequestSchema = type({
  file: type(FileReferenceSchema).and(
    type('unknown').describe(
      'Marks the file as a Box Doc Gen template to generate the document from.',
    ),
  ),
}).describe('The schema for marking document as Box Doc Gen template.')

export type DocGenTemplateCreateRequest = typeof DocGenTemplateCreateRequestSchema.infer

export const DocGenTemplatesSchema = type(
  type({
    'limit?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
      ),
    'next_marker?': type('string | null').describe(
      'The marker for the start of the next page of results.',
    ),
    'prev_marker?': type('string | null').describe(
      'The marker for the start of the previous page of results.',
    ),
  }).describe('The part of an API response that describes marker\nbased pagination.'),
)
  .and(type({ 'entries?': type(DocGenTemplateSchema).array().describe('A list of templates.') }))
  .describe('List of Box Doc Gen templates.')

export type DocGenTemplates = typeof DocGenTemplatesSchema.infer

export const EnterpriseConfigurationItemSchema = type({
  'is_used?': type('boolean').describe(
    'Indicates whether a configuration is used for a given enterprise.',
  ),
}).describe('The basic data included in each enterprise configuration response object.')

export type EnterpriseConfigurationItem = typeof EnterpriseConfigurationItemSchema.infer

export const EnterpriseConfigurationItemBooleanSchema = type(EnterpriseConfigurationItemSchema)
  .and(
    type({
      'value?': type('boolean | null').describe(
        'The value of the enterprise configuration as a boolean.',
      ),
    }),
  )
  .describe('An enterprise configuration item with a boolean type value.')

export type EnterpriseConfigurationItemBoolean =
  typeof EnterpriseConfigurationItemBooleanSchema.infer

export const EnterpriseConfigurationItemStringSchema = type(EnterpriseConfigurationItemSchema)
  .and(
    type({
      'value?': type('string | null').describe(
        'The value of the enterprise configuration as a string.',
      ),
    }),
  )
  .describe('An enterprise configuration item with a string type value.')

export type EnterpriseConfigurationItemString = typeof EnterpriseConfigurationItemStringSchema.infer

export const EnterpriseConfigurationItemIntegerSchema = type(EnterpriseConfigurationItemSchema)
  .and(
    type({
      'value?': type('number.integer | null').describe(
        'The value of the enterprise configuration as an integer.',
      ),
    }),
  )
  .describe('An enterprise configuration item with a integer type value.')

export type EnterpriseConfigurationItemInteger =
  typeof EnterpriseConfigurationItemIntegerSchema.infer

export const ExternalCollabSecuritySettingsSchema = type({
  'denylist_domains?': type('string[]').describe(
    'List of domains that are not allowed for external collaboration. Applies if state is `denylist`.',
  ),
  'denylist_emails?': type('string[]').describe(
    'List of email addresses that are not allowed for external collaboration. Applies if state is `denylist`.',
  ),
  'allowlist_domains?': type('string[]').describe(
    'List of domains that are allowed for external collaboration. Applies if state is `allowlist`.',
  ),
  'allowlist_emails?': type('string[]').describe(
    'List of email addresses that are allowed for external collaboration. Applies if state is `allowlist`.',
  ),
  'state?': type('string | null').describe(
    'The state of the external collaboration security settings. Possible values include `enabled`, `disabled`, `allowlist`, and `denylist`.',
  ),
  'scheduled_status?': type('string | null').describe(
    'The status of the scheduling to apply external collaboration security settings. Possible values include `in_progress`, `scheduled`, `completed`, `failed`, and `scheduled_immediate`.',
  ),
  'scheduled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Scheduled at.'),
  'factor_type_settings?': type('string | null').describe(
    'Factor type for the external collaborators authentication. Possible values include `totp`, `any`, or `unknown`.',
  ),
}).describe('External collaboration security settings.')

export type ExternalCollabSecuritySettings = typeof ExternalCollabSecuritySettingsSchema.infer

export const KeysafeSettingsSchema = type({
  'keysafe_enabled?': type('boolean').describe(
    'Whether KeySafe addon is enabled for the enterprise.',
  ),
  'cloud_provider?': type('string | null').describe('The cloud provider.'),
  'key_id?': type('string | null').describe('The key ID.'),
  'account_id?': type('string | null').describe('The account ID.'),
  'location_id?': type('string | null').describe('The location ID.'),
  'project_id?': type('string | null').describe('The project ID.'),
  'keyring_id?': type('string | null').describe('The key ring ID.'),
}).describe('The KeySafe settings.')

export type KeysafeSettings = typeof KeysafeSettingsSchema.infer

export const EnterpriseConfigurationSecuritySchema = type({
  'is_managed_user_signup_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Determines if users are allowed to sign up on their own.'),
  ),
  'is_managed_user_signup_notification_enabled?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(type('unknown').describe('Determines if users must sign up with your corporate email.')),
  'is_managed_user_signup_corporate_email_enabled?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(type('unknown').describe('When enabled, admin are emailed when new users are added.')),
  'is_new_user_notification_daily_digest_enabled?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(
    type('unknown').describe(
      'Depends on `is_managed_user_signup_corporate_email_enabled`. A true value represents `In daily summary emails`. A false value represents `Immediately`.',
    ),
  ),
  'is_managed_user_email_change_disabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'When enabled, prevents users from changing their primary email address.',
    ),
  ),
  'is_multi_factor_auth_required?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Determines if multi-factor authentication is required for all managed users.',
    ),
  ),
  'is_weak_password_prevention_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'When enabled, prevents common words / email address to be used in a password.',
    ),
  ),
  'is_password_leak_detection_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables exposed password detection.'),
  ),
  'last_password_reset_at?': type(EnterpriseConfigurationItemSchema).and(
    type({
      'value?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When an enterprise password reset was last applied.'),
    }),
  ),
  'is_password_request_notification_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'When enabled, admins are notified when users request a forget password email.',
    ),
  ),
  'is_password_change_notification_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'When enabled, admins are notified when users change passwords in Settings.',
    ),
  ),
  'is_strong_password_for_ext_collab_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Requires strong passwords for External Collaborators.'),
  ),
  'is_managed_user_migration_disabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Disables users from being migrated in or out of the enterprise.'),
  ),
  'join_link?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_url` is not used.',
    ),
  ),
  'join_url?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_link` is not used.',
    ),
  ),
  'failed_login_attempts_to_trigger_admin_notification?': type(
    EnterpriseConfigurationItemIntegerSchema,
  ).and(
    type('unknown').describe(
      'Number of failed login attempts before the primary admin is notified.',
    ),
  ),
  'password_min_length?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('Minimum number of characters required for passwords.'),
  ),
  'password_min_uppercase_characters?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('Minimum number of upper case characters required in passwords.'),
  ),
  'password_min_numeric_characters?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('Minimum number of numbers required in passwords.'),
  ),
  'password_min_special_characters?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('Minimum number of symbols required in passwords.'),
  ),
  'password_reset_frequency?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'Determines if users must reset their passwords every specified time period.',
    ),
  ),
  'previous_password_reuse_limit?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('Number of previous passwords users are prevented from using.'),
  ),
  'session_duration?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'Value indicating time from the last activity a user can remain logged in without activity before being logged out.',
    ),
  ),
  'external_collab_multi_factor_auth_settings?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe('External Collaborators multi-factor authentication settings.'),
    ),
  ).and(
    type({
      'value?': type(
        type(ExternalCollabSecuritySettingsSchema).or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        ),
      ).and(type('unknown').describe('External collab security settings.')),
    }),
  ),
  'keysafe?': type(EnterpriseConfigurationItemSchema).and(
    type({
      'value?': type(
        type(KeysafeSettingsSchema).or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        ),
      ).and(type('unknown').describe('Keysafe settings.')),
    }),
  ),
  'is_custom_session_duration_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables custom session duration for select users.'),
  ),
  'custom_session_duration_value?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'Value indicating duration users from specified groups can remain logged in without activity before being logged out.',
    ),
  ),
  'custom_session_duration_groups?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe('Groups for custom session duration.'),
    ),
  ).and(type({ 'value?': type(CustomSessionDurationGroupItemSchema).array() })),
  'multi_factor_auth_type?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('Managed Users multi-factor authentication requirement method type.'),
  ),
  'enforced_mfa_frequency?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe(
        'Managed Users multi-factor authentication frequency. The default authentication frequency is set to 30 days, with authentication time calculated from the most recent successful MFA login.',
      ),
    ),
  ).and(
    type({
      'value?': type({
        'days?': type('number.integer | null').describe(
          'Number of days before the user is required to authenticate again.',
        ),
        'hours?': type('number.integer | null').describe(
          'Number of hours before the user is required to authenticate again.',
        ),
      }),
    }),
  ),
}).describe('The enterprise configuration for the security category.')

export type EnterpriseConfigurationSecurity = typeof EnterpriseConfigurationSecuritySchema.infer

export const UserOrGroupReferenceSchema = type({
  'type?': type("'user' | 'group'").describe('The type `user` or `group`.'),
  'id?': type('string').describe('The identifier of the user or group.'),
}).describe('A reference to a user or group.')

export type UserOrGroupReference = typeof UserOrGroupReferenceSchema.infer

export const EnterpriseFeatureSettingSchema = type({
  'id?': type('string | null').describe('The identifier of the enterprise feature setting.'),
  'feature?': type({
    'id?': type('string | null').describe('The identifier of the feature.'),
  }).describe('The feature.'),
  'state?': type('string | null').describe('The state of the feature.'),
  'can_configure?': type('boolean | null').describe('Whether the feature can be configured.'),
  'is_configured?': type('boolean | null').describe('Whether the feature is configured.'),
  'allowlist?': type(type(UserOrGroupReferenceSchema).array())
    .or('null')
    .describe('Enterprise feature setting is enabled for only this set of users and groups.'),
  'denylist?': type(type(UserOrGroupReferenceSchema).array())
    .or('null')
    .describe(
      'Enterprise feature setting is enabled for everyone except this set of users and groups.',
    ),
}).describe('An enterprise feature setting.')

export type EnterpriseFeatureSetting = typeof EnterpriseFeatureSettingSchema.infer

export const EnterpriseFeatureSettingsItemSchema = type(
  type(EnterpriseConfigurationItemSchema).and(
    type('unknown').describe('The enterprise feature settings.'),
  ),
)
  .and(type({ 'value?': EnterpriseFeatureSettingSchema }))
  .describe('An enterprise feature settings item.')

export type EnterpriseFeatureSettingsItem = typeof EnterpriseFeatureSettingsItemSchema.infer

export const SharedLinkPermissionsSchema = type({
  'shared_links_option?': type('string | null').describe(
    'The selected option for shared links permissions.',
  ),
  'default_shared_link_type?': type('string | null').describe('The default shared link type.'),
  'notes_shared_link_option?': type('string | null').describe(
    'The selected option for notes shared links permissions.',
  ),
  'default_notes_shared_link_type?': type('string | null').describe(
    'The default notes shared link type.',
  ),
}).describe('The shared link permissions for the enterprise.')

export type SharedLinkPermissions = typeof SharedLinkPermissionsSchema.infer

export const ListUserSchema = type({
  'id?': type('number.integer | null').describe('The ID of the user.'),
  'name?': type('string | null').describe('The name of the user.'),
  'email?': type('string | null').describe('The email of the user.'),
}).describe('A user in allowlist or denylist.')

export type ListUser = typeof ListUserSchema.infer

export const EnterpriseConfigurationContentAndSharingSchema = type({
  'enterprise_feature_settings?': type(EnterpriseFeatureSettingsItemSchema).array(),
  'sharing_item_type?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'The selected option for the type of items that sharing is enable for.',
    ),
  ),
  'shared_link_company_definition?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe(
      'The definition of the company for shared links (such as `enterprise_id`, `users_with_email_domain`).',
    ),
  ),
  'shared_link_access?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option for who has access to shared links.'),
  ),
  'shared_link_default_access?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option for the access level of shared links.'),
  ),
  'shared_link_default_permissions_selected?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe('The permissions selected for shared links for each type.'),
    ),
  ).and(type({ 'value?': SharedLinkPermissionsSchema })),
  'is_open_custom_urls_disabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Disables custom shared link URLs for public access.'),
  ),
  'is_custom_domain_hidden_in_shared_link?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Hides the custom domain in shared links.'),
  ),
  'collaboration_permissions?': type(EnterpriseConfigurationItemSchema).and(
    type({ 'value?': CollaborationPermissionsSchema }),
  ),
  'default_collaboration_role?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The current default collaboration role.'),
  ),
  'is_invite_privilege_restricted?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Restrict invites to only admin, folder owners, and co-owners.'),
  ),
  'collaboration_restrictions?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe('The collaboration restrictions for the enterprise.'),
    ),
  ).and(
    type({
      'value?': type(
        type('string').describe(
          'The collaboration restriction. Possible values: `internal`, `external`.',
        ),
      ).array(),
    }),
  ),
  'is_collaborator_invite_links_disabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Disables users to invite collaborators using invite links.'),
  ),
  'is_invite_group_collaborator_disabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Disables users to invite group collaborators.'),
  ),
  'is_ownership_transfer_restricted?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Prevents ownership transfer to external users.'),
  ),
  'external_collaboration_status?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe(
        'The external collaboration status.\nPossible values: `enable_external_collaboration`, `limit_collaboration_to_allowlisted_domains`, `limit_collaboration_to_users_within_enterprise`.',
      ),
    ),
  ).and(type({ 'value?': type('string | null').describe('The external collaboration status.') })),
  'external_collaboration_allowlist_users?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe('The external collaboration allowlist users.'),
    ),
  ).and(type({ 'value?': type(ListUserSchema).array() })),
  'is_watermarking_enterprise_feature_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables watermarking enterprise feature.'),
  ),
  'is_root_content_creation_restricted?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Only admins can create and delete first-level folders, files, and bookmarks.',
    ),
  ),
  'is_tag_creation_restricted?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Only selected users can create tags.'),
  ),
  'tag_creation_restriction?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option for tag creation restriction.'),
  ),
  'is_email_uploads_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables email uploads.'),
  ),
  'is_custom_settings_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables custom settings.'),
  ),
  'is_forms_login_required?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Require uploaders to log in with a Box account for Forms.'),
  ),
  'is_forms_branding_default_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Company brand color and logo defaults to Logo for use on Brand Color for Forms.',
    ),
  ),
  'is_cc_free_trial_active?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Indicates if the enterprise is on a free trial.'),
  ),
  'is_file_request_editors_allowed?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Indicates if editors are allowed for file requests feature.'),
  ),
  'is_file_request_branding_default_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Company brand color and logo defaults to Logo for use on Brand Color for File Requests.',
    ),
  ),
  'is_file_request_login_required?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Require uploaders to log in with a Box account for File Requests.'),
  ),
  'is_shared_links_expiration_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables shared links expiration.'),
  ),
  'shared_links_expiration_days?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('The expiration time for shared links.'),
  ),
  'is_public_shared_links_expiration_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables public shared links expiration.'),
  ),
  'public_shared_links_expiration_days?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('The expiration time for public shared links.'),
  ),
  'shared_expiration_target?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option of types for applying shared link expiration.'),
  ),
  'is_shared_links_expiration_notification_enabled?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(type('unknown').describe('Enables shared links expiration notification.')),
  'shared_links_expiration_notification_days?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('The number of days before expiration to notify users.'),
  ),
  'is_shared_links_expiration_notification_prevented?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(
    type('unknown').describe('Prevents users from disabling shared links expiration notification.'),
  ),
  'is_auto_delete_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables auto delete.'),
  ),
  'auto_delete_days?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('The number of days before auto delete.'),
  ),
  'is_auto_delete_expiration_modification_prevented?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(type('unknown').describe('Prevents users from modifying auto delete expiration.')),
  'auto_delete_target?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option of types for applying auto delete.'),
  ),
  'is_collaboration_expiration_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Enables collaboration expiration.'),
  ),
  'collaboration_expiration_days?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('The number of days before collaboration expiration.'),
  ),
  'is_collaboration_expiration_modification_prevented?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(type('unknown').describe('Prevents users from modifying collaboration expiration.')),
  'is_collaboration_expiration_notification_enabled?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(type('unknown').describe('Enables collaboration expiration notification.')),
  'collaboration_expiration_target?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option of types for applying collaboration expiration.'),
  ),
  'trash_auto_clear_time?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe(
      'The time before items are permanently deleted from the trash in seconds.',
    ),
  ),
  'permanent_deletion_access?': type(EnterpriseConfigurationItemStringSchema).and(
    type('unknown').describe('The selected option for who can delete items from the trash.'),
  ),
  'permanent_deletion_allowlist_users?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe(
        'The allowlist users for permanently deleting items from the trash.',
      ),
    ),
  ).and(type({ 'value?': type(ListUserSchema).array() })),
}).describe('The enterprise configuration for the content and sharing category.')

export type EnterpriseConfigurationContentAndSharing =
  typeof EnterpriseConfigurationContentAndSharingSchema.infer

export const UserTrackingCodeSchema = type({
  'id?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The ID of the user tracking code.'),
  'name?': type('string | null').describe('The name of the user tracking code.'),
}).describe('A user tracking code.')

export type UserTrackingCode = typeof UserTrackingCodeSchema.infer

export const EnterpriseConfigurationUserSettingsSchema = type({
  'enterprise_feature_settings?': type(EnterpriseFeatureSettingsItemSchema).array(),
  'user_invites_expiration_time_frame?': type(
    type(EnterpriseConfigurationItemStringSchema).and(
      type('unknown').describe(
        'Determines the time frame for any unaccepted invitation to your Box enterprise account to expire.',
      ),
    ),
  ).and('unknown'),
  'is_username_change_restricted?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Determines if users are restricted from changing their username in Account Settings.',
    ),
  ),
  'is_box_sync_restricted_for_new_users?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Determines if Box Sync is restricted for new users.'),
  ),
  'is_view_all_users_enabled_for_new_users?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Determines if new users can see all managed users in their contacts when inviting collaborators.',
    ),
  ),
  'is_device_limit_exemption_enabled_for_new_users?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(
    type('unknown').describe(
      'Determines if new users are exempt from the maximum number of devices specified in the Device Protection settings.',
    ),
  ),
  'is_external_collaboration_restricted_for_new_users?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(
    type('unknown').describe(
      'Determines if new users will not be allowed to create folders that can have external collaborators.',
    ),
  ),
  'is_unlimited_storage_enabled_for_new_users?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Determines if new users are given unlimited storage.'),
  ),
  'new_user_default_storage_limit?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe(
      'Determines the default storage limit for new users. Does not apply if `is_unlimited_storage_enabled_for_new_users` is true.',
    ),
  ),
  'new_user_default_timezone?': type(
    type(EnterpriseConfigurationItemStringSchema).and(
      type('unknown').describe('Determines the default timezone for new users.'),
    ),
  ).and('unknown'),
  'new_user_default_language?': type(
    type(EnterpriseConfigurationItemStringSchema).and(
      type('unknown').describe('Determines the default language for new users.'),
    ),
  ).and('unknown'),
  'is_enterprise_sso_required?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Value indicating if SSO is required for all users.'),
  ),
  'is_enterprise_sso_in_testing?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe('Value indicating if SSO is in testing mode for all users.'),
  ),
  'is_sso_auto_add_groups_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Determines if any new groups received for a user upon login through SSO but not present in the enterprise will be auto added to the enterprise.',
    ),
  ),
  'is_sso_auto_add_user_to_groups_enabled?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Determines if a user will be added to enterprise groups received upon user login through SSO.',
    ),
  ),
  'is_sso_auto_remove_user_from_groups_enabled?': type(
    EnterpriseConfigurationItemBooleanSchema,
  ).and(
    type('unknown').describe(
      'Determines if a user will be removed from enterprise groups upon user login through SSO.',
    ),
  ),
  'user_tracking_codes?': type(
    type(EnterpriseConfigurationItemSchema).and(
      type('unknown').describe(
        'Properties that are assigned as additional values to users, like employee ID or region.',
      ),
    ),
  ).and(type({ 'value?': type(UserTrackingCodeSchema).array() })),
  'number_of_user_tracking_codes_remaining?': type(EnterpriseConfigurationItemIntegerSchema).and(
    type('unknown').describe('The remaining number of `user_tracking_codes` that can be created.'),
  ),
  'is_instant_login_restricted?': type(EnterpriseConfigurationItemBooleanSchema).and(
    type('unknown').describe(
      'Determines if users are restricted from granting (limited) access for Box Support for troubleshooting.',
    ),
  ),
}).describe('The enterprise configuration for the user settings category.')

export type EnterpriseConfigurationUserSettings =
  typeof EnterpriseConfigurationUserSettingsSchema.infer

export const ShieldRuleItemSchema = type({
  'id?': type('string').describe('The identifier of the shield rule.'),
  'type?': type("'shield_rule'").describe('The value will always be `shield_rule`.'),
  'rule_category?': type('string').describe('The category of the shield rule.'),
  'name?': type('string').describe('The name of the shield rule.'),
  'description?': type('string').describe('The description of the shield rule.'),
  'priority?': type("'informational' | 'low' | 'medium' | 'high' | 'critical'").describe(
    'The priority level of the shield rule.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the shield rule was created.'),
  'modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the shield rule was last modified.'),
}).describe('A Shield rule item.')

export type ShieldRuleItem = typeof ShieldRuleItemSchema.infer

export const EnterpriseConfigurationShieldSchema = type({
  'shield_rules?': type(ShieldRuleItemSchema)
    .array()
    .describe('The shield rules configuration for the enterprise.'),
}).describe('The enterprise configuration for the shield category.')

export type EnterpriseConfigurationShield = typeof EnterpriseConfigurationShieldSchema.infer

export const EnterpriseConfigurationSchema = type({
  'id?': type('string').describe(
    'The identifier of the enterprise configuration which is the ID of the enterprise.',
  ),
  'type?': type("'enterprise_configuration'").describe(
    'The value will always be `enterprise_configuration`.',
  ),
  'security?': type(
    type(EnterpriseConfigurationSecuritySchema).or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    ),
  ).and(type('unknown').describe('The enterprise configurations for the security category.')),
  'content_and_sharing?': type(
    type(EnterpriseConfigurationContentAndSharingSchema).or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    ),
  ).and(
    type('unknown').describe('The enterprise configurations for the content and sharing category.'),
  ),
  'user_settings?': type(
    type(EnterpriseConfigurationUserSettingsSchema).or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    ),
  ).and(type('unknown').describe('The enterprise configurations for the user settings category.')),
  'shield?': type(
    type(EnterpriseConfigurationShieldSchema).or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    ),
  ).and(
    type('unknown').describe(
      'The enterprise configurations for the shield category. If shield is turned off for given enterprise, the response will be 404.',
    ),
  ),
}).describe('The enterprise configuration for a given enterprise.')

export type EnterpriseConfiguration = typeof EnterpriseConfigurationSchema.infer

export const ExternalUserDeletionResultSchema = type({
  user_id: type('string').describe('The ID of the external user.'),
  status: type('number.integer').describe(
    "HTTP status code for a specific user's deletion request.",
  ),
  'detail?': type('string').describe(
    'Deletion request status details. This property is only present when the deletion request is not successful.',
  ),
}).describe('Result of a single external user deletion request.')

export type ExternalUserDeletionResult = typeof ExternalUserDeletionResultSchema.infer

export const UserReferenceSchema = type({
  type: type("'user'").describe('The value is always `user`.'),
  id: type('string').describe('The unique identifier for the user.'),
}).describe('User reference.')

export type UserReference = typeof UserReferenceSchema.infer

export const ExternalUsersSubmitDeleteJobRequestSchema = type({
  external_users: type(UserReferenceSchema).array().describe('List of external users to delete.'),
}).describe('Request to submit a job to delete external users from the current enterprise.')

export type ExternalUsersSubmitDeleteJobRequest =
  typeof ExternalUsersSubmitDeleteJobRequestSchema.infer

export const ExternalUsersSubmitDeleteJobResponseSchema = type({
  entries: type(ExternalUserDeletionResultSchema)
    .array()
    .describe('Array of results of each external user deletion request.'),
}).describe('Multi-status response containing the result for each external user deletion request.')

export type ExternalUsersSubmitDeleteJobResponse =
  typeof ExternalUsersSubmitDeleteJobResponseSchema.infer

export const FolderReferenceSchema = type({
  type: type("'folder'").describe('The value will always be `folder`.'),
  id: type('string').describe('ID of the folder.'),
}).describe('Folder reference.')

export type FolderReference = typeof FolderReferenceSchema.infer

export const GroupBaseSchema = type({
  id: type('string').describe('The unique identifier for this object.'),
  type: type("'group'").describe('The value will always be `group`.'),
}).describe('A base representation of a group.')

export type GroupBase = typeof GroupBaseSchema.infer

export const GroupMiniSchema = type(GroupBaseSchema)
  .and(
    type({
      'name?': type('string').describe('The name of the group.'),
      'group_type?': type("'managed_group' | 'all_users_group'").describe('The type of the group.'),
    }),
  )
  .describe('Mini representation of a group, including id and name of\ngroup.')

export type GroupMini = typeof GroupMiniSchema.infer

export const HubBaseSchema = type({
  id: type('string').describe(
    'The unique identifier that represent a Box Hub.\n\nThe ID for any Box Hub can be determined\nby visiting a Box Hub in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/hubs/123`\nthe `hub_id` is `123`.',
  ),
  type: type("'hubs'").describe('The value will always be `hubs`.'),
}).describe('The bare basic representation of a Box Hub.')

export type HubBase = typeof HubBaseSchema.infer

export const UserMiniSchema = type(UserBaseSchema)
  .and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The display name of this user.'),
      'login?': type('string.email').describe('The primary email address of this user.'),
    }),
  )
  .describe(
    'A mini representation of a user, as can be returned when nested within other\nresources.',
  )

export type UserMini = typeof UserMiniSchema.infer

export const HubSchema = type(HubBaseSchema)
  .and(
    type({
      'title?': type('string').describe('The title given to the Box Hub.'),
      'description?': type('string').describe(
        'The description of the Box Hub. First 200 characters are returned.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the Box Hub was last updated.'),
      'created_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who created this Box Hub.'),
      ),
      'updated_by?': type(UserMiniSchema).and(
        type('unknown').describe('The user who last modified this Box Hub.'),
      ),
      'view_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The number of views for the Box Hub.',
      ),
      'is_ai_enabled?': type('boolean').describe(
        'Indicates if AI features are enabled for the Box Hub.',
      ),
      'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
        'Indicates if collaboration is restricted to the enterprise.',
      ),
      'can_non_owners_invite?': type('boolean').describe(
        'Indicates if non-owners can invite others to the Box Hub.',
      ),
      'can_shared_link_be_created?': type('boolean').describe(
        'Indicates if a shared link can be created for the Box Hub.',
      ),
      'can_public_shared_link_be_created?': type('boolean').describe(
        'Indicates if a public shared link can be created for the Box Hub.',
      ),
      'copy_hub_access?': type("'all' | 'company' | 'none'").describe(
        'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
      ),
    }),
  )
  .describe(
    'A standard representation of a Box Hub, as returned from any\nBox Hubs API endpoints by default.',
  )

export type Hub = typeof HubSchema.infer

export const HubCollaborationUserSchema = type(UserBaseSchema)
  .and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
        ),
      'login?': type('string.email').describe(
        'The primary email address of this user. If the collaboration status is `pending`, an empty string is returned.',
      ),
    }),
  )
  .describe('A mini representation of a user, can be returned only when\nthe status is `pending`.')

export type HubCollaborationUser = typeof HubCollaborationUserSchema.infer

export const HubAccessGranteeSchema = type(HubCollaborationUserSchema)
  .or(GroupMiniSchema)
  .describe('The user or group that is granted access.')

export type HubAccessGrantee = typeof HubAccessGranteeSchema.infer

export const HubDocumentBlockSchema = type({
  id: type('string').describe('The unique identifier for this block.'),
  'parent_id?': type('string | null').describe(
    'The unique identifier of the parent block. Null for direct children of the page.',
  ),
}).describe('Base block in the Box Hub Document.')

export type HubDocumentBlock = typeof HubDocumentBlockSchema.infer

export const HubCalloutBoxTextBlockSchema = type(HubDocumentBlockSchema)
  .and(
    type({
      'type?': type("'callout_box'").describe(
        'The type of this block. The value is always `callout_box`.',
      ),
      'fragment?': type('string').describe(
        'Text content of the block. Includes rich text formatting.',
      ),
    }),
  )
  .describe('A callout box block in the Box Hub Document.')

export type HubCalloutBoxTextBlock = typeof HubCalloutBoxTextBlockSchema.infer

export const TermsOfServiceBaseSchema = type({
  id: type('string').describe('The unique identifier for this terms of service.'),
  type: type("'terms_of_service'").describe('The value will always be `terms_of_service`.'),
}).describe('The root-level record that is supposed to represent a\nsingle Terms of Service.')

export type TermsOfServiceBase = typeof TermsOfServiceBaseSchema.infer

export const HubCollaborationSchema = type({
  id: type('string').describe('The unique identifier for this collaboration.'),
  type: type("'hub_collaboration'").describe('The value will always be `hub_collaboration`.'),
  'hub?': HubBaseSchema,
  'accessible_by?': HubAccessGranteeSchema,
  'role?': type('string').describe(
    'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
  ),
  'status?': type("'accepted' | 'pending' | 'rejected'").describe(
    'The status of the collaboration invitation. If the status\nis `pending`, `login` and `name` return an empty string.',
  ),
  'acceptance_requirements_status?': type({
    'terms_of_service_requirement?': type({
      'is_accepted?': type('boolean | null').describe(
        'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
      ),
      'terms_of_service?': type(TermsOfServiceBaseSchema).and(
        type('unknown').describe(
          'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
        ),
      ),
    }),
    'strong_password_requirement?': type({
      'enterprise_has_strong_password_required_for_external_users?': type('boolean').describe(
        'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
      ),
      'user_has_strong_password?': type('boolean | null').describe(
        'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
      ),
    }),
    'two_factor_authentication_requirement?': type({
      'enterprise_has_two_factor_auth_enabled?': type('boolean').describe(
        'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
      ),
      'user_has_two_factor_authentication_enabled?': type('boolean | null').describe(
        'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
      ),
    }),
  }),
}).describe(
  'A Box Hub collaboration object grants a user or group access \nto a Box Hub with permissions defined by a specific role.',
)

export type HubCollaboration = typeof HubCollaborationSchema.infer

export const HubCollaborationCreateRequestSchema = type({
  hub: type({
    type: type("'hubs'").describe('The value will always be `hubs`.'),
    id: type('string').describe('ID of the object.'),
  }).describe('Box Hubs reference.'),
  accessible_by: type({
    type: type('string').describe(
      'The type of collaborator to invite.\nPossible values are `user` or `group`.',
    ),
    'id?': type('string').describe(
      'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
    ),
    'login?': type('string').describe(
      'The email address of the user who gets access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
    ),
  }).describe('The user or group who gets access to the item.'),
  role: type('string').describe(
    'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
  ),
}).describe('Request body for creating a new Box Hub collaboration.')

export type HubCollaborationCreateRequest = typeof HubCollaborationCreateRequestSchema.infer

export const HubCollaborationsSchema = type(
  type({
    'entries?': type(HubCollaborationSchema).array().describe('A list of Box Hub collaborations.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of Box Hub collaborations.')

export type HubCollaborations = typeof HubCollaborationsSchema.infer

export const HubCollaborationUpdateRequestSchema = type({
  'role?': type('string').describe(
    'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
  ),
}).describe('Request body for updating an existing Box Hub collaboration.')

export type HubCollaborationUpdateRequest = typeof HubCollaborationUpdateRequestSchema.infer

export const HubCopyRequestSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Title of the Box Hub. It cannot be empty and should be less than 50 characters.'),
  'description?': type('string').describe('Description of the Box Hub.'),
  'include_items?': type('boolean').describe(
    'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
  ),
}).describe('Request schema for copying a Box Hub.')

export type HubCopyRequest = typeof HubCopyRequestSchema.infer

export const HubCreateRequestSchema = type({
  title: type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Title of the Box Hub. It cannot be empty and should be less than 50 characters.'),
  'description?': type('string').describe('Description of the Box Hub.'),
}).describe('Request schema for creating a new Box Hub.')

export type HubCreateRequest = typeof HubCreateRequestSchema.infer

export const HubDividerBlockSchema = type(HubDocumentBlockSchema)
  .and(
    type({
      'type?': type("'divider'").describe('The type of this block. The value is always `divider`.'),
    }),
  )
  .describe('A divider block in the Box Hub Document.')

export type HubDividerBlock = typeof HubDividerBlockSchema.infer

export const HubParagraphTextBlockSchema = type(HubDocumentBlockSchema)
  .and(
    type({
      'type?': type("'paragraph'").describe(
        'The type of this block. The value is always `paragraph`.',
      ),
      'fragment?': type('string').describe(
        'Text content of the block. Includes rich text formatting.',
      ),
    }),
  )
  .describe('A paragraph block in the Box Hub Document.')

export type HubParagraphTextBlock = typeof HubParagraphTextBlockSchema.infer

export const HubSectionTitleTextBlockSchema = type(HubDocumentBlockSchema)
  .and(
    type({
      'type?': type("'section_title'").describe(
        'The type of this block. The value is always `section_title`.',
      ),
      'fragment?': type('string').describe(
        'Text content of the block. Includes rich text formatting.',
      ),
    }),
  )
  .describe('A section title block in the Box Hub Document.')

export type HubSectionTitleTextBlock = typeof HubSectionTitleTextBlockSchema.infer

export const HubItemListBlockSchema = type(HubDocumentBlockSchema)
  .and(
    type({
      'type?': type("'item_list'").describe(
        'The type of this block. The value is always `item_list`.',
      ),
    }),
  )
  .describe('An item list block in the Box Hub Document.')

export type HubItemListBlock = typeof HubItemListBlockSchema.infer

export const HubDocumentBlockEntrySchema = type(
  type(
    type(type(HubParagraphTextBlockSchema).or(HubSectionTitleTextBlockSchema)).or(
      HubCalloutBoxTextBlockSchema,
    ),
  ).or(HubItemListBlockSchema),
)
  .or(HubDividerBlockSchema)
  .describe(
    'A single block in a Hub Document Blocks list.\nText-bearing block types (`paragraph`, `section_title`, `callout_box`)\ninclude a `fragment` property with rich text content.',
  )

export type HubDocumentBlockEntry = typeof HubDocumentBlockEntrySchema.infer

export const HubDocumentBlocksSchema = type(
  type({
    entries: type(HubDocumentBlockEntrySchema).array().describe('Ordered list of blocks.'),
    type: type("'document_blocks'").describe('The value will always be `document_blocks`.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of Hub Document blocks.')

export type HubDocumentBlocks = typeof HubDocumentBlocksSchema.infer

export const HubDocumentPageSchema = type({
  id: type('string').describe('The unique identifier for this page.'),
  type: type('string').describe('The type of this resource. The value is always `page`.'),
  'parent_id?': type('string | null').describe(
    'The unique identifier of the parent page. Null for root-level pages.',
  ),
  title_fragment: type('string').describe(
    'The title text of the page. Includes rich text formatting.',
  ),
}).describe('A Page in the Box Hub Document.')

export type HubDocumentPage = typeof HubDocumentPageSchema.infer

export const HubDocumentPagesSchema = type(
  type({
    entries: type(HubDocumentPageSchema).array().describe('Ordered list of pages.'),
    type: type("'document_pages'").describe('The value will always be `document_pages`.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of Hub Document Pages.')

export type HubDocumentPages = typeof HubDocumentPagesSchema.infer

export const HubItemSchema = type({
  id: type('string').describe('The unique identifier for this item.'),
  type: type("'file' | 'folder' | 'web_link'").describe('The type of the item.'),
  name: type('string').describe('The name of the item.'),
}).describe('A Box Hub Item is a Box Item that is referenced in a Box Hub.')

export type HubItem = typeof HubItemSchema.infer

export const WeblinkReferenceSchema = type({
  type: type("'web_link'").describe('The value will always be `web_link`.'),
  id: type('string').describe('ID of the web link.'),
}).describe('Web link reference.')

export type WeblinkReference = typeof WeblinkReferenceSchema.infer

export const HubItemReferenceSchema = type(type(FileReferenceSchema).or(FolderReferenceSchema))
  .or(WeblinkReferenceSchema)
  .describe('Reference to an item that can be added to a Box Hub.')

export type HubItemReference = typeof HubItemReferenceSchema.infer

export const HubItemOperationSchema = type({
  action: type("'add' | 'remove'").describe('The action to perform on a Box Hub item.'),
  item: HubItemReferenceSchema,
  'parent_id?': type('string').describe(
    "The ID of the parent block to add the item to. Must be an Item List block. If not provided, the item will be added to the first page's first Item List block.",
  ),
}).describe('An operation to perform on a Box Hub item.')

export type HubItemOperation = typeof HubItemOperationSchema.infer

export const HubItemOperationResultSchema = type({
  'action?': type('string').describe('The action performed on the item.'),
  'item?': HubItemReferenceSchema,
  'parent_id?': type('string').describe('The ID of the parent block the item was added to.'),
  'status?': type('number.integer').describe('The HTTP status code of the operation.'),
  'error?': type('string').describe('Error message if the operation failed.'),
}).describe('Result of a Box Hub item operation.')

export type HubItemOperationResult = typeof HubItemOperationResultSchema.infer

export const HubItemsSchema = type(
  type({ 'entries?': type(HubItemSchema).array().describe('A list of Box Hub items.') }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of Box Hub items.')

export type HubItems = typeof HubItemsSchema.infer

export const HubItemsManageRequestSchema = type({
  'operations?': type(HubItemOperationSchema)
    .array()
    .describe('List of operations to perform on Box Hub items.'),
}).describe('Request schema for managing Box Hub items.')

export type HubItemsManageRequest = typeof HubItemsManageRequestSchema.infer

export const HubItemsManageResponseSchema = type({
  operations: type(HubItemOperationResultSchema)
    .array()
    .describe('List of operations performed on Box Hub items.'),
}).describe('Response schema for the status of Box Hub items management operations.')

export type HubItemsManageResponse = typeof HubItemsManageResponseSchema.infer

export const HubsSchema = type(
  type({ 'entries?': type(HubSchema).array().describe('A list of hubs.') }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of hubs.')

export type Hubs = typeof HubsSchema.infer

export const HubUpdateRequestSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('Title of the Box Hub. It cannot be empty and should be less than 50 characters.'),
  'description?': type('string').describe('Description of the Box Hub.'),
  'is_ai_enabled?': type('boolean').describe(
    'Indicates if AI features are enabled for the Box Hub.',
  ),
  'is_collaboration_restricted_to_enterprise?': type('boolean').describe(
    'Indicates if collaboration is restricted to the enterprise.',
  ),
  'can_non_owners_invite?': type('boolean').describe(
    'Indicates if non-owners can invite others to the Box Hub.',
  ),
  'can_shared_link_be_created?': type('boolean').describe(
    'Indicates if a shared link can be created for the Box Hub.',
  ),
  'can_public_shared_link_be_created?': type('boolean').describe(
    'Indicates if a public shared link can be created for the Box Hub.',
  ),
  'copy_hub_access?': type("'all' | 'company' | 'none'").describe(
    'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
  ),
}).describe('Request schema for updating an existing Box Hub.')

export type HubUpdateRequest = typeof HubUpdateRequestSchema.infer

export const ShieldListContentCountrySchema = type({
  type: type("'country'").describe('The type of content in the shield list.'),
  country_codes: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of country codes values.'),
}).describe('Representation of content of a Shield List that contains countries data.')

export type ShieldListContentCountry = typeof ShieldListContentCountrySchema.infer

export const ShieldListContentDomainSchema = type({
  type: type("'domain'").describe('The type of content in the shield list.'),
  domains: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of domain.'),
}).describe('Representation of content of a Shield List that contains domains data.')

export type ShieldListContentDomain = typeof ShieldListContentDomainSchema.infer

export const ShieldListContentEmailSchema = type({
  type: type("'email'").describe('The type of content in the shield list.'),
  email_addresses: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of emails.'),
}).describe('Representation of content of a Shield List that contains email addresses data.')

export type ShieldListContentEmail = typeof ShieldListContentEmailSchema.infer

export const ShieldListContentIpSchema = type({
  type: type("'ip'").describe('The type of content in the shield list.'),
  ip_addresses: type('string[]')
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of ip addresses and CIDRs.'),
}).describe('Representation of content of a Shield List that contains ip addresses data.')

export type ShieldListContentIp = typeof ShieldListContentIpSchema.infer

export const ShieldListContentIntegrationSchema = type({
  type: type("'integration'").describe('The type of content in the shield list.'),
  integrations: type(type({ 'id?': type('string').describe('The ID of the integration.') }))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of integration.'),
}).describe('Representation of content of a Shield List that contains integrations data.')

export type ShieldListContentIntegration = typeof ShieldListContentIntegrationSchema.infer

export const ShieldListContentSchema = type(
  type(
    type(type(ShieldListContentCountrySchema).or(ShieldListContentDomainSchema)).or(
      ShieldListContentEmailSchema,
    ),
  ).or(ShieldListContentIpSchema),
)
  .or(ShieldListContentIntegrationSchema)
  .describe('Representation of content of a Shield List.')

export type ShieldListContent = typeof ShieldListContentSchema.infer

export const ShieldListSchema = type({
  id: type('string').describe('Unique identifier for the shield list.'),
  type: type('string').describe('Type of the object.'),
  name: type('string').describe('Name of the shield list.'),
  enterprise: type(EnterpriseReferenceSchema).and(
    type('unknown').describe('Enterprise for which this list belongs to.'),
  ),
  'description?': type('string').describe('Description of Shield List.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield list object was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO date time string when this shield list object was updated.'),
  content: type(ShieldListContentSchema).and(
    type('unknown').describe(
      'Specifies the type of elements in this Shield List and includes the elements themselves.',
    ),
  ),
}).describe('A standard representation of a Shield List.')

export type ShieldList = typeof ShieldListSchema.infer

export const ShieldListMiniSchema = type({
  id: type('string').describe('Unique global identifier for this list.'),
  type: type("'shield_list'").describe('The type of object.'),
  name: type('string').describe('Name of Shield List.'),
  content: type({ 'type?': type('string').describe('The type of content in the shield list.') }),
}).describe('A mini representation of a Shield List.')

export type ShieldListMini = typeof ShieldListMiniSchema.infer

export const ShieldListContentRequestSchema = type(
  type(type(ShieldListContentCountrySchema).or(ShieldListContentDomainSchema)).or(
    ShieldListContentEmailSchema,
  ),
)
  .or(ShieldListContentIpSchema)
  .describe('Representation of content of a Shield List.')

export type ShieldListContentRequest = typeof ShieldListContentRequestSchema.infer

export const ShieldListsSchema = type({
  'entries?': type(ShieldListMiniSchema).array().describe('A list of shield list objects.'),
}).describe('List of Shield List objects.')

export type ShieldLists = typeof ShieldListsSchema.infer

export const ShieldListsCreateSchema = type({
  name: type('string').describe('The name of the shield list.'),
  'description?': type('string').describe('Optional description of Shield List.'),
  content: type(ShieldListContentRequestSchema).and(
    type('unknown').describe(
      'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
    ),
  ),
}).describe('The schema for Shield List create request.')

export type ShieldListsCreate = typeof ShieldListsCreateSchema.infer

export const ShieldListsUpdateSchema = type({
  name: type('string').describe('The name of the shield list.'),
  'description?': type('string').describe('Optional description of Shield List.'),
  content: type(ShieldListContentRequestSchema).and(
    type('unknown').describe(
      'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
    ),
  ),
}).describe('The schema for Shield List update request.')

export type ShieldListsUpdate = typeof ShieldListsUpdateSchema.infer

export const BoxVersionHeaderParamsSchema = type("'2025.0'")

export const OAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'The access token received from the authorization server in the OAuth 2.0 flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      tokenUrl: 'https://api.box.com/oauth2/token',
      scopes: {
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
        manage_app_users: 'Provision and manage app users',
        manage_managed_users: 'Provision and manage managed users',
        manage_groups: "Manage an enterprise's groups",
        manage_webhook: 'Create webhooks programmatically through the API',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_data_retention: 'Manage data retention polices',
        manage_legal_hold: 'Manage Legal Holds',
      },
    },
  },
}

export const getDocgenTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': DocGenTemplatesSchema['~standard'] },
})

export const postDocgenTemplatesHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': DocGenTemplateCreateRequestSchema['~standard'] },
  response: { '~standard': DocGenTemplateBaseSchema['~standard'] },
})

export const getDocgenTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': DocGenTemplateSchema['~standard'] },
})

export const deleteDocgenTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
})

export const getDocgenTemplatesTemplateIdTagsHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'template_version_id?': 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: {
    '~standard': type(DocGenTagsSchema).or(DocGenTagsProcessingMessageSchema)['~standard'],
  },
})

export const getDocgenJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': DocGenJobSchema['~standard'] },
})

export const getDocgenJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': DocGenJobsFullSchema['~standard'] },
})

export const getDocgenTemplateJobsTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': DocGenJobsSchema['~standard'] },
})

export const getDocgenBatchJobsBatchIdHandler = defineHandler({
  param: { '~standard': type({ batch_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': DocGenJobsSchema['~standard'] },
})

export const postDocgenBatchesHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': DocGenBatchCreateRequestSchema['~standard'] },
  response: { '~standard': DocGenBatchBaseSchema['~standard'] },
})

export const getEnterpriseConfigurationsEnterpriseIdHandler = defineHandler({
  param: { '~standard': type({ enterprise_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      categories: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': EnterpriseConfigurationSchema['~standard'] },
})

export const getHubsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'scope?': 'string',
      'sort?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubsSchema['~standard'] },
})

export const postHubsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': HubCreateRequestSchema['~standard'] },
  response: { '~standard': HubSchema['~standard'] },
})

export const getHubsHubIdHandler = defineHandler({
  param: { '~standard': type({ hub_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubSchema['~standard'] },
})

export const putHubsHubIdHandler = defineHandler({
  param: { '~standard': type({ hub_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': HubUpdateRequestSchema['~standard'] },
  response: { '~standard': HubSchema['~standard'] },
})

export const deleteHubsHubIdHandler = defineHandler({
  param: { '~standard': type({ hub_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
})

export const postHubsHubIdCopyHandler = defineHandler({
  param: { '~standard': type({ hub_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': HubCopyRequestSchema['~standard'] },
  response: { '~standard': HubSchema['~standard'] },
})

export const postHubsHubIdManageItemsHandler = defineHandler({
  param: { '~standard': type({ hub_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': HubItemsManageRequestSchema['~standard'] },
  response: { '~standard': HubItemsManageResponseSchema['~standard'] },
})

export const getEnterpriseHubsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubsSchema['~standard'] },
})

export const getHubCollaborationsHandler = defineHandler({
  query: {
    '~standard': type({
      hub_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubCollaborationsSchema['~standard'] },
})

export const postHubCollaborationsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': HubCollaborationCreateRequestSchema['~standard'] },
  response: { '~standard': HubCollaborationSchema['~standard'] },
})

export const getHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ hub_collaboration_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubCollaborationSchema['~standard'] },
})

export const putHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ hub_collaboration_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': HubCollaborationUpdateRequestSchema['~standard'] },
  response: { '~standard': HubCollaborationSchema['~standard'] },
})

export const deleteHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: { '~standard': type({ hub_collaboration_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
})

export const getHubItemsHandler = defineHandler({
  query: {
    '~standard': type({
      hub_id: 'string',
      'parent_id?': 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubItemsSchema['~standard'] },
})

export const getHubDocumentPagesHandler = defineHandler({
  query: {
    '~standard': type({
      hub_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubDocumentPagesSchema['~standard'] },
})

export const getHubDocumentBlocksHandler = defineHandler({
  query: {
    '~standard': type({
      hub_id: 'string',
      page_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': HubDocumentBlocksSchema['~standard'] },
})

export const getShieldListsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': ShieldListsSchema['~standard'] },
})

export const postShieldListsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': ShieldListsCreateSchema['~standard'] },
  response: { '~standard': ShieldListSchema['~standard'] },
})

export const getShieldListsShieldListIdHandler = defineHandler({
  param: { '~standard': type({ shield_list_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': ShieldListSchema['~standard'] },
})

export const putShieldListsShieldListIdHandler = defineHandler({
  param: { '~standard': type({ shield_list_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': ShieldListsUpdateSchema['~standard'] },
  response: { '~standard': ShieldListSchema['~standard'] },
})

export const deleteShieldListsShieldListIdHandler = defineHandler({
  param: { '~standard': type({ shield_list_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
})

export const getArchivesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  response: { '~standard': ArchivesSchema['~standard'] },
})

export const postArchivesHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the archive.'),
      'description?': type('string').describe('The description of the archive.'),
      'storage_policy_id?': type('string').describe(
        'The ID of the storage policy that the archive is assigned to.',
      ),
    })['~standard'],
  },
  response: { '~standard': ArchiveSchema['~standard'] },
})

export const putArchivesArchiveIdHandler = defineHandler({
  param: { '~standard': type({ archive_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of the archive.'),
      'description?': type('string').describe('The description of the archive.'),
    })['~standard'],
  },
  response: { '~standard': ArchiveSchema['~standard'] },
})

export const deleteArchivesArchiveIdHandler = defineHandler({
  param: { '~standard': type({ archive_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
})

export const postExternalUsersSubmitDeleteJobHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2025.0'" })['~standard'] },
  json: { '~standard': ExternalUsersSubmitDeleteJobRequestSchema['~standard'] },
  response: { '~standard': ExternalUsersSubmitDeleteJobResponseSchema['~standard'] },
})
