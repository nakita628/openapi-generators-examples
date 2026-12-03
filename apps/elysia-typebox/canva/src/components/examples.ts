export const UserPaymentRequiredErrorExample = {
  summary: 'User has reached their credit quota limit',
  value: { code: 'credit_quota_exceeded', message: 'User has exceeded their credit quota' },
} as const

export const AppPaymentRequiredErrorExample = {
  summary: 'App has reached its credit quota limit',
  value: { code: 'app_credit_quota_exceeded', message: 'App has exceeded its credit quota' },
} as const

export const CreditQuotaExceededErrorExample = {
  summary: 'User has reached their credit quota limit',
  value: {
    code: 'credit_quota_exceeded',
    message: 'User has exceeded their credit quota',
    quota_usage: {
      used_percentage: 100,
      resets_at: 1735689600,
      using_bonus_credits: false,
      upgrade_url: 'https://www.canva.com/upgrade',
      is_admin: false,
      generation_pending: false,
    },
  },
} as const

export const CreditQuotaCooldownErrorExample = {
  summary: 'User is in a cooldown period after heavy credit usage',
  value: {
    code: 'credit_quota_cooldown',
    message: 'Credit quota cooldown is active',
    quota_usage: {
      used_percentage: 100,
      resets_at: 1735689600,
      using_bonus_credits: false,
      upgrade_url: 'https://www.canva.com/upgrade',
      cooldown_ends_at: 1767182400,
      is_admin: false,
      generation_pending: true,
    },
  },
} as const

export const AnalyticsInvalidDesignIdErrorExample = {
  summary: 'The design ID does not match the expected format.',
  value: { code: 'invalid_field', message: 'designId does not match expected format' },
} as const

export const AnalyticsPermissionDeniedErrorExample = {
  summary: 'The caller is not allowed to access design analytics.',
  value: { code: 'permission_denied', message: 'Not allowed to access analytics for this design' },
} as const

export const AnalyticsDesignNotFoundErrorExample = {
  summary: 'The design was not found, or analytics are unavailable.',
  value: {
    code: 'design_not_found',
    message: 'Design not found or analytics are not available for this design',
  },
} as const

export const AnalyticsInvalidContinuationErrorExample = {
  summary: 'The continuation token is invalid or expired.',
  value: { code: 'invalid_field', message: 'Invalid continuation token' },
} as const

export const AnalyticsInvalidTimeRangeErrorExample = {
  summary: 'The requested time range is invalid.',
  value: { code: 'invalid_field', message: 'start_time must be before end_time' },
} as const

export const AnalyticsInvalidTimezoneErrorExample = {
  summary: 'The timezone value is invalid.',
  value: { code: 'invalid_field', message: 'timezone is not a valid UTC offset' },
} as const

export const AnalyticsInvalidPageViewsFilterErrorExample = {
  summary: 'The page views filter is invalid.',
  value: {
    code: 'bad_request_body',
    message: 'filter must include a valid type discriminator and required fields',
  },
} as const

export const AuthKeysNotFoundErrorExample = {
  summary: 'No auth keys exist for the specified app.',
  value: { code: 'app_not_found', message: 'Auth keys not found for app {appId}' },
} as const

export const InProgressAssetUploadJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8', status: 'in_progress' } },
} as const

export const SuccessAssetUploadJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      asset: {
        id: 'Msd59349ff',
        type: 'image',
        name: 'My Awesome Upload',
        tags: ['image', 'holiday', 'best day ever'],
        owner: { user_id: 'oU123456AbCdE', team_id: 'oB123456AbCdE' },
        created_at: 1377396000,
        updated_at: 1692928800,
        thumbnail: {
          width: 595,
          height: 335,
          url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
        },
      },
    },
  },
} as const

export const FailedAssetUploadJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'failed',
      error: { code: 'file_too_big', message: 'Failed to import because the file is too big' },
    },
  },
} as const

export const AssetNotFoundErrorExample = {
  summary: 'The asset was not found',
  value: { code: 'asset_not_found', message: 'Asset not found' },
} as const

export const AssetAccessNotAllowedErrorExample = {
  summary: 'Not allowed to access the asset',
  value: { code: 'permission_denied', message: 'Not allowed to access this asset' },
} as const

export const AssetUpdateNotAllowedErrorExample = {
  summary: 'Not allowed to update the asset',
  value: { code: 'permission_denied', message: 'Not allowed to update this asset' },
} as const

export const AssetDeleteNotAllowedErrorExample = {
  summary: 'Not allowed to delete the asset',
  value: { code: 'permission_denied', message: 'Not allowed to delete this asset' },
} as const

export const AssetUploadJobNotFoundErrorExample = {
  summary: 'Asset upload job not found',
  value: { code: 'not_found', message: 'Asset upload job with ID {jobId} not found' },
} as const

export const AssetUploadJobNotCreatorErrorExample = {
  summary: 'Calling user was not the creator of the asset upload job',
  value: {
    code: 'permission_denied',
    message: 'Calling user was not the creator of the asset upload job',
  },
} as const

export const AssetJobIdNotFoundErrorExample = {
  summary: 'Job ID not found',
  value: { code: 'not_found', message: 'Job ID {jobId} not found' },
} as const

export const AssetJobNotFoundErrorExample = {
  summary: 'Job not found',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
} as const

export const AssetJobWithIdNotFoundErrorExample = {
  summary: 'Job with ID not found',
  value: { code: 'not_found', message: 'Job with Id {jobId} not found' },
} as const

export const AssetUrlInvalidErrorExample = {
  summary: 'The provided URL is invalid',
  value: { code: 'invalid_field', message: "'url' provided is invalid." },
} as const

export const AssetUploadAlreadyExistsErrorExample = {
  summary: 'An asset upload for the URL already exists',
  value: { code: 'invalid_request', message: 'Asset Upload for url {url} already exists' },
} as const

export const GetThisJobStatusNotAllowedErrorExample = {
  summary: 'Not allowed to get this job status',
  value: { code: 'permission_denied', message: 'Not allowed to get this job status' },
} as const

export const InProgressAutofillJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72', status: 'in_progress' } },
} as const

export const SuccessAutofillJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'success',
      result: {
        type: 'create_design',
        design: {
          id: 'DAFVztcvd9z',
          title: 'My summer holiday',
          url: 'https://www.canva.com/design/DAFVztcvd9z/edit',
          urls: {
            edit_url: 'https://www.canva.com/api/ekimus8HTvsdf&/edit',
            view_url: 'https://www.canva.com/api/eylPinTv358hYb8n1U4/view',
          },
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
          created_at: 1586734043,
          updated_at: 1586734043,
        },
        trial_information: { uses_remaining: 2, upgrade_url: 'https://www.canva.com/pro/' },
      },
    },
  },
} as const

export const FailedAutofillJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'failed',
      error: { code: 'autofill_error', message: 'Error autofilling design from brand template' },
    },
  },
} as const

export const BrandTemplateNotFoundErrorExample = {
  summary: 'A brand template with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
} as const

export const BrandTemplateForbiddenErrorExample = {
  summary:
    'The user does not have permission to access the brand template with the ID\nspecified in the request.',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access brand template with id '{brandTemplateId}'",
  },
} as const

export const AutofillDesignNotFoundErrorExample = {
  summary: 'A design with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Design with id '{designId}' not found" },
} as const

export const AutofillDesignForbiddenErrorExample = {
  summary:
    'The user does not have permission to access the design with the ID\nspecified in the request.',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access design with id '{designId}'",
  },
} as const

export const AutofillFeatureForbiddenErrorExample = {
  summary: "The user's plan does not include access to the autofill feature.",
  value: {
    code: 'permission_denied',
    message:
      'Access the autofill feature and other powerful design tools by upgrading your Canva plan here: {upgradeUrl}',
  },
} as const

export const DesignTitleInvalidErrorExample = {
  summary: 'The design title specified in the request is not valid.',
  value: { code: 'bad_request_params', message: 'Design title invalid' },
} as const

export const DesignAutofillJobNotFoundErrorExample = {
  summary: 'A design autofill job with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
} as const

export const DesignAutofillJobForbiddenErrorExample = {
  summary:
    'The user does not have permission to access the design autofill job with the ID\nspecified in the request.',
  value: {
    code: 'permission_denied',
    message: 'Calling user was not the creator of the autofill job',
  },
} as const

export const ChartDataProcessingUnsupportedErrorExample = {
  summary: 'The chart_data_processing field value is not yet supported.',
  value: {
    code: 'bad_request_params',
    message: 'The chart_data_processing field is not yet supported',
  },
} as const

export const InvalidBrandTemplateIdErrorExample = {
  summary: 'The brand template ID specified in the request is not a valid ID format.',
  value: { code: 'bad_request_params', message: 'Invalid brand template ID {brandTemplateId}' },
} as const

export const DesignNotFillableErrorExample = {
  summary: 'The specified brand template does not contain any autofill capable elements.',
  value: {
    code: 'design_not_fillable',
    message: 'Design does not have any autofill capable elements',
  },
} as const

export const AutofillDataInvalidErrorExample = {
  summary: 'The provided autofill data is not valid for the specified brand template.',
  value: { code: 'autofill_data_invalid', message: '{message}' },
} as const

export const AutofillFeatureQuotaExceededErrorExample = {
  summary: 'Feature quota exceeded',
  value: {
    code: 'quota_exceeded',
    message:
      'Free autofill quota has been exceeded. Present the `upsell_url` to the user and prompt them to upgrade their Canva account to continue using the autofill feature.',
    upsell_url: '{upsellUrl}',
  },
} as const

export const PublishBrandTemplateSuccessExampleExample = {
  description:
    'Response from successfully publishing a brand template. Note that the thumbnail might be null initially and will be available after async processing completes.',
  summary: 'Successful brand template publishing',
  value: {
    brand_template: {
      id: 'EABCtemplate789',
      title: 'My Brand Template',
      view_url: 'https://www.canva.com/design/EABCtemplate789/view',
      create_url: 'https://www.canva.com/design/EABCtemplate789/remix',
      created_at: 1704110400,
      updated_at: 1704110400,
    },
  },
} as const

export const ResourceLimitExceededErrorExample = {
  summary: 'Validation error - resource limit exceeded',
  value: {
    code: 'bad_request_params',
    message:
      'Design contains {count} {resource_name}, but brand templates can only contain up to {max}. Reduce the number and try again.',
  },
} as const

export const InvalidDesignIdErrorExample = {
  summary: 'The design ID format is invalid',
  value: { code: 'bad_request_params', message: "Design ID '{designId}' is not valid" },
} as const

export const PublishBrandTemplateDesignNotFoundErrorExample = {
  summary: 'The design was not found',
  value: { code: 'not_found', message: 'Design with id {designId} not found' },
} as const

export const PublishPermissionDeniedErrorExample = {
  summary: 'User does not have permission to publish the design as a brand template',
  value: {
    code: 'permission_denied',
    message: 'User does not have permission to publish design {designId} as a brand template',
  },
} as const

export const FindBrandTemplatesForbiddenErrorExample = {
  summary: 'Not allowed to find metadata for brand templates',
  value: { code: 'permission_denied', message: 'Not allowed to find metadata for brand templates' },
} as const

export const GetBrandTemplateNotFoundErrorExample = {
  summary: 'Brand template not found',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
} as const

export const GetBrandTemplatePermissionDeniedErrorExample = {
  summary: 'Not allowed to access the brand template',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access brand template with id '{brandTemplateId}'",
  },
} as const

export const GetBrandTemplateDatasetNotFoundErrorExample = {
  summary: 'Brand template not found',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
} as const

export const GetBrandTemplateDatasetPermissionDeniedErrorExample = {
  summary: 'Not allowed to access the brand template',
  value: {
    code: 'permission_denied',
    message: "User does not have permission to access brand template with id '{brandTemplateId}'",
  },
} as const

export const InvalidMentionIdsErrorExample = {
  summary: 'Mentions with non-obfuscated IDs are not allowed for this client',
  value: { code: 'invalid_field', message: 'Invalid IDs' },
} as const

export const MentionedUserNotFoundErrorExample = {
  summary: 'A mentioned user could not be found',
  value: { code: 'user_not_found', message: 'Invalid user ID' },
} as const

export const MentionedTeamNotFoundErrorExample = {
  summary: "A mentioned user's team could not be found",
  value: { code: 'team_not_found', message: 'Invalid brand ID' },
} as const

export const AssigneeNotMentionedErrorExample = {
  summary: 'Assignee must be mentioned in comment content',
  value: { code: 'bad_request_body', message: 'Assignee must be mentioned in comment content' },
} as const

export const MessageTooLongErrorExample = {
  summary: 'Message is too long',
  value: { code: 'message_too_long', message: 'Message is too long' },
} as const

export const TooManyCommentsErrorExample = {
  summary: 'Design already has the maximum number of allowed comments',
  value: {
    code: 'too_many_comments',
    message: 'Design already has the maximum number of allowed comments',
  },
} as const

export const NotAllowedToCommentErrorExample = {
  summary: 'Not allowed to comment on this design',
  value: { code: 'permission_denied', message: 'Not allowed to comment on this design' },
} as const

export const DesignNotFoundErrorExample = {
  summary: 'Design not found',
  value: { code: 'design_not_found', message: 'Design not found' },
} as const

export const TooManyRepliesErrorExample = {
  summary: 'This comment thread already has the maximum number of allowed replies',
  value: {
    code: 'too_many_replies',
    message: 'This comment thread already has the maximum number of allowed replies',
  },
} as const

export const NotAllowedToReplyErrorExample = {
  summary: 'Not allowed to reply on this design',
  value: { code: 'permission_denied', message: 'Not allowed to reply on this design' },
} as const

export const DesignOrCommentNotFoundForReplyErrorExample = {
  summary: 'Design or comment not found',
  value: { code: 'design_not_found', message: 'Design or comment not found' },
} as const

export const NotAllowedToFetchRepliesErrorExample = {
  summary: 'Not allowed to fetch replies',
  value: { code: 'permission_denied', message: 'Not allowed to fetch replies' },
} as const

export const DesignOrThreadNotFoundErrorExample = {
  summary: 'Design or comment not found',
  value: { code: 'design_or_thread_not_found', message: 'Design or comment not found' },
} as const

export const NotAllowedToFetchCommentErrorExample = {
  summary: 'Not allowed to fetch this comment',
  value: { code: 'permission_denied', message: 'Not allowed to fetch this comment' },
} as const

export const NotAllowedToFetchSuggestionErrorExample = {
  summary: 'Not allowed to fetch this suggestion',
  value: { code: 'permission_denied', message: 'Not allowed to fetch this suggestion' },
} as const

export const ThreadNotFoundErrorExample = {
  summary: 'No thread with ID found',
  value: { code: 'thread_not_found', message: 'No thread with ID {threadId} found' },
} as const

export const ThreadNotAttachedToDesignErrorExample = {
  summary: 'Thread not attached to design',
  value: {
    code: 'thread_not_found',
    message: 'Thread with ID {threadId} is not attached to design {designId}, or design not found',
  },
} as const

export const SuggestionNotFoundErrorExample = {
  summary: 'No suggestion thread with ID found',
  value: { code: 'thread_not_found', message: 'Suggestion with ID {threadId} not found' },
} as const

export const NotAllowedToFetchReplyErrorExample = {
  summary: 'Not allowed to fetch this reply',
  value: { code: 'permission_denied', message: 'Not allowed to fetch this reply' },
} as const

export const ReplyNotFoundErrorExample = {
  summary: 'Reply not found',
  value: { code: 'reply_not_found', message: 'Reply with ID {replyId} not found' },
} as const

export const SuggestionReplyNotFoundErrorExample = {
  summary: 'Suggestion reply not found',
  value: { code: 'reply_not_found', message: 'Suggestion reply with ID {replyId} not found' },
} as const

export const ProductSizeNotFoundErrorExample = {
  summary: 'Product size not found',
  value: { code: 'not_found', message: 'Product size not found for product {productId}' },
} as const

export const CreatePrintPartnerDesignForbiddenErrorExample = {
  summary: 'Client does not have permission to create a Print Partner design',
  value: {
    code: 'permission_denied',
    message: 'Client does not have permission to create a Print Partner design',
  },
} as const

export const GetPrintPartnerDesignForbiddenErrorExample = {
  summary: 'Client does not have permission to get a Print Partner design',
  value: {
    code: 'permission_denied',
    message: 'Client does not have permission to get a Print Partner design',
  },
} as const

export const CreateDesignNotFoundErrorExample = {
  summary: 'A design with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Design with id '{designId}' not found" },
} as const

export const CreateBrandTemplateNotFoundErrorExample = {
  summary: 'A brand template with the ID specified in the request could not be found.',
  value: { code: 'not_found', message: "Brand template with id '{brandTemplateId}' not found" },
} as const

export const GetDesignDatasetDesignNotFoundErrorExample = {
  summary: 'Design not found',
  value: { code: 'not_found', message: "Design with id '{designId}' not found" },
} as const

export const GetDesignDatasetPermissionDeniedErrorExample = {
  summary: 'Not allowed to access the design',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access design with id '{designId}'",
  },
} as const

export const DesignIdNotFoundErrorExample = {
  summary: 'The design was not found',
  value: { code: 'design_not_found', message: "Design with id '{designId}' not found" },
} as const

export const DesignAccessDeniedErrorExample = {
  summary: 'Not allowed to access the design',
  value: { code: 'permission_denied', message: 'Not allowed to access design with id {designId}' },
} as const

export const MissingDesignTypeOrAssetIdErrorExample = {
  summary: 'Neither design_type nor asset_id was provided',
  value: { code: 'invalid_field', message: "One of 'design_type' or 'asset_id' must be defined." },
} as const

export const BlankDesignIdErrorExample = {
  summary: 'The design_id must not be blank',
  value: { code: 'bad_request_body', message: 'design_id must not be blank' },
} as const

export const BlankBrandTemplateIdErrorExample = {
  summary: 'The brand_template_id must not be blank',
  value: { code: 'bad_request_body', message: 'brand_template_id must not be blank' },
} as const

export const CreateDesignBrandTemplateAccessDeniedErrorExample = {
  summary: 'Not allowed to access the brand template',
  value: {
    code: 'permission_denied',
    message: "Not allowed to access brand template with id '{brandTemplateId}'",
  },
} as const

export const AssetIdNotImageErrorExample = {
  summary: 'The asset_id does not belong to an image asset',
  value: { code: 'bad_request_params', message: '`asset_id` must belong to an image asset' },
} as const

export const InvalidDesignDimensionsErrorExample = {
  summary: 'The specified dimensions for the design are invalid',
  value: { code: 'invalid_field', message: 'The specified dimensions for the design are invalid.' },
} as const

export const RefDesignTypeNotFoundErrorExample = {
  summary: 'The design type was not found',
  value: { code: 'design_type_not_found', message: "Design type '{refDesignTypeId}' not found." },
} as const

export const CreateDesignThrottledErrorExample = {
  summary: 'Design creation throttling threshold reached',
  value: {
    code: 'too_many_requests',
    message: 'You have reached the design creation throttling threshold.',
  },
} as const

export const DesignHasNoPagesErrorExample = {
  summary: "Canva docs don't have pages",
  value: {
    code: 'page_not_found',
    message: "Design {designId} has no pages because it's a Canva doc.",
  },
} as const

export const DesignPagesOffsetTooLargeErrorExample = {
  summary: 'The offset is outside the range of pages in the design',
  value: {
    code: 'offset_too_large',
    message: 'Offset {offset} is outside range of [1, {pageCount}]',
  },
} as const

export const InvalidOwnershipErrorExample = {
  summary: 'The ownership value is invalid',
  value: { code: 'invalid_field', message: 'Invalid ownership' },
} as const

export const InvalidSortByErrorExample = {
  summary: 'The sort_by value is invalid',
  value: { code: 'invalid_field', message: 'Invalid sort by value: {sortBy}' },
} as const

export const InvalidContinuationErrorExample = {
  summary: 'The continuation token is invalid',
  value: { code: 'bad_query_params', message: 'Invalid continuation: {continuation}' },
} as const

export const DesignTypeNotAvailableErrorExample = {
  summary: 'The design_types filter contains an unavailable design type',
  value: {
    code: 'invalid_field',
    message: "'design_types' contains a design type that isn't available: {designType}.",
  },
} as const

export const ListDesignsForbiddenErrorExample = {
  summary: 'Not allowed to access the design list',
  value: { code: 'permission_denied', message: 'Not allowed to access design list' },
} as const

export const UnableToFetchDesignsErrorExample = {
  summary: 'Unable to fetch designs',
  value: { code: 'bad_query_params', message: 'Unable to fetch designs' },
} as const

export const FindDocumentsForbiddenErrorExample = {
  summary: 'Not allowed to find documents',
  value: { code: 'permission_denied', message: 'Not allowed to find documents' },
} as const

export const DesignAccessForbiddenErrorExample = {
  summary: 'Not allowed to access the design',
  value: { code: 'permission_denied', message: 'Not allowed to access design' },
} as const

export const InProgressDesignGenerationJobExampleV2Example = {
  summary: 'In-progress design generation job',
  value: { job: { id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17', status: 'in_progress' } },
} as const

export const SuccessDesignGenerationJobExampleV2Example = {
  summary: 'Successfully completed design generation job',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'success',
      result: {
        design: {
          id: 'DAFVztcvd9z',
          title: 'SolarNow Seed Pitch',
          urls: {
            edit_url: 'https://www.canva.com/api/design/example/edit',
            view_url: 'https://www.canva.com/api/design/example/view',
          },
          thumbnail: {
            width: 800,
            height: 450,
            url: 'https://document-export.canva.com/example/thumbnail/0001.png?signature=example',
          },
          created_at: 1788768000,
          updated_at: 1788768000,
          page_count: 3,
        },
      },
    },
  },
} as const

export const ContentNotAllowedDesignGenerationJobExampleV2Example = {
  summary: 'Design generation rejected by content-safety checks',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'failed',
      error: {
        code: 'content_not_allowed',
        message:
          "The design couldn't be generated because the request didn't meet Canva's content guidelines.",
      },
    },
  },
} as const

export const FailedDesignGenerationJobExampleV2Example = {
  summary: 'Design generation failed',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'failed',
      error: {
        code: 'generation_failed',
        message: "The design couldn't be generated. Please try again.",
      },
    },
  },
} as const

export const InvalidDesignGenerationRequestErrorV2Example = {
  summary: 'The request contains an invalid field',
  value: {
    code: 'invalid_field',
    message: 'The presentation outline can only be used with the presentation design type.',
  },
} as const

export const InvalidDesignGenerationInputErrorV2Example = {
  summary: 'An attachment is invalid or unsupported',
  value: {
    code: 'invalid_field',
    message: 'The specified attachment must identify a supported image or brand template.',
  },
} as const

export const TooManyDesignGenerationInputsErrorV2Example = {
  summary: 'Too many generation inputs',
  value: {
    code: 'invalid_field',
    message: 'At most 20 inputs are allowed across images and brand_templates combined.',
  },
} as const

export const UnsupportedDesignGenerationTypeErrorV2Example = {
  summary: "The design type isn't supported for generation",
  value: {
    code: 'invalid_field',
    message: 'Design generation supports doc, presentation, and whiteboard presets.',
  },
} as const

export const DesignGenerationNotAvailableErrorV2Example = {
  summary: "Design generation isn't available to the user",
  value: { code: 'permission_denied', message: "Design generation isn't available for this user." },
} as const

export const DesignGenerationInputForbiddenErrorV2Example = {
  summary: "The user can't access an attachment",
  value: {
    code: 'permission_denied',
    message: "The user doesn't have access to the specified attachment.",
  },
} as const

export const DesignGenerationInputNotFoundErrorV2Example = {
  summary: "An attachment wasn't found",
  value: { code: 'not_found', message: "The specified attachment wasn't found." },
} as const

export const InvalidDesignGenerationJobIdErrorV2Example = {
  summary: 'The job ID is invalid',
  value: { code: 'invalid_field', message: 'The design generation job ID is invalid.' },
} as const

export const DesignGenerationJobForbiddenErrorV2Example = {
  summary: "The caller didn't create this job",
  value: {
    code: 'permission_denied',
    message: "The user doesn't have access to this design generation job.",
  },
} as const

export const DesignGenerationJobNotFoundErrorV2Example = {
  summary: "The job wasn't found",
  value: { code: 'not_found', message: "The design generation job wasn't found." },
} as const

export const AcceptedDesignGenerationJobExampleV2Example = {
  summary: 'Accepted job',
  value: { job: { id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17', status: 'in_progress' } },
} as const

export const JobIdInvalidErrorExample = {
  summary: 'The job ID is invalid',
  value: { code: 'bad_request_params', message: 'The jobId is invalid.' },
} as const

export const JobNotCreatedViaConnectApiErrorExample = {
  summary: 'The job is not created via Connect API',
  value: { code: 'invalid_request', message: 'The job is not created via Connect API.' },
} as const

export const DesignImportJobNotCreatorErrorExample = {
  summary: 'Calling user was not the creator of the design import job',
  value: {
    code: 'permission_denied',
    message: 'Calling user was not the creator of the design import job',
  },
} as const

export const GetJobStatusNotAllowedErrorExample = {
  summary: 'Not allowed to get the job status',
  value: { code: 'permission_denied', message: 'Not allowed to get the job status.' },
} as const

export const JobIdNotFoundErrorExample = {
  summary: 'Job ID not found',
  value: { code: 'not_found', message: 'Job ID {jobId} not found' },
} as const

export const JobNotFoundErrorExample = {
  summary: 'Job not found',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
} as const

export const JobWithIdNotFoundErrorExample = {
  summary: 'Job with ID not found',
  value: { code: 'not_found', message: 'Job with Id {jobId} not found' },
} as const

export const DesignImportAlreadyInProgressErrorExample = {
  summary: 'A design import for the URL is already in progress',
  value: { code: 'invalid_request', message: 'Design import for url {url} already in progress' },
} as const

export const JobNotCreatorErrorExample = {
  summary: 'Calling user was not the creator of the job',
  value: { code: 'permission_denied', message: 'Calling user was not the creator of the job' },
} as const

export const DesignCreationThrottledErrorExample = {
  summary: 'Design creation throttling threshold reached',
  value: {
    code: 'too_many_requests',
    message: 'You have reached the design creation throttling threshold.',
  },
} as const

export const InProgressDesignImportJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8', status: 'in_progress' } },
} as const

export const SuccessDesignImportJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      result: {
        designs: [
          {
            id: 'DAGQm2AkzOk',
            title: 'My Awesome Design',
            thumbnail: { width: 376, height: 531, url: 'https://document-export.canva.com/...' },
            urls: {
              edit_url: 'https://www.canva.com/api/design/...',
              view_url: 'https://www.canva.com/api/design/...',
            },
            created_at: 1726198998,
            updated_at: 1726199000,
          },
        ],
      },
    },
  },
} as const

export const FailedDesignImportJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'failed',
      error: {
        code: 'invalid_file',
        message: 'Document could not be imported because the file is corrupt.',
      },
    },
  },
} as const

export const InProgressImageToDesignImportJobExampleExample = {
  summary: 'In progress image-to-design import job',
  value: { job: { id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17', status: 'in_progress' } },
} as const

export const SuccessImageToDesignImportJobExampleExample = {
  summary: 'Successfully completed image-to-design import job',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'success',
      result: {
        design: {
          id: 'DAFVztcvd9z',
          title: 'My Image Design',
          thumbnail: { width: 800, height: 600, url: 'https://document-export.canva.com/...' },
          urls: {
            edit_url: 'https://www.canva.com/design/DAFVztcvd9z/edit',
            view_url: 'https://www.canva.com/design/DAFVztcvd9z/view',
          },
          created_at: 1726198998,
          updated_at: 1726199000,
        },
      },
    },
  },
} as const

export const FailedImageToDesignImportJobExampleExample = {
  summary: 'Failed image-to-design import job',
  value: {
    job: {
      id: 'f81b26fd-a33d-4c2d-9e8c-4a7aca798b17',
      status: 'failed',
      error: {
        code: 'internal_error',
        message: 'An unexpected error occurred while converting the image. Please try again.',
      },
    },
  },
} as const

export const UnsupportedAssetErrorExample = {
  summary: 'The provided asset is not a supported image type',
  value: {
    code: 'unsupported_asset',
    message:
      "'asset_id' must refer to an asset of one of the following types: png, jpeg, gif, webp, heic, heif, avif, tiff, jp2, jpx, jpm, jxr.",
  },
} as const

export const InvalidDesignTypeErrorExample = {
  summary: 'The requested preset design type is not available.',
  value: { code: 'bad_request_body', message: "Design type '{name}' is invalid." },
} as const

export const MissingAccessTokenErrorExample = {
  summary: 'Access token is missing from the request',
  value: { code: 'invalid_request', message: 'Access token is missing from the request.' },
} as const

export const MissingClientCredentialsErrorExample = {
  summary: 'Client credentials are missing from the request',
  value: { code: 'invalid_request', message: 'Client credentials are missing from the request.' },
} as const

export const MissingClientCredentialsOrBodyAuthErrorExample = {
  summary: 'Client credentials or body auth are missing from the request',
  value: {
    code: 'invalid_client',
    message: 'Client credentials or body auth are missing from the request.',
  },
} as const

export const UserRoleRequiredErrorExample = {
  summary: 'Request must be made on behalf of a user',
  value: { code: 'user_role_required', message: 'This request must be made on behalf of a user.' },
} as const

export const InvalidClientErrorExample = {
  summary: 'The OAuth client credentials are invalid',
  value: { code: 'invalid_client', message: 'Client {clientId} not available' },
} as const

export const MissingScopeErrorExample = {
  summary: 'The required OAuth scope is missing',
  value: { code: 'missing_scope', message: 'Missing scopes: {scopes}' },
} as const

export const TooManyRequestsErrorExample = {
  summary: 'Rate limit exceeded',
  value: { code: 'too_many_requests', message: 'Too many requests to {operation}' },
} as const

export const EndpointNotFoundErrorExample = {
  summary: 'The requested endpoint was not found',
  value: { code: 'endpoint_not_found', message: 'Unknown endpoint {method} {path}' },
} as const

export const BadRequestFieldErrorExample = {
  summary: 'The request field does not match expected format',
  value: {
    code: 'invalid_request',
    message: '{fieldValue} does not match expected format for {fieldName}',
  },
} as const

export const MissingRequiredHeaderErrorExample = {
  summary: 'A required header is missing',
  value: { code: 'invalid_request', message: 'missing required header {headerName}' },
} as const

export const ContentTypeHeaderValueMissingExample = {
  summary: 'Content-Type header is missing',
  value: { code: 'invalid_header_value', message: 'Content-Type header is missing for {path}' },
} as const

export const ContentTypeHeaderValueInvalidExample = {
  summary: 'Content-Type header is invalid',
  value: {
    code: 'invalid_header_value',
    message: 'Content-Type {contentType} is invalid for {path}',
  },
} as const

export const MalformedAuthorizationHeaderComponentsExample = {
  summary: 'Authorization header has wrong number of components',
  value: {
    code: 'invalid_access_token',
    message: 'Malformed Authorization header: wrong number of components',
  },
} as const

export const MalformedAuthorizationHeaderModeExample = {
  summary: 'Authorization header has invalid mode',
  value: { code: 'invalid_access_token', message: 'Malformed Authorization header: invalid mode' },
} as const

export const TokenIntrospectionFailedExample = {
  summary: "Token couldn't be introspected",
  value: { code: 'invalid_access_token', message: "Token couldn't be introspected" },
} as const

export const RevokedAccessTokenExample = {
  summary: 'Access token is revoked',
  value: { code: 'revoked_access_token', message: 'Access token is revoked' },
} as const

export const ValidatingClientFailedExample = {
  summary: 'Validating client failed',
  value: { code: 'unauthorized_client', message: 'Validating client failed for {clientAppId}' },
} as const

export const ValidatingClientFailedWithCodeExample = {
  summary: 'Validating client failed with error code',
  value: {
    code: 'unauthorized_client',
    message: 'Validating client failed for {clientAppId}: {errorCode}',
  },
} as const

export const ClientSecretInvalidErrorExample = {
  summary: 'Client secret is invalid',
  value: { code: 'invalid_client', message: 'Client secret is invalid for {clientAppId}' },
} as const

export const InvalidClientCredentialsBase64EncodingExample = {
  summary: 'Could not decode the base64 value for client credentials',
  value: { code: 'invalid_request', message: 'Credentials could not be decoded from base64' },
} as const

export const InvalidClientCredentialsValueExample = {
  summary: 'Number of column-separated components in the base64 value is not 2',
  value: { code: 'invalid_request', message: 'Malformed encoded client ID and secret' },
} as const

export const InvalidAccessTokenExample = {
  summary: 'Access token could not be decoded or signature could not be verified.',
  value: { code: 'invalid_access_token', message: 'Access token is invalid' },
} as const

export const MissingAuthorizationHeaderExample = {
  summary: 'Missing Authorization header',
  value: { code: 'invalid_access_token', message: 'Missing Authorization header' },
} as const

export const MalformedAuthorizationHeaderExample = {
  summary: 'Malformed Authorization header',
  value: { code: 'invalid_access_token', message: 'Malformed Authorization header' },
} as const

export const ThrottledTooManyRequestsExample = {
  summary: 'Throttled because too many requests',
  value: { code: 'too_many_requests', message: 'Throttled because too many requests' },
} as const

export const FailedToReadRequestBodyExample = {
  summary: 'Failed to read request body',
  value: { code: 'bad_request_body', message: 'Failed to read request body' },
} as const

export const ExpectedIntegerQueryParamExample = {
  summary: 'Expected integer for query parameter',
  value: {
    code: 'bad_query_params',
    message: 'Expected integer for query parameter `{key}` but found {value}',
  },
} as const

export const ExpectedLongQueryParamExample = {
  summary: 'Expected long for query parameter',
  value: {
    code: 'bad_query_params',
    message: 'Expected long for query parameter `{key}` but found {value}',
  },
} as const

export const ExpectedLongListQueryParamExample = {
  summary: 'Expected long list for query parameter',
  value: {
    code: 'bad_query_params',
    message: 'Expected long list for query parameter `{key}` but found {value}',
  },
} as const

export const TooManyQueryParamValuesExample = {
  summary: 'Expected 1 query parameter but found multiple',
  value: {
    code: 'bad_query_params',
    message: 'Expected 1 query parameter {key} but found {count}',
  },
} as const

export const MissingRequiredQueryParamExample = {
  summary: 'Missing required query parameter',
  value: { code: 'bad_query_params', message: 'Missing required query parameter: {key}' },
} as const

export const ConfidentialClientCorsErrorExample = {
  summary: 'Confidential clients must not authenticate via CORS requests',
  value: {
    code: 'unauthorized_client',
    message: 'Confidential clients must not authenticate via CORS requests',
  },
} as const

export const InvalidUriErrorExample = {
  summary: 'The request URI could not be parsed',
  value: { code: 'bad_request_params', message: 'Invalid URI: {uri}' },
} as const

export const InvalidOriginErrorExample = {
  summary: 'The Origin header could not be parsed',
  value: { code: 'bad_request_params', message: 'Invalid Origin: {origin}' },
} as const

export const InvalidIdsErrorExample = {
  summary: 'One or more IDs could not be deobfuscated',
  value: { code: 'invalid_field', message: 'Invalid Ids: {ids}' },
} as const

export const IntegrationAccessDeniedErrorExample = {
  summary: 'Not allowed to access the integration',
  value: {
    code: 'permission_denied',
    message: 'Not allowed to access integration with client id {clientId}',
  },
} as const

export const EndpointNoLongerAvailableErrorExample = {
  summary: 'This endpoint is no longer available',
  value: { code: 'endpoint_gone', message: 'This endpoint is no longer available' },
} as const

export const InProgressExportJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8', status: 'in_progress' } },
} as const

export const SuccessExportJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'success',
      urls: ['https://export-download.canva.com/...'],
    },
  },
} as const

export const FailedExportJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: 'e08861ae-3b29-45db-8dc1-1fe0bf7f1cc8',
      status: 'failed',
      error: {
        code: 'license_required',
        message: "User doesn't have the required license to export in PRO quality.",
      },
    },
  },
} as const

export const ExportInvalidDesignIdErrorExample = {
  summary: 'Request design ID does not match expected format.',
  value: {
    code: 'invalid_request',
    message: '{designId} does not match expected format for designId',
  },
} as const

export const UnsupportedDesignTypeExample = {
  summary: 'Export not supported for this design type.',
  value: {
    code: 'bad_request_body',
    message: '{formatType} export not supported for this design type',
  },
} as const

export const SvgExportUnavailableErrorExample = {
  summary: 'SVG export is currently unavailable.',
  value: { code: 'feature_not_available', message: 'SVG Export is currently unavailable' },
} as const

export const ClientThrottleErrorExample = {
  summary: 'Too many requests for client.',
  value: { code: 'too_many_requests', message: 'Too many export requests for client' },
} as const

export const ClientDailyThrottleErrorExample = {
  summary: 'Too many daily requests for client.',
  value: { code: 'too_many_requests', message: 'Too many daily export requests for client' },
} as const

export const UserThrottleErrorExample = {
  summary: 'Too many requests for user.',
  value: { code: 'too_many_requests', message: 'Too many export requests for user' },
} as const

export const UserDailyThrottleErrorExample = {
  summary: 'Too many daily requests for user.',
  value: { code: 'too_many_requests', message: 'Too many daily export requests for user' },
} as const

export const DesignThrottleErrorExample = {
  summary: 'Too many requests for design.',
  value: { code: 'too_many_requests', message: 'Too many export requests for design' },
} as const

export const ExportJobPermissionDeniedErrorExample = {
  summary: 'Not allowed to access export job.',
  value: { code: 'permission_denied', message: 'Not allowed to access export job' },
} as const

export const ExportJobExpiredErrorExample = {
  summary: 'Export job result has expired.',
  value: { code: 'not_found', message: 'export job result has expired' },
} as const

export const ExportJobResultPermissionDeniedErrorExample = {
  summary: 'Not allowed to access export job result.',
  value: { code: 'permission_denied', message: 'Not allowed to access export job result' },
} as const

export const UnsupportedFormatErrorExample = {
  summary: 'Export format not supported for requested page(s).',
  value: {
    code: 'bad_request_body',
    message: '{formatType} export not supported for requested page(s) [{pageNumbers}]',
  },
} as const

export const InvalidPageRangeErrorExample = {
  summary: 'Requested invalid page range for design.',
  value: {
    code: 'bad_request_body',
    message: 'Requested page(s) [{badPageNumbers}] of a design with {maxPageNumber} page(s)',
  },
} as const

export const TransparentBackgroundNotAllowedErrorExample = {
  summary: "User's plan does not allow exporting PNGs with transparent background.",
  value: {
    code: 'bad_request_params',
    message: 'Users on the Canva Free plan can not export PNGs with transparent background.',
  },
} as const

export const LicenseRequiredErrorExample = {
  summary: "User doesn't have the required license to export in PRO quality.",
  value: {
    code: 'license_required',
    message: "User doesn't have the required license to export in PRO quality",
  },
} as const

export const ExportDesignNotFoundErrorExample = {
  summary: 'Design not found.',
  value: { code: 'design_not_found', message: "Design with id '{designId}' not found" },
} as const

export const DesignPermissionDeniedErrorExample = {
  summary: 'Not allowed to access design.',
  value: { code: 'permission_denied', message: 'Not allowed to access design with id {designId}' },
} as const

export const PrintPartnerUnsupportedDesignTypeErrorExample = {
  summary: 'Print partner export not supported for this design type.',
  value: {
    code: 'bad_request_body',
    message: 'Print partner export not supported for this design type',
  },
} as const

export const PrintPartnerUnsupportedDesignErrorExample = {
  summary: 'Print partner export not supported for this design.',
  value: {
    code: 'bad_request_body',
    message: 'Print partner export not supported for this design',
  },
} as const

export const PrintPartnerExportForbiddenExample = {
  summary: 'Client does not have permission to create a Print Partner export.',
  value: {
    code: 'permission_denied',
    message: 'Client does not have permission to create a Print Partner export',
  },
} as const

export const ExportScaleFactorOutsideRangeErrorExample = {
  summary: 'Requested dimensions exceed expected bounds.',
  value: { code: 'bad_request_body', message: 'Requested dimensions exceed expected bounds' },
} as const

export const ResourceUnavailableErrorExample = {
  summary: 'One or more of the resources in the design did not upload properly.',
  value: {
    code: 'permission_denied',
    message: 'One or more of the resources in the design did not upload properly',
  },
} as const

export const EmbeddedMediaErrorExample = {
  summary: 'The design contains embedded media that no longer work.',
  value: {
    code: 'permission_denied',
    message: 'The design contains embedded media that no longer work',
  },
} as const

export const InvalidItemIdErrorExample = {
  summary: 'The item ID does not match any known ID format.',
  value: { code: 'invalid_field', message: 'The item id `{value}` is invalid' },
} as const

export const InvalidFolderIdErrorExample = {
  summary: 'The provided ID is not a valid folder ID.',
  value: { code: 'invalid_field', message: 'The folder id `{value}` is invalid' },
} as const

export const FolderNotFoundErrorExample = {
  summary: 'The folder was not found',
  value: { code: 'folder_not_found', message: 'Folder not found' },
} as const

export const ParentFolderNotFoundErrorExample = {
  summary: 'The parent folder was not found',
  value: { code: 'folder_not_found', message: 'Parent folder not found' },
} as const

export const FolderAccessNotAllowedErrorExample = {
  summary: 'Not allowed to access the folder',
  value: { code: 'permission_denied', message: '{message}' },
} as const

export const TargetFolderSizeLimitReachedErrorExample = {
  summary: 'The target folder has reached its size limit',
  value: { code: 'quota_exceeded', message: 'Target folder has reached size limit' },
} as const

export const ListItemsInvalidContinuationErrorExample = {
  summary: 'The provided continuation token is invalid',
  value: { code: 'bad_query_params', message: '{message}' },
} as const

export const FolderInvalidRequestParametersErrorExample = {
  summary: 'The request parameters are invalid',
  value: { code: 'bad_request_body', message: 'Invalid request parameters' },
} as const

export const RootFolderNotSupportedErrorExample = {
  summary: 'The root ID is an alias, not a folder',
  value: {
    code: 'bad_request_params',
    message: "The 'root' ID is an alias to list items without a folder. It's not a folder.",
  },
} as const

export const UploadsFolderNotAllowedErrorExample = {
  summary: 'The operation is not allowed on the uploads folder',
  value: { code: 'permission_denied', message: "{method} is not allowed on the 'uploads' folder." },
} as const

export const ToFolderSameAsItemErrorExample = {
  summary: "The destination folder can't be the same as the item being moved",
  value: {
    code: 'bad_request_params',
    message: "'to_folder_id' and 'item_id' cannot be the same.",
  },
} as const

export const MoveUploadsFolderNotAllowedErrorExample = {
  summary: 'Not allowed to move the Uploads folder',
  value: { code: 'permission_denied', message: 'Not allowed to move the Uploads folder.' },
} as const

export const ToFolderNotFoundErrorExample = {
  summary: 'The destination folder was not found',
  value: { code: 'folder_not_found', message: 'To folder {folderId} not found' },
} as const

export const ItemInMultipleFoldersErrorExample = {
  summary: 'The item exists in multiple folders',
  value: {
    code: 'item_in_multiple_folders',
    message:
      'The item lives in multiple folders. Please move it to the new folder via Canva Desktop App or Canva in a browser.',
  },
} as const

export const SharedDesignNotAllowedInRootErrorExample = {
  summary: 'Shared designs are not allowed in the root folder',
  value: {
    code: 'permission_denied',
    message: 'Shared designs are not allowed in the root folder',
  },
} as const

export const FolderItemNotFoundErrorExample = {
  summary: 'The folder item was not found',
  value: { code: 'not_found', message: "Folder item '{itemId}' not found" },
} as const

export const FolderItemAccessNotAllowedErrorExample = {
  summary: 'Not allowed to access the folder item',
  value: { code: 'permission_denied', message: "Not allowed to access folder item '{itemId}'" },
} as const

export const ModelCapacityReachedExample = {
  summary: 'The requested image generation model has reached capacity',
  value: {
    code: 'model_capacity_reached',
    message:
      'The requested model has reached capacity. Try again later or choose a different model.',
  },
} as const

export const ImageGenerationNotEnabledErrorExample = {
  summary: 'Image generation is not enabled for this client',
  value: { code: 'permission_denied', message: 'Image generation is not enabled' },
} as const

export const ImageGenerationJobNotFoundErrorExample = {
  summary: 'The image generation job was not found',
  value: { code: 'not_found', message: 'Image generation job not found: {jobId}' },
} as const

export const InProgressImageTransformationJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72', status: 'in_progress' } },
} as const

export const SuccessImageTransformationJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      status: 'success',
      result: {
        asset: {
          id: 'Msd59349ff',
          type: 'image',
          name: 'My Awesome Upload with the background removed',
          tags: ['image', 'holiday', 'best day ever'],
          owner: { user_id: 'oU123456AbCdE', team_id: 'oB123456AbCdE' },
          created_at: 1377396000,
          updated_at: 1692928800,
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
        },
        url: 'https://media-transformation.canva.com/Vczz9/zF9vzVtdADc/result.png?<query-string>',
      },
    },
  },
} as const

export const FailedImageTransformationJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      status: 'failed',
      error: {
        code: 'no_foreground_found',
        message:
          'No foreground subject was found in the image, so there is no background to remove.',
      },
    },
  },
} as const

export const UnsupportedAssetTypeErrorExample = {
  summary: 'The asset is not an image asset',
  value: { code: 'unsupported_content_type', message: 'Asset is not an image asset: {assetId}' },
} as const

export const AssetNotReadyErrorExample = {
  summary: "The asset is still being uploaded, so it can't be transformed yet",
  value: {
    code: 'asset_not_ready',
    message: 'Asset is still being uploaded and has no image to transform yet: {assetId}',
  },
} as const

export const ImageTransformationNotEnabledErrorExample = {
  summary: 'Image transformation is not enabled for this client',
  value: { code: 'permission_denied', message: 'Image transformation is not enabled' },
} as const

export const ImageTransformationJobNotFoundErrorExample = {
  summary: 'The image transformation job was not found',
  value: { code: 'not_found', message: 'Image transformation job not found: {jobId}' },
} as const

export const InvalidMergeJobTypeErrorExample = {
  summary: 'Invalid merge job type',
  value: { code: 'invalid_request', message: 'Invalid merge job type: {jobType}' },
} as const

export const MergeJobNotFoundErrorExample = {
  summary: 'Merge job not found',
  value: { code: 'not_found', message: "Merge job '{jobId}' not found" },
} as const

export const MergeJobForbiddenErrorExample = {
  summary: 'Not allowed to access this merge job',
  value: { code: 'permission_denied', message: 'Not allowed to access this merge job' },
} as const

export const MergeDesignNotFoundErrorExample = {
  summary: 'Design not found for merge operation',
  value: { code: 'not_found', message: "Design '{designId}' not found" },
} as const

export const DesignForbiddenErrorExample = {
  summary: 'Not allowed to access design',
  value: { code: 'permission_denied', message: "Not allowed to access design '{designId}'" },
} as const

export const InvalidPageNumberErrorExample = {
  summary: 'Invalid page number',
  value: {
    code: 'bad_request_params',
    message: 'Page number {pageNumber} is out of range (design has {totalPages} pages)',
  },
} as const

export const OperationNotSupportedErrorExample = {
  summary: 'Operation not supported',
  value: { code: 'bad_request_params', message: '{message}' },
} as const

export const UnsupportedPageTypeErrorExample = {
  summary: 'Unsupported page type',
  value: {
    code: 'bad_request_params',
    message:
      "Source design '{designId}' has unsupported page type: {pageType}. Only fixed pages are supported.",
  },
} as const

export const UnsupportedDocumentTypeErrorExample = {
  summary: 'Unsupported document type',
  value: {
    code: 'bad_request_params',
    message: "Design '{designId}' has unsupported document type: {documentType}.",
  },
} as const

export const InvalidOperationErrorExample = {
  summary: 'Invalid operation',
  value: { code: 'bad_request_params', message: 'Invalid operation: {message}' },
} as const

export const RequestTooLargeErrorExample = {
  summary: 'Request too large',
  value: {
    code: 'bad_request_params',
    message:
      'The request size exceeds the maximum allowed limit. Try reducing the number of pages per request, using simpler page content, or splitting into multiple smaller operations.',
  },
} as const

export const UnauthorizedPrivateResourceErrorExample = {
  summary: 'Unauthorized access to private resource',
  value: {
    code: 'permission_denied',
    message: "Source design contains private resources that you don't have access to.",
  },
} as const

export const InvalidTokenErrorExample = {
  summary: 'The token supplied is neither an access token nor a refresh token.',
  value: { code: 'bad_request_params', message: 'Token is neither an access or refresh token' },
} as const

export const InvalidRequestErrorExample = {
  summary: 'The request is invalid.',
  value: { code: 'invalid_request', message: 'Invalid request' },
} as const

export const UnauthorizedClientErrorExample = {
  summary: 'The client must be authenticated using basic auth or body parameters.',
  value: {
    code: 'unauthorized_client',
    message: 'The client must either be authenticated using basic auth or body parameters.',
  },
} as const

export const InvalidRefreshTokenExample = {
  summary: 'The refresh token is invalid.',
  value: { code: 'invalid_grant', message: 'Invalid refresh token' },
} as const

export const ClientIdBodyParamMultipleValuesExample = {
  summary: 'client_id body parameter has multiple values',
  value: { code: 'invalid_field', message: 'client_id body param must have a single value' },
} as const

export const ClientIdBodyParamBlankExample = {
  summary: 'client_id body parameter is blank or empty',
  value: { code: 'invalid_field', message: 'client_id body param must not be blank or empty' },
} as const

export const ClientSecretBodyParamMultipleValuesExample = {
  summary: 'client_secret body parameter has multiple values',
  value: { code: 'invalid_field', message: 'client_secret body param must have a single value' },
} as const

export const ClientIdBasicAuthParamBlankExample = {
  summary: 'client_id basic auth parameter is blank or empty',
  value: {
    code: 'invalid_field',
    message: 'client_id basic auth parameter must not be blank or empty',
  },
} as const

export const SecretBasicAuthParamBlankExample = {
  summary: 'secret basic auth parameter is blank or empty',
  value: {
    code: 'invalid_field',
    message: 'secret basic auth parameter must not be blank or empty',
  },
} as const

export const BadRequestBodyTooLargeExample = {
  summary: 'Request body too large',
  value: { code: 'bad_request_body', message: 'Request body too large' },
} as const

export const ClientSecretInvalidExample = {
  summary: 'Client secret is invalid (Unauthorized)',
  value: { code: 'invalid_access_token', message: 'Client secret is invalid for {clientAppId}' },
} as const

export const AccessTokenMissingExample = {
  summary: 'Access token is missing',
  value: { code: 'invalid_access_token', message: 'Access token is missing' },
} as const

export const TokenExchangeInvalidRequestExample = {
  summary: 'The token exchange request is invalid.',
  value: { code: 'invalid_request', message: '{description}' },
} as const

export const TokenExchangeInvalidClientExample = {
  summary: 'The client credentials are invalid.',
  value: { code: 'invalid_client', message: '{description}' },
} as const

export const TokenExchangeInvalidGrantExample = {
  summary: 'The provided authorization grant is invalid, expired, or revoked.',
  value: { code: 'invalid_grant', message: '{description}' },
} as const

export const TokenExchangeUnauthorizedClientExample = {
  summary: 'The client is not authorized to use this grant type.',
  value: { code: 'unauthorized_client', message: '{description}' },
} as const

export const TokenExchangeUnauthorizedUserExample = {
  summary: 'The user is not authorized.',
  value: { code: 'unauthorized_user', message: '{description}' },
} as const

export const TokenExchangeUnsupportedGrantTypeExample = {
  summary: 'The grant type is not supported.',
  value: { code: 'unsupported_grant_type', message: '{description}' },
} as const

export const TokenExchangeInvalidScopeExample = {
  summary: 'The requested scope is invalid, unknown, or malformed.',
  value: { code: 'invalid_scope', message: '{description}' },
} as const

export const TooManyTokenExchangeRequestsExample = {
  summary: 'Too many token exchange requests.',
  value: { code: 'too_many_requests', message: 'Too many {grantType} requests' },
} as const

export const InProgressResizeJobExampleExample = {
  summary: 'In progress job',
  value: { job: { id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72', status: 'in_progress' } },
} as const

export const SuccessResizeJobExampleExample = {
  summary: 'Successfully completed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'success',
      result: {
        design: {
          id: 'DAGirp_1ZUA',
          title: 'My summer holiday',
          thumbnail: {
            width: 595,
            height: 335,
            url: 'https://document-export.canva.com/Vczz9/zF9vzVtdADc/2/thumbnail/0001.png?<query-string>',
          },
          urls: {
            edit_url: 'https://www.canva.com/design/DAGhRehVa2c/0L_1s4UXSpZhls8EtPaRKw/edit',
            view_url: 'https://www.canva.com/design/DAGhRehVa2c/0L_1s4UXSpZhls8EtPaRKw/view',
          },
          created_at: 1742856750,
          updated_at: 1742856752,
          page_count: 5,
        },
        trial_information: {
          uses_remaining: 0,
          upgrade_url: 'https://www.canva.com/?tailoringUpsellDialog=GENERIC_C4W',
        },
      },
    },
  },
} as const

export const FailedResizeJobExampleExample = {
  summary: 'Failed job',
  value: {
    job: {
      id: '450a76e7-f96f-43ae-9c37-0e1ce492ac72',
      status: 'failed',
      error: { code: 'design_resize_error', message: 'Failed to resize the design' },
    },
  },
} as const

export const UnsupportedDesignTypeErrorExample = {
  summary: 'Unsupported design type',
  value: {
    code: 'bad_request_params',
    message: "Canva designs can't be resized to the selected design type: `{designTypeName}`",
  },
} as const

export const MissingResizeCapabilityErrorExample = {
  summary: "The user's plan does not include the resize feature",
  value: {
    code: 'permission_denied',
    message: 'Not allowed to access createDesignResizeJob, requires one of capabilities [resize].',
  },
} as const

export const InvalidDesignTypeInputErrorExample = {
  summary: 'The design type must be custom or preset',
  value: {
    code: 'bad_request_params',
    message:
      'Invalid design type provided. Design type must be one of custom or preset, but was {designType}',
  },
} as const

export const DimensionsBelowMinimumErrorExample = {
  summary: 'The requested dimensions are below the minimum size',
  value: {
    code: 'invalid_request',
    message: 'width or height cannot be less than {minDimension}px',
  },
} as const

export const DimensionsAboveMaximumErrorExample = {
  summary: 'The requested dimensions are above the maximum size',
  value: {
    code: 'invalid_request',
    message: 'width or height cannot be more than {maxDimension}px',
  },
} as const

export const AreaAboveMaximumErrorExample = {
  summary: 'The requested dimensions exceed the maximum design area',
  value: {
    code: 'invalid_request',
    message: 'width and height is above the maximum allowed area for a design',
  },
} as const

export const DesignNotResizableErrorExample = {
  summary: "The design can't be resized to the desired type",
  value: {
    code: 'bad_request_params',
    message: "The Canva design provided can't be resized to the desired type",
  },
} as const

export const PageIndexOutOfBoundsErrorExample = {
  summary: 'The page number is out of bounds',
  value: { code: 'bad_request_params', message: 'The page number provided is out of bounds.' },
} as const

export const ResponsivePagesNotSupportedErrorExample = {
  summary: "Responsive pages can't be resized",
  value: {
    code: 'bad_request_params',
    message: 'Responsive type pages are not supported to Magic Resize',
  },
} as const

export const ControlledPagesNotSupportedErrorExample = {
  summary: "Controlled pages can't be resized",
  value: {
    code: 'bad_request_params',
    message: 'Controlled type pages are not supported to Magic Resize',
  },
} as const

export const ResizeDesignNotFoundErrorExample = {
  summary: 'The design to resize was not found',
  value: { code: 'design_not_found', message: "Design with id '{designId}' not found" },
} as const

export const DesignResizeNotAllowedErrorExample = {
  summary: 'Not allowed to resize the design',
  value: {
    code: 'permission_denied',
    message: 'Not allowed to resize document with ID {designId}',
  },
} as const

export const ResizeJobNotFoundErrorExample = {
  summary: 'The design resize job was not found',
  value: { code: 'not_found', message: 'Job {jobId} not found' },
} as const

export const FeatureQuotaExceededErrorExample = {
  summary: 'Feature quota exceeded',
  value: {
    code: 'quota_exceeded',
    message:
      'Free resize quota has been exceeded. Present the `upsell_url` to the user and prompt them to upgrade their Canva account to continue using the resize feature.',
    upsell_url: '{upsellUrl}',
  },
} as const

export const UserNotFoundErrorExample = {
  summary: 'The user was not found.',
  value: { code: 'user_not_found', message: 'User not found' },
} as const
