import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FileAttachmentSchema = Schema.Struct({
  fileId: Schema.String.annotate({
    description: 'A string representing the unique identifier for the file.',
    jsonSchemaExamples: [null],
  }),
  fileUsageType: Schema.optionalKey(
    Schema.Literals(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING']).annotate({
      description:
        "A string that specifies the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('FILE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FILE')))
    .annotate({
      description: "A string that indicates the type of attachment. The default value is 'FILE'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type FileAttachment = Schema.Schema.Type<typeof FileAttachmentSchema>

export const LocationAttachmentSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the address of the location.',
      jsonSchemaExamples: [null],
    }),
  ),
  latitude: Schema.Number.annotate({
    description: 'A number representing the latitude of the location.',
    jsonSchemaExamples: [null],
  }),
  longitude: Schema.Number.annotate({
    description: 'A number representing the longitude of the location.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the location.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('LOCATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LOCATION')))
    .annotate({
      description: "A string indicating the type of attachment, which is always 'LOCATION'.",
      jsonSchemaExamples: [null],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a URL associated with the location.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type LocationAttachment = Schema.Schema.Type<typeof LocationAttachmentSchema>

export const ContactAddressSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city where the contact is located. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country where the contact is located. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The code representing the country of the contact's address. It is a string value.",
      jsonSchemaExamples: [null],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state where the contact is located. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  street: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The street address of the contact. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK']).annotate({
      description: "The type of address, which can be either 'HOME' or 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
  zip: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of the contact's address. It is a string value.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactAddress = Schema.Schema.Type<typeof ContactAddressSchema>

export const ContactEmailSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The actual email address of the contact, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK']).annotate({
      description: "The type of email address, which can be either 'HOME' or 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactEmail = Schema.Schema.Type<typeof ContactEmailSchema>

export const ContactNameSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the first name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the last name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  middleName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the middle name of the contact.',
      jsonSchemaExamples: [null],
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
      jsonSchemaExamples: [null],
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactName = Schema.Schema.Type<typeof ContactNameSchema>

export const ContactOrgSchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the company the contact is associated with. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  department: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The department within the company where the contact works. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The job title of the contact within their company. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactOrg = Schema.Schema.Type<typeof ContactOrgSchema>

export const ContactPhoneSchema = Schema.Struct({
  phone: Schema.String.annotate({
    description:
      "The phone number associated with the contact. This is a string representing the contact's phone number.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.optionalKey(
    Schema.Literals(['CELL', 'HOME', 'MAIN', 'WORK']).annotate({
      description:
        "The type of phone, which can be one of the following: 'CELL', 'MAIN', 'HOME', or 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactPhone = Schema.Schema.Type<typeof ContactPhoneSchema>

export const ContactUrlSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'WORK']).annotate({
      description:
        "The category of the URL, indicating its purpose. Valid values include 'HOME' and 'WORK'.",
      jsonSchemaExamples: [null],
    }),
  ),
  url: Schema.String.annotate({
    description: 'The actual URL string associated with the contact.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactUrl = Schema.Schema.Type<typeof ContactUrlSchema>

export const ContactProfileSchema = Schema.Struct({
  addresses: Schema.Array(ContactAddressSchema).annotate({
    description:
      'An array of addresses associated with the contact, where each address includes details such as type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
    jsonSchemaExamples: [null],
  }),
  emails: Schema.Array(ContactEmailSchema).annotate({
    description:
      'An array of email addresses for the contact, with each email having a type (e.g., HOME, WORK) and the email address itself.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(ContactNameSchema),
  org: Schema.optionalKey(ContactOrgSchema),
  phones: Schema.Array(ContactPhoneSchema).annotate({
    description:
      'An array of phone numbers for the contact, with each phone number including a type (e.g., CELL, MAIN, HOME, WORK) and the phone number.',
    jsonSchemaExamples: [null],
  }),
  urls: Schema.Array(ContactUrlSchema).annotate({
    description:
      'An array of URLs related to the contact, where each URL includes a type (e.g., HOME, WORK) and the URL itself.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactProfile = Schema.Schema.Type<typeof ContactProfileSchema>

export const ContactAttachmentSchema = Schema.Struct({
  contactProfile: ContactProfileSchema,
  type: Schema.Literal('CONTACT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTACT')))
    .annotate({
      description: "A string indicating the type of attachment. The default value is 'CONTACT'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContactAttachment = Schema.Schema.Type<typeof ContactAttachmentSchema>

export const UnsupportedContentAttachmentSchema = Schema.Struct({
  type: Schema.Literal('UNSUPPORTED_CONTENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNSUPPORTED_CONTENT')))
    .annotate({
      description:
        "A string indicating the type of the attachment. The default value is 'UNSUPPORTED_CONTENT'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type UnsupportedContentAttachment = Schema.Schema.Type<
  typeof UnsupportedContentAttachmentSchema
>

export const MessageHeaderAttachmentSchema = Schema.Struct({
  fileId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An optional integer representing the ID of an associated file, formatted as an int64.',
        jsonSchemaExamples: [null],
      }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional string containing text information for the message header.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('MESSAGE_HEADER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MESSAGE_HEADER')))
    .annotate({
      description:
        "A string representing the type of attachment, which is always 'MESSAGE_HEADER'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type MessageHeaderAttachment = Schema.Schema.Type<typeof MessageHeaderAttachmentSchema>

export const QuickReplySchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label displayed to the user for the quick reply option. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description:
      'The value associated with the quick reply, typically used as the response when the quick reply is selected. It is a string.',
    jsonSchemaExamples: [null],
  }),
  valueType: Schema.Literals(['TEXT', 'URL']).annotate({
    description:
      "The type of the value, indicating how the value should be interpreted. It is a string and can be either 'TEXT' or 'URL'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type QuickReply = Schema.Schema.Type<typeof QuickReplySchema>

export const QuickRepliesAttachmentSchema = Schema.Struct({
  quickReplies: Schema.Array(QuickReplySchema).annotate({
    description:
      'An array of QuickReply objects, each representing a predefined option that a user can select.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('QUICK_REPLIES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('QUICK_REPLIES')))
    .annotate({
      description:
        "A string indicating the type of attachment. The default value is 'QUICK_REPLIES'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type QuickRepliesAttachment = Schema.Schema.Type<typeof QuickRepliesAttachmentSchema>

export const SocialMetadataSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the media content.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for this media content.',
      jsonSchemaExamples: [null],
    }),
  ),
  mediaTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the media content.',
      jsonSchemaExamples: [null],
    }),
  ),
  mediaType: Schema.Literals([
    'ARTICLE',
    'AUDIO',
    'CAROUSEL',
    'DOCUMENT',
    'GIF',
    'LINK',
    'NONE',
    'PHOTO',
    'POLL',
    'STORY',
    'VIDEO',
  ]).annotate({
    description:
      "The type of media content, such as 'PHOTO', 'VIDEO', 'CAROUSEL', 'LINK', 'ARTICLE', 'GIF', 'DOCUMENT', 'POLL', 'NONE', 'STORY', or 'AUDIO'.",
    jsonSchemaExamples: [null],
  }),
  mediaUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where the media content is located.',
      jsonSchemaExamples: [null],
    }),
  ),
  mediaUrlString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of the media content.',
      jsonSchemaExamples: [null],
    }),
  ),
  thumbnailUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the thumbnail image for the media content.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type SocialMetadata = Schema.Schema.Type<typeof SocialMetadataSchema>

export const SocialMetadataIntegrationAttachmentSchema = Schema.Struct({
  socialMetadata: SocialMetadataSchema,
  type: Schema.Literal('SOCIAL_MEDIA_METADATA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SOCIAL_MEDIA_METADATA')))
    .annotate({
      description: "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type SocialMetadataIntegrationAttachment = Schema.Schema.Type<
  typeof SocialMetadataIntegrationAttachmentSchema
>

export const PreResolvedContactSchema = Schema.Struct({
  contactPropertiesLeadingToMatch: Schema.Array(
    Schema.Literals([
      'address',
      'annualrevenue',
      'associatedcompanyid',
      'associatedcompanylastupdated',
      'city',
      'closedate',
      'company',
      'company_size',
      'country',
      'createdate',
      'currentlyinworkflow',
      'date_of_birth',
      'days_to_close',
      'degree',
      'email',
      'engagements_last_meeting_booked',
      'engagements_last_meeting_booked_campaign',
      'engagements_last_meeting_booked_medium',
      'engagements_last_meeting_booked_source',
      'fax',
      'field_of_study',
      'first_conversion_date',
      'first_conversion_event_name',
      'first_deal_created_date',
      'firstname',
      'followercount',
      'gender',
      'graduation_date',
      'hs_active_contracts_arr',
      'hs_active_contracts_mrr',
      'hs_active_contracts_tcv',
      'hs_additional_emails',
      'hs_all_contact_vids',
      'hs_analytics_average_page_views',
      'hs_analytics_first_referrer',
      'hs_analytics_first_timestamp',
      'hs_analytics_first_touch_converting_campaign',
      'hs_analytics_first_url',
      'hs_analytics_first_visit_timestamp',
      'hs_analytics_last_referrer',
      'hs_analytics_last_timestamp',
      'hs_analytics_last_touch_converting_campaign',
      'hs_analytics_last_url',
      'hs_analytics_last_visit_timestamp',
      'hs_analytics_num_event_completions',
      'hs_analytics_num_page_views',
      'hs_analytics_num_visits',
      'hs_analytics_revenue',
      'hs_analytics_source',
      'hs_analytics_source_composite_data',
      'hs_analytics_source_data_1',
      'hs_analytics_source_data_2',
      'hs_associated_target_accounts',
      'hs_avatar_filemanager_key',
      'hs_bing_ad_clicked',
      'hs_bing_click_id',
      'hs_buying_role',
      'hs_calculated_form_submissions',
      'hs_calculated_merged_vids',
      'hs_calculated_mobile_number',
      'hs_calculated_phone_number',
      'hs_calculated_phone_number_area_code',
      'hs_calculated_phone_number_country_code',
      'hs_calculated_phone_number_region_code',
      'hs_chat_assistant_iql_date',
      'hs_chat_assistant_source',
      'hs_chat_assistant_summary',
      'hs_chatgpt_ad_clicked',
      'hs_chatgpt_click_id',
      'hs_clicked_linkedin_ad',
      'hs_consent_to_email_tracking',
      'hs_contact_creation_legal_basis_source_instance_id',
      'hs_contact_enrichment_opt_out',
      'hs_contact_enrichment_opt_out_timestamp',
      'hs_content_membership_email',
      'hs_content_membership_email_confirmed',
      'hs_content_membership_follow_up_enqueued_at',
      'hs_content_membership_notes',
      'hs_content_membership_registered_at',
      'hs_content_membership_registration_domain_sent_to',
      'hs_content_membership_registration_email_sent_at',
      'hs_content_membership_status',
      'hs_conversations_visitor_email',
      'hs_count_is_unworked',
      'hs_count_is_worked',
      'hs_country_region_code',
      'hs_created_by_conversations',
      'hs_cross_account_data_mirroring_source_account_ids',
      'hs_cross_account_note',
      'hs_cross_sell_opportunity',
      'hs_current_customer',
      'hs_currently_enrolled_in_prospecting_agent',
      'hs_customer_agent_lead_status',
      'hs_data_privacy_ads_consent',
      'hs_date_entered_customer',
      'hs_date_entered_evangelist',
      'hs_date_entered_lead',
      'hs_date_entered_marketingqualifiedlead',
      'hs_date_entered_opportunity',
      'hs_date_entered_other',
      'hs_date_entered_salesqualifiedlead',
      'hs_date_entered_subscriber',
      'hs_date_exited_customer',
      'hs_date_exited_evangelist',
      'hs_date_exited_lead',
      'hs_date_exited_marketingqualifiedlead',
      'hs_date_exited_opportunity',
      'hs_date_exited_other',
      'hs_date_exited_salesqualifiedlead',
      'hs_date_exited_subscriber',
      'hs_document_last_revisited',
      'hs_email_bad_address',
      'hs_email_bounce',
      'hs_email_click',
      'hs_email_communication_subscriptions_opted_in',
      'hs_email_communication_subscriptions_opted_out',
      'hs_email_customer_quarantined_reason',
      'hs_email_delivered',
      'hs_email_domain',
      'hs_email_engagement_likelihood_category',
      'hs_email_first_click_date',
      'hs_email_first_open_date',
      'hs_email_first_reply_date',
      'hs_email_first_send_date',
      'hs_email_hard_bounce_reason',
      'hs_email_hard_bounce_reason_enum',
      'hs_email_is_ineligible',
      'hs_email_last_click_date',
      'hs_email_last_email_name',
      'hs_email_last_open_date',
      'hs_email_last_reply_date',
      'hs_email_last_send_date',
      'hs_email_live_sourcing_restricted',
      'hs_email_open',
      'hs_email_optimal_send_day_of_week',
      'hs_email_optimal_send_time_of_day',
      'hs_email_optout',
      'hs_email_optout_survey_reason',
      'hs_email_quarantined',
      'hs_email_quarantined_reason',
      'hs_email_recipient_fatigue_recovery_time',
      'hs_email_replied',
      'hs_email_sends_since_last_engagement',
      'hs_email_type',
      'hs_emailconfirmationstatus',
      'hs_employment_change_detected_date',
      'hs_enforce_double_opt_in',
      'hs_enriched_email_bounce_detected',
      'hs_excluded_from_cross_account_data_mirroring',
      'hs_facebook_ad_clicked',
      'hs_facebook_click_id',
      'hs_facebookid',
      'hs_feedback_last_ces_survey_date',
      'hs_feedback_last_ces_survey_follow_up',
      'hs_feedback_last_ces_survey_rating',
      'hs_feedback_last_csat_survey_date',
      'hs_feedback_last_csat_survey_follow_up',
      'hs_feedback_last_csat_survey_rating',
      'hs_feedback_last_nps_follow_up',
      'hs_feedback_last_nps_rating',
      'hs_feedback_last_nps_rating_number',
      'hs_feedback_last_survey_date',
      'hs_feedback_show_nps_web_survey',
      'hs_first_closed_order_id',
      'hs_first_engagement_object_id',
      'hs_first_order_closed_date',
      'hs_first_outreach_date',
      'hs_first_subscription_create_date',
      'hs_full_name_or_email',
      'hs_geocode_mapping_id',
      'hs_geohash_1',
      'hs_geohash_2',
      'hs_geohash_3',
      'hs_geohash_4',
      'hs_geohash_5',
      'hs_geohash_6',
      'hs_google_click_id',
      'hs_googleplusid',
      'hs_gps_coordinates',
      'hs_gps_error',
      'hs_gps_latitude',
      'hs_gps_longitude',
      'hs_has_active_subscription',
      'hs_inbound_agent_inquiry_type',
      'hs_inbound_agent_last_conversation_date',
      'hs_inbound_agent_qualification_status',
      'hs_inferred_language_codes',
      'hs_intent_paid_up_to_date',
      'hs_intent_signals_enabled',
      'hs_internal_normalized_email',
      'hs_ip_timezone',
      'hs_is_contact',
      'hs_is_enriched',
      'hs_is_mass_marketing_activation_disallowed',
      'hs_is_merge_revertible',
      'hs_is_unworked',
      'hs_job_change_detected_date',
      'hs_journey_stage',
      'hs_language',
      'hs_last_metered_enrichment_timestamp',
      'hs_last_sales_activity_date',
      'hs_last_sales_activity_timestamp',
      'hs_last_sales_activity_type',
      'hs_last_sms_send_date',
      'hs_last_sms_send_name',
      'hs_latest_disqualified_lead_date',
      'hs_latest_meeting_activity',
      'hs_latest_open_lead_date',
      'hs_latest_qualified_lead_date',
      'hs_latest_sequence_ended_date',
      'hs_latest_sequence_enrolled',
      'hs_latest_sequence_enrolled_date',
      'hs_latest_sequence_finished_date',
      'hs_latest_sequence_unenrolled_date',
      'hs_latest_source',
      'hs_latest_source_composite_data',
      'hs_latest_source_data_1',
      'hs_latest_source_data_2',
      'hs_latest_source_timestamp',
      'hs_latest_subscription_create_date',
      'hs_latitude',
      'hs_lead_status',
      'hs_legal_basis',
      'hs_lifecyclestage_customer_date',
      'hs_lifecyclestage_evangelist_date',
      'hs_lifecyclestage_lead_date',
      'hs_lifecyclestage_marketingqualifiedlead_date',
      'hs_lifecyclestage_opportunity_date',
      'hs_lifecyclestage_other_date',
      'hs_lifecyclestage_salesqualifiedlead_date',
      'hs_lifecyclestage_subscriber_date',
      'hs_linkedin_ad_clicked',
      'hs_linkedin_click_id',
      'hs_linkedin_url',
      'hs_linkedinid',
      'hs_live_enrichment_deadline',
      'hs_longitude',
      'hs_manual_campaign_ids',
      'hs_marketable_reason_id',
      'hs_marketable_reason_type',
      'hs_marketable_status',
      'hs_marketable_until_renewal',
      'hs_membership_has_accessed_private_content',
      'hs_membership_last_private_content_access_date',
      'hs_messaging_engagement_score',
      'hs_mobile_sdk_push_tokens',
      'hs_next_renewal_date',
      'hs_normalized_email',
      'hs_notes_last_activity',
      'hs_notes_next_activity',
      'hs_notes_next_activity_type',
      'hs_num_active_contracts',
      'hs_num_associated_open_deals',
      'hs_persona',
      'hs_pinned_engagement_id',
      'hs_pipeline',
      'hs_predictivecontactscore',
      'hs_predictivecontactscore_tmp',
      'hs_predictivecontactscore_v2',
      'hs_predictivecontactscorebucket',
      'hs_predictivescoringtier',
      'hs_predictivescoringtier_tmp',
      'hs_prospecting_agent_activation_email_id',
      'hs_prospecting_agent_activation_status',
      'hs_prospecting_agent_actively_enrolled_count',
      'hs_prospecting_agent_enrollment_status',
      'hs_prospecting_agent_enrollment_status_raw',
      'hs_prospecting_agent_last_enrolled',
      'hs_prospecting_agent_sender',
      'hs_prospecting_agent_total_enrolled_count',
      'hs_quarantined_emails',
      'hs_recent_closed_order_date',
      'hs_reddit_ad_clicked',
      'hs_reddit_click_id',
      'hs_registered_member',
      'hs_registration_method',
      'hs_returning_to_office_detected_date',
      'hs_role',
      'hs_sa_first_engagement_date',
      'hs_sa_first_engagement_descr',
      'hs_sa_first_engagement_object_type',
      'hs_sales_email_last_clicked',
      'hs_sales_email_last_opened',
      'hs_sales_email_last_replied',
      'hs_searchable_calculated_international_mobile_number',
      'hs_searchable_calculated_international_phone_number',
      'hs_searchable_calculated_mobile_number',
      'hs_searchable_calculated_phone_number',
      'hs_seniority',
      'hs_sequences_actively_enrolled_count',
      'hs_sequences_enrolled_count',
      'hs_sequences_is_enrolled',
      'hs_sms_mobilephone_communication_subscriptions_opted_in',
      'hs_sms_mobilephone_communication_subscriptions_opted_out',
      'hs_sms_phone_communication_subscriptions_opted_in',
      'hs_sms_phone_communication_subscriptions_opted_out',
      'hs_social_facebook_clicks',
      'hs_social_google_plus_clicks',
      'hs_social_last_engagement',
      'hs_social_linkedin_clicks',
      'hs_social_num_broadcast_clicks',
      'hs_social_twitter_clicks',
      'hs_source_object_id',
      'hs_source_portal_id',
      'hs_sourced_contact_origin',
      'hs_state_code',
      'hs_sub_role',
      'hs_testpurge',
      'hs_testrollback',
      'hs_tiktok_ad_clicked',
      'hs_tiktok_click_id',
      'hs_time_between_contact_creation_and_deal_close',
      'hs_time_between_contact_creation_and_deal_creation',
      'hs_time_in_customer',
      'hs_time_in_evangelist',
      'hs_time_in_lead',
      'hs_time_in_marketingqualifiedlead',
      'hs_time_in_opportunity',
      'hs_time_in_other',
      'hs_time_in_salesqualifiedlead',
      'hs_time_in_subscriber',
      'hs_time_to_first_engagement',
      'hs_time_to_move_from_lead_to_customer',
      'hs_time_to_move_from_marketingqualifiedlead_to_customer',
      'hs_time_to_move_from_opportunity_to_customer',
      'hs_time_to_move_from_salesqualifiedlead_to_customer',
      'hs_time_to_move_from_subscriber_to_customer',
      'hs_timezone',
      'hs_twitterid',
      'hs_user_ids_of_all_notification_recipients',
      'hs_v2_cumulative_time_in_customer',
      'hs_v2_cumulative_time_in_evangelist',
      'hs_v2_cumulative_time_in_lead',
      'hs_v2_cumulative_time_in_marketingqualifiedlead',
      'hs_v2_cumulative_time_in_opportunity',
      'hs_v2_cumulative_time_in_other',
      'hs_v2_cumulative_time_in_salesqualifiedlead',
      'hs_v2_cumulative_time_in_subscriber',
      'hs_v2_date_entered_current_stage',
      'hs_v2_date_entered_customer',
      'hs_v2_date_entered_evangelist',
      'hs_v2_date_entered_lead',
      'hs_v2_date_entered_marketingqualifiedlead',
      'hs_v2_date_entered_opportunity',
      'hs_v2_date_entered_other',
      'hs_v2_date_entered_salesqualifiedlead',
      'hs_v2_date_entered_subscriber',
      'hs_v2_date_exited_customer',
      'hs_v2_date_exited_evangelist',
      'hs_v2_date_exited_lead',
      'hs_v2_date_exited_marketingqualifiedlead',
      'hs_v2_date_exited_opportunity',
      'hs_v2_date_exited_other',
      'hs_v2_date_exited_salesqualifiedlead',
      'hs_v2_date_exited_subscriber',
      'hs_v2_latest_time_in_customer',
      'hs_v2_latest_time_in_evangelist',
      'hs_v2_latest_time_in_lead',
      'hs_v2_latest_time_in_marketingqualifiedlead',
      'hs_v2_latest_time_in_opportunity',
      'hs_v2_latest_time_in_other',
      'hs_v2_latest_time_in_salesqualifiedlead',
      'hs_v2_latest_time_in_subscriber',
      'hs_v2_time_in_current_stage',
      'hs_whatsapp_bsuids',
      'hs_whatsapp_communication_subscriptions_opted_in',
      'hs_whatsapp_communication_subscriptions_opted_out',
      'hs_whatsapp_phone_number',
      'hs_why_this_contact',
      'hubspot_owner_id',
      'hubspotscore',
      'industry',
      'ip_city',
      'ip_country',
      'ip_country_code',
      'ip_latlon',
      'ip_state',
      'ip_state_code',
      'ip_zipcode',
      'job_function',
      'jobtitle',
      'kloutscoregeneral',
      'lastmodifieddate',
      'lastname',
      'lifecyclestage',
      'linkedinbio',
      'linkedinconnections',
      'marital_status',
      'message',
      'military_status',
      'mobilephone',
      'notes_last_contacted',
      'notes_last_updated',
      'notes_next_activity_date',
      'num_associated_deals',
      'num_contacted_notes',
      'num_conversion_events',
      'num_notes',
      'num_unique_conversion_events',
      'numemployees',
      'owneremail',
      'ownername',
      'phone',
      'photo',
      'recent_conversion_date',
      'recent_conversion_event_name',
      'recent_deal_amount',
      'recent_deal_close_date',
      'relationship_status',
      'salutation',
      'school',
      'seniority',
      'start_date',
      'state',
      'surveymonkeyeventlastupdated',
      'total_revenue',
      'twitterbio',
      'twitterhandle',
      'twitterprofilephoto',
      'webinareventlastupdated',
      'website',
      'work_email',
      'zip',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of strings indicating the properties that were used to match and identify the contact. Valid values include various contact attributes such as 'email', 'firstname', 'lastname', and many more.",
    jsonSchemaExamples: [null],
  }),
  contactVid: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the contact, represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PreResolvedContact = Schema.Schema.Type<typeof PreResolvedContactSchema>

export const PreResolvedContactsSchema = Schema.Struct({
  contacts: Schema.Array(PreResolvedContactSchema).annotate({
    description:
      'An array of PreResolvedContact objects. Each object contains information about a contact that has been pre-resolved, including properties that led to the match. This array is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PreResolvedContacts = Schema.Schema.Type<typeof PreResolvedContactsSchema>

export const PublicDeliveryIdentifierSchema = Schema.Struct({
  type: Schema.Literals([
    'CHANNEL_SPECIFIC_OPAQUE_ID',
    'HS_EMAIL_ADDRESS',
    'HS_PHONE_NUMBER',
    'HS_SHORT_CODE',
  ]).annotate({
    description:
      "A string representing the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'A string representing the value associated with the delivery identifier type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicDeliveryIdentifier = Schema.Schema.Type<typeof PublicDeliveryIdentifierSchema>

export const ChannelIntegrationParticipantSchema = Schema.Struct({
  deliveryIdentifier: PublicDeliveryIdentifierSchema,
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the participant. It is a string that can be used to identify the participant within the channel.',
      jsonSchemaExamples: [null],
    }),
  ),
  senderActorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the unique identifier of the sender actor. This is used to distinguish the sender within the channel integration.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ChannelIntegrationParticipant = Schema.Schema.Type<
  typeof ChannelIntegrationParticipantSchema
>

export const ChannelIntegrationMessageEggSchema = Schema.Struct({
  associateWithContactId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the contact with which this message should be associated.',
        jsonSchemaExamples: [null],
      }),
  ),
  attachments: Schema.Array(
    Schema.Union([
      FileAttachmentSchema,
      LocationAttachmentSchema,
      ContactAttachmentSchema,
      UnsupportedContentAttachmentSchema,
      MessageHeaderAttachmentSchema,
      QuickRepliesAttachmentSchema,
      SocialMetadataIntegrationAttachmentSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
    jsonSchemaExamples: [null],
  }),
  channelAccountId: Schema.String.annotate({
    description: 'The ID of the channel account through which the message is sent.',
    jsonSchemaExamples: [null],
  }),
  inReplyToId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the message this message is replying to.',
      jsonSchemaExamples: [null],
    }),
  ),
  integrationIdempotencyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier to ensure idempotency of the message within the integration.',
      jsonSchemaExamples: [null],
    }),
  ),
  integrationThreadId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the thread within the integration.',
      jsonSchemaExamples: [null],
    }),
  ),
  messageDirection: Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
    description: "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
    jsonSchemaExamples: [null],
  }),
  preResolvedContacts: Schema.optionalKey(PreResolvedContactsSchema),
  recipients: Schema.Array(ChannelIntegrationParticipantSchema).annotate({
    description: 'An array of participants representing the recipients of the message.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rich text content of the message, allowing for formatting.',
      jsonSchemaExamples: [null],
    }),
  ),
  senders: Schema.Array(ChannelIntegrationParticipantSchema).annotate({
    description: 'An array of participants representing the senders of the message.',
    jsonSchemaExamples: [null],
  }),
  text: Schema.String.annotate({
    description: 'The plain text content of the message.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the message was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ChannelIntegrationMessageEgg = Schema.Schema.Type<
  typeof ChannelIntegrationMessageEggSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A paging cursor token for retrieving subsequent pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that can be used to retrieve the next page results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'A string token indicating the position before the current page in the pagination sequence.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that can be used to access the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const PublicChannelAccountSchema = Schema.Struct({
  active: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is currently active.',
    jsonSchemaExamples: [null],
  }),
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the channel account was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  authorized: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is authorized.',
    jsonSchemaExamples: [null],
  }),
  channelId: Schema.String.annotate({
    description:
      'The unique identifier for the channel to which this account belongs, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the channel account was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  id: Schema.String.annotate({
    description: 'The unique identifier for this channel account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  inboxId: Schema.String.annotate({
    description:
      'The unique identifier for the inbox associated with this channel account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the channel account, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelAccount = Schema.Schema.Type<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicChannelAccountSchema).annotate({
    description:
      'An array of PublicChannelAccount objects, each representing a public channel account with its details.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the total number of public channel accounts available.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicChannelAccount = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicChannelIntegrationChannelSchema = Schema.Struct({
  capabilities: Schema.Record(
    Schema.String,
    Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object detailing the capabilities of the channel, with additional properties as objects.',
    jsonSchemaExamples: [null],
  }),
  channelAccountConnectionRedirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL used to redirect for channel account connection.',
      jsonSchemaExamples: [null],
    }),
  ),
  channelDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the channel.',
      jsonSchemaExamples: [null],
    }),
  ),
  channelLogoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string representing the URL of the channel's logo.",
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the channel was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'A string that uniquely identifies the channel.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'A string representing the name of the channel.',
    jsonSchemaExamples: [null],
  }),
  webhookUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL to which webhook events will be sent.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelIntegrationChannel = Schema.Schema.Type<
  typeof PublicChannelIntegrationChannelSchema
>

export const CollectionResponseWithTotalPublicChannelIntegrationChannelSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicChannelIntegrationChannelSchema).annotate({
    description:
      'An array of public channel integration channels. Each item in the array is a PublicChannelIntegrationChannel object.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The total number of public channel integration channels available. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalPublicChannelIntegrationChannel = Schema.Schema.Type<
  typeof CollectionResponseWithTotalPublicChannelIntegrationChannelSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PublicChannelAccountEggSchema = Schema.Struct({
  authorized: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the channel account is authorized.',
    jsonSchemaExamples: [null],
  }),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  inboxId: Schema.String.annotate({
    description:
      'The unique identifier for the inbox associated with this channel account. It is a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the channel account. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelAccountEgg = Schema.Schema.Type<typeof PublicChannelAccountEggSchema>

export const PublicChannelAccountStagingTokenSchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the account.',
      jsonSchemaExamples: [null],
    }),
  ),
  accountToken: Schema.String.annotate({
    description: 'A string representing the unique token for the account.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the token was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  genericChannelId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the unique identifier of the generic channel.',
    jsonSchemaExamples: [null],
  }),
  inboxId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the inbox associated with the account.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the unique identifier of the user associated with the account.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelAccountStagingToken = Schema.Schema.Type<
  typeof PublicChannelAccountStagingTokenSchema
>

export const PublicChannelAccountStagingTokenUpdateRequestSchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the name of the account associated with the staging token.',
      jsonSchemaExamples: [null],
    }),
  ),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelAccountStagingTokenUpdateRequest = Schema.Schema.Type<
  typeof PublicChannelAccountStagingTokenUpdateRequestSchema
>

export const PublicChannelAccountUpdateRequestSchema = Schema.Struct({
  authorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the channel account is authorized.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the channel account.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelAccountUpdateRequest = Schema.Schema.Type<
  typeof PublicChannelAccountUpdateRequestSchema
>

export const PublicChannelIntegrationChannelCreateSchema = Schema.Struct({
  capabilities: Schema.Record(
    Schema.String,
    Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object that defines the capabilities of the channel, with additional properties as key-value pairs.',
    jsonSchemaExamples: [null],
  }),
  channelAccountConnectionRedirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the URL to which users will be redirected to connect their channel account.',
      jsonSchemaExamples: [null],
    }),
  ),
  channelDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the channel.',
      jsonSchemaExamples: [null],
    }),
  ),
  channelLogoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string representing the URL of the channel's logo.",
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'A string representing the name of the channel.',
    jsonSchemaExamples: [null],
  }),
  webhookUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL to which webhook events will be sent.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelIntegrationChannelCreate = Schema.Schema.Type<
  typeof PublicChannelIntegrationChannelCreateSchema
>

export const PublicChannelIntegrationChannelPatchSchema = Schema.Struct({
  capabilities: Schema.Record(
    Schema.String,
    Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
    jsonSchemaExamples: [null],
  }),
  channelAccountConnectionRedirectUrl: Schema.Struct({}).annotate({
    description: 'An object representing the URL used to redirect for channel account connection.',
    jsonSchemaExamples: [null],
  }),
  channelDescription: Schema.Struct({}).annotate({
    description: 'An object containing the description of the channel.',
    jsonSchemaExamples: [null],
  }),
  channelLogoUrl: Schema.Struct({}).annotate({
    description: "An object representing the URL of the channel's logo.",
    jsonSchemaExamples: [null],
  }),
  name: Schema.Struct({}).annotate({
    description: 'An object representing the name of the channel.',
    jsonSchemaExamples: [null],
  }),
  webhookUrl: Schema.Struct({}).annotate({
    description: 'An object representing the URL for the webhook associated with the channel.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelIntegrationChannelPatch = Schema.Schema.Type<
  typeof PublicChannelIntegrationChannelPatchSchema
>

export const PublicChannelIntegrationMessageUpdateRequestSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing an error message, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  statusType: Schema.Literals(['FAILED', 'READ', 'SENT']).annotate({
    description: 'Valid status are SENT, FAILED, and READ',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicChannelIntegrationMessageUpdateRequest = Schema.Schema.Type<
  typeof PublicChannelIntegrationMessageUpdateRequestSchema
>

export const PublicClientSchema = Schema.Struct({
  clientType: Schema.Literals(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN']).annotate({
    description:
      "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
    jsonSchemaExamples: [null],
  }),
  integrationAppId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The unique identifier for the integration application associated with this client. It is an integer value.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicClient = Schema.Schema.Type<typeof PublicClientSchema>

export const PublicContactSchema = Schema.Struct({
  contactProfile: ContactProfileSchema,
  type: Schema.Literal('CONTACT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTACT')))
    .annotate({
      description: "A string indicating the type of the component, which is 'CONTACT' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicContact = Schema.Schema.Type<typeof PublicContactSchema>

export const PublicFileSchema = Schema.Struct({
  fileId: Schema.String.annotate({
    description: 'A string representing the unique identifier for the file.',
    jsonSchemaExamples: [null],
  }),
  fileUsageType: Schema.Literals([
    'AUDIO',
    'IMAGE',
    'OTHER',
    'STICKER',
    'VOICE_RECORDING',
  ]).annotate({
    description:
      "A string specifying the usage type of the file, which can be 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', or 'OTHER'.",
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the name of the file.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('FILE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FILE')))
    .annotate({
      description: "A string indicating the type of the attachment, which is always 'FILE'.",
      jsonSchemaExamples: [null],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the URL where the file can be accessed.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicFile = Schema.Schema.Type<typeof PublicFileSchema>

export const PublicLocationSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the address of the location.',
      jsonSchemaExamples: [null],
    }),
  ),
  latitude: Schema.Number.annotate({
    description: 'A number representing the latitude of the location.',
    jsonSchemaExamples: [null],
  }),
  longitude: Schema.Number.annotate({
    description: 'A number representing the longitude of the location.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the location.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('LOCATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('LOCATION')))
    .annotate({
      description: "A string that specifies the type of the component, which is 'LOCATION'.",
      jsonSchemaExamples: [null],
    }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a URL associated with the location.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicLocation = Schema.Schema.Type<typeof PublicLocationSchema>

export const PublicUnsupportedContentSchema = Schema.Struct({
  type: Schema.Literal('UNSUPPORTED_CONTENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNSUPPORTED_CONTENT')))
    .annotate({
      description:
        "A string that specifies the type of unsupported content. The default and only valid value is 'UNSUPPORTED_CONTENT'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicUnsupportedContent = Schema.Schema.Type<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = Schema.Struct({
  fileId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'An integer representing the ID of an associated file, formatted as an int64.',
        jsonSchemaExamples: [null],
      }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the text content of the message header.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('MESSAGE_HEADER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MESSAGE_HEADER')))
    .annotate({
      description:
        "A string indicating the type of message header. The default and only valid value is 'MESSAGE_HEADER'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageHeader = Schema.Schema.Type<typeof PublicMessageHeaderSchema>

export const PublicQuickRepliesSchema = Schema.Struct({
  allowMultiSelect: Schema.Boolean.annotate({
    description: 'A boolean indicating whether multiple quick replies can be selected by the user.',
    jsonSchemaExamples: [null],
  }),
  allowUserInput: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
    jsonSchemaExamples: [null],
  }),
  quickReplies: Schema.Array(QuickReplySchema).annotate({
    description:
      'An array of QuickReply objects, each representing a single quick reply option available to the user.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('QUICK_REPLIES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('QUICK_REPLIES')))
    .annotate({
      description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicQuickReplies = Schema.Schema.Type<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = Schema.Struct({
  contentId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the content ID associated with the template. This is a 64-bit integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  crmObjectIds: Schema.Record(
    Schema.String,
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping CRM object types to their respective IDs, where each ID is a 64-bit integer.',
    jsonSchemaExamples: [null],
  }),
  mappedTemplateId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  parameters: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing key-value pairs of parameters used for template customization, where each value is a string.',
    jsonSchemaExamples: [null],
  }),
  rootMicId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the root message interaction context ID. This is a 64-bit integer.',
        jsonSchemaExamples: [null],
      }),
  ),
  type: Schema.Literal('WHATSAPP_TEMPLATE_METADATA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WHATSAPP_TEMPLATE_METADATA')))
    .annotate({
      description:
        "A string indicating the type of metadata, which is 'WHATSAPP_TEMPLATE_METADATA'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicWhatsAppTemplateMetadata = Schema.Schema.Type<
  typeof PublicWhatsAppTemplateMetadataSchema
>

export const PublicSocialMetadataAttachmentSchema = Schema.Struct({
  socialMetadata: SocialMetadataSchema,
  type: Schema.Literal('SOCIAL_MEDIA_METADATA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SOCIAL_MEDIA_METADATA')))
    .annotate({
      description: "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSocialMetadataAttachment = Schema.Schema.Type<
  typeof PublicSocialMetadataAttachmentSchema
>

export const PublicRecipientSchema = Schema.Struct({
  actorId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the unique identifier of the actor associated with the recipient.',
      jsonSchemaExamples: [null],
    }),
  ),
  deliveryIdentifier: PublicDeliveryIdentifierSchema,
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the recipient.',
      jsonSchemaExamples: [null],
    }),
  ),
  recipientField: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a specific field related to the recipient.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicRecipient = Schema.Schema.Type<typeof PublicRecipientSchema>

export const PublicSenderSchema = Schema.Struct({
  actorId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the sender, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  deliveryIdentifier: Schema.optionalKey(PublicDeliveryIdentifierSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the sender, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  senderField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string field associated with the sender, its specific use is not detailed in the spec.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSender = Schema.Schema.Type<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = Schema.Struct({
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string containing a human-readable description of the error that occurred during message delivery.',
      jsonSchemaExamples: [null],
    }),
  ),
  errorMessageTokens: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageFailureDetails = Schema.Schema.Type<
  typeof PublicMessageFailureDetailsSchema
>

export const PublicMessageStatusSchema = Schema.Struct({
  failureDetails: Schema.optionalKey(PublicMessageFailureDetailsSchema),
  statusType: Schema.Literals(['FAILED', 'READ', 'RECEIVED', 'SENT']).annotate({
    description:
      "The current status of the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMessageStatus = Schema.Schema.Type<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the message is archived.',
    jsonSchemaExamples: [null],
  }),
  attachments: Schema.Array(
    Schema.Union([
      PublicFileSchema,
      PublicLocationSchema,
      PublicContactSchema,
      PublicUnsupportedContentSchema,
      PublicMessageHeaderSchema,
      PublicQuickRepliesSchema,
      PublicWhatsAppTemplateMetadataSchema,
      PublicSocialMetadataAttachmentSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
    jsonSchemaExamples: [null],
  }),
  channelAccountId: Schema.String.annotate({
    description: 'The identifier of the channel account associated with the message.',
    jsonSchemaExamples: [null],
  }),
  channelId: Schema.String.annotate({
    description: 'The identifier of the channel through which the message was sent.',
    jsonSchemaExamples: [null],
  }),
  client: PublicClientSchema,
  conversationsThreadId: Schema.String.annotate({
    description: 'The identifier for the conversation thread to which this message belongs.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the message was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.String.annotate({
    description: 'The identifier of the user or system that created the message.',
    jsonSchemaExamples: [null],
  }),
  direction: Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
    description: "The direction of the message, either 'INCOMING' or 'OUTGOING'.",
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the message.',
    jsonSchemaExamples: [null],
  }),
  inReplyToId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the message to which this message is a reply, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  recipients: Schema.Array(PublicRecipientSchema).annotate({
    description: 'An array of recipients of the message, each containing recipient details.',
    jsonSchemaExamples: [null],
  }),
  richText: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rich text content of the message, if available.',
      jsonSchemaExamples: [null],
    }),
  ),
  senders: Schema.Array(PublicSenderSchema).annotate({
    description: 'An array of senders associated with the message, each containing sender details.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.optionalKey(PublicMessageStatusSchema),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subject of the message, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  text: Schema.String.annotate({
    description: 'The plain text content of the message.',
    jsonSchemaExamples: [null],
  }),
  truncationStatus: Schema.Literals([
    'NOT_TRUNCATED',
    'TRUNCATED',
    'TRUNCATED_TO_MOST_RECENT_REPLY',
  ]).annotate({
    description:
      "Indicates whether the message content is truncated. Valid values are 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', and 'TRUNCATED'.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('MESSAGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MESSAGE')))
    .annotate({
      description: "The type of the message, which is always 'MESSAGE'.",
      jsonSchemaExamples: [null],
    }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the message was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicConversationsMessage = Schema.Schema.Type<typeof PublicConversationsMessageSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'conversations.custom_channels.read': '',
        'conversations.custom_channels.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'conversations.custom_channels.read': { portal: ['public', 'private'], developer: false },
    'conversations.custom_channels.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getConversationsCustomChannels202609Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      defaultPageLength: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
  ),
})

export const postConversationsCustomChannels202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(PublicChannelIntegrationChannelCreateSchema),
  response: Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema),
})

export const getConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema),
})

export const deleteConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicChannelIntegrationChannelPatchSchema),
  response: Schema.toStandardSchemaV1(PublicChannelIntegrationChannelSchema),
})

export const patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountToken: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublicChannelAccountStagingTokenUpdateRequestSchema),
    response: Schema.toStandardSchemaV1(PublicChannelAccountStagingTokenSchema),
  })

export const getConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      defaultPageLength: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      deliveryIdentifierType: Schema.optionalKey(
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
              Schema.Literals([
                'HS_EMAIL_ADDRESS',
                'HS_PHONE_NUMBER',
                'HS_SHORT_CODE',
                'CHANNEL_SPECIFIC_OPAQUE_ID',
              ]).annotate({ jsonSchemaExamples: [null] }),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      deliveryIdentifierValue: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalPublicChannelAccountSchema),
})

export const postConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicChannelAccountEggSchema),
  response: Schema.toStandardSchemaV1(PublicChannelAccountSchema),
})

export const getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelAccountId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
        channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        archived: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    response: Schema.toStandardSchemaV1(PublicChannelAccountSchema),
  })

export const patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelAccountId: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
        channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublicChannelAccountUpdateRequestSchema),
    response: Schema.toStandardSchemaV1(PublicChannelAccountSchema),
  })

export const postConversationsCustomChannels202609ChannelIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelIntegrationMessageEggSchema),
  response: Schema.toStandardSchemaV1(PublicConversationsMessageSchema),
})

export const getConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicConversationsMessageSchema),
})

export const patchConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        channelId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
        messageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      }),
    ),
    json: Schema.toStandardSchemaV1(PublicChannelIntegrationMessageUpdateRequestSchema),
    response: Schema.toStandardSchemaV1(PublicConversationsMessageSchema),
  })
