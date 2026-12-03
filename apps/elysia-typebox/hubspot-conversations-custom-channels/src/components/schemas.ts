import { t } from 'elysia'

export const FileAttachmentSchema = t.Object(
  {
    fileId: t.String({
      example: null,
      description: 'A string representing the unique identifier for the file.',
    }),
    fileUsageType: t.Optional(
      t.UnionEnum(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING'], {
        example: null,
        description:
          "A string that specifies the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
        default: undefined,
      }),
    ),
    type: t.Literal('FILE', {
      example: null,
      description: "A string that indicates the type of attachment. The default value is 'FILE'.",
      default: 'FILE',
    }),
  },
  { example: null, title: 'FILE' },
)

export const LocationAttachmentSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the address of the location.',
      }),
    ),
    latitude: t.Number({
      example: null,
      description: 'A number representing the latitude of the location.',
    }),
    longitude: t.Number({
      example: null,
      description: 'A number representing the longitude of the location.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the location.' }),
    ),
    type: t.Literal('LOCATION', {
      example: null,
      description: "A string indicating the type of attachment, which is always 'LOCATION'.",
      default: 'LOCATION',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a URL associated with the location.',
      }),
    ),
  },
  { example: null, title: 'LOCATION' },
)

export const ContactAddressSchema = t.Object(
  {
    city: t.Optional(
      t.String({
        example: null,
        description: 'The city where the contact is located. It is a string value.',
      }),
    ),
    country: t.Optional(
      t.String({
        example: null,
        description: 'The country where the contact is located. It is a string value.',
      }),
    ),
    countryCode: t.Optional(
      t.String({
        example: null,
        description:
          "The code representing the country of the contact's address. It is a string value.",
      }),
    ),
    state: t.Optional(
      t.String({
        example: null,
        description: 'The state where the contact is located. It is a string value.',
      }),
    ),
    street: t.Optional(
      t.String({
        example: null,
        description: 'The street address of the contact. It is a string value.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], {
        example: null,
        description: "The type of address, which can be either 'HOME' or 'WORK'.",
        default: undefined,
      }),
    ),
    zip: t.Optional(
      t.String({
        example: null,
        description: "The postal code of the contact's address. It is a string value.",
      }),
    ),
  },
  { example: null },
)

export const ContactEmailSchema = t.Object(
  {
    email: t.String({
      example: null,
      description: 'The actual email address of the contact, represented as a string.',
    }),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], {
        example: null,
        description: "The type of email address, which can be either 'HOME' or 'WORK'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const ContactNameSchema = t.Object(
  {
    firstName: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the first name of the contact.',
      }),
    ),
    lastName: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the last name of the contact.',
      }),
    ),
    middleName: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the middle name of the contact.',
      }),
    ),
    prefix: t.Optional(
      t.String({
        example: null,
        description:
          "A string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
      }),
    ),
    suffix: t.Optional(
      t.String({
        example: null,
        description:
          "A string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
      }),
    ),
  },
  { example: null },
)

export const ContactOrgSchema = t.Object(
  {
    company: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the company the contact is associated with. It is a string value.',
      }),
    ),
    department: t.Optional(
      t.String({
        example: null,
        description:
          'The department within the company where the contact works. It is a string value.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: null,
        description: 'The job title of the contact within their company. It is a string value.',
      }),
    ),
  },
  { example: null },
)

export const ContactPhoneSchema = t.Object(
  {
    phone: t.String({
      example: null,
      description:
        "The phone number associated with the contact. This is a string representing the contact's phone number.",
    }),
    type: t.Optional(
      t.UnionEnum(['CELL', 'HOME', 'MAIN', 'WORK'], {
        example: null,
        description:
          "The type of phone, which can be one of the following: 'CELL', 'MAIN', 'HOME', or 'WORK'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const ContactUrlSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], {
        example: null,
        description:
          "The category of the URL, indicating its purpose. Valid values include 'HOME' and 'WORK'.",
        default: undefined,
      }),
    ),
    url: t.String({
      example: null,
      description: 'The actual URL string associated with the contact.',
    }),
  },
  { example: null },
)

export const ContactProfileSchema = t.Object(
  {
    addresses: t.Array(ContactAddressSchema, {
      example: null,
      description:
        'An array of addresses associated with the contact, where each address includes details such as type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
    }),
    emails: t.Array(ContactEmailSchema, {
      example: null,
      description:
        'An array of email addresses for the contact, with each email having a type (e.g., HOME, WORK) and the email address itself.',
    }),
    name: t.Optional(ContactNameSchema),
    org: t.Optional(ContactOrgSchema),
    phones: t.Array(ContactPhoneSchema, {
      example: null,
      description:
        'An array of phone numbers for the contact, with each phone number including a type (e.g., CELL, MAIN, HOME, WORK) and the phone number.',
    }),
    urls: t.Array(ContactUrlSchema, {
      example: null,
      description:
        'An array of URLs related to the contact, where each URL includes a type (e.g., HOME, WORK) and the URL itself.',
    }),
  },
  { example: null },
)

export const ContactAttachmentSchema = t.Object(
  {
    contactProfile: ContactProfileSchema,
    type: t.Literal('CONTACT', {
      example: null,
      description: "A string indicating the type of attachment. The default value is 'CONTACT'.",
      default: 'CONTACT',
    }),
  },
  { example: null, title: 'CONTACT' },
)

export const UnsupportedContentAttachmentSchema = t.Object(
  {
    type: t.Literal('UNSUPPORTED_CONTENT', {
      example: null,
      description:
        "A string indicating the type of the attachment. The default value is 'UNSUPPORTED_CONTENT'.",
      default: 'UNSUPPORTED_CONTENT',
    }),
  },
  { example: null, title: 'UNSUPPORTED_CONTENT' },
)

export const MessageHeaderAttachmentSchema = t.Object(
  {
    fileId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An optional integer representing the ID of an associated file, formatted as an int64.',
      }),
    ),
    text: t.Optional(
      t.String({
        example: null,
        description: 'An optional string containing text information for the message header.',
      }),
    ),
    type: t.Literal('MESSAGE_HEADER', {
      example: null,
      description:
        "A string representing the type of attachment, which is always 'MESSAGE_HEADER'.",
      default: 'MESSAGE_HEADER',
    }),
  },
  { example: null, title: 'MESSAGE_HEADER' },
)

export const QuickReplySchema = t.Object(
  {
    label: t.Optional(
      t.String({
        example: null,
        description: 'The label displayed to the user for the quick reply option. It is a string.',
      }),
    ),
    value: t.String({
      example: null,
      description:
        'The value associated with the quick reply, typically used as the response when the quick reply is selected. It is a string.',
    }),
    valueType: t.UnionEnum(['TEXT', 'URL'], {
      example: null,
      description:
        "The type of the value, indicating how the value should be interpreted. It is a string and can be either 'TEXT' or 'URL'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const QuickRepliesAttachmentSchema = t.Object(
  {
    quickReplies: t.Array(QuickReplySchema, {
      example: null,
      description:
        'An array of QuickReply objects, each representing a predefined option that a user can select.',
    }),
    type: t.Literal('QUICK_REPLIES', {
      example: null,
      description:
        "A string indicating the type of attachment. The default value is 'QUICK_REPLIES'.",
      default: 'QUICK_REPLIES',
    }),
  },
  { example: null, title: 'QUICK_REPLIES' },
)

export const SocialMetadataSchema = t.Object(
  {
    description: t.Optional(
      t.String({ example: null, description: 'A description of the media content.' }),
    ),
    id: t.Optional(
      t.String({ example: null, description: 'The unique identifier for this media content.' }),
    ),
    mediaTitle: t.Optional(
      t.String({ example: null, description: 'The title of the media content.' }),
    ),
    mediaType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description:
          "The type of media content, such as 'PHOTO', 'VIDEO', 'CAROUSEL', 'LINK', 'ARTICLE', 'GIF', 'DOCUMENT', 'POLL', 'NONE', 'STORY', or 'AUDIO'.",
        default: undefined,
      },
    ),
    mediaUrl: t.Optional(
      t.String({ example: null, description: 'The URL where the media content is located.' }),
    ),
    mediaUrlString: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL of the media content.',
      }),
    ),
    thumbnailUrl: t.Optional(
      t.String({
        example: null,
        description: 'The URL of the thumbnail image for the media content.',
      }),
    ),
  },
  { example: null },
)

export const SocialMetadataIntegrationAttachmentSchema = t.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: t.Literal('SOCIAL_MEDIA_METADATA', {
      example: null,
      description: "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
      default: 'SOCIAL_MEDIA_METADATA',
    }),
  },
  { example: null, title: 'SOCIAL_MEDIA_METADATA' },
)

export const PreResolvedContactSchema = t.Object(
  {
    contactPropertiesLeadingToMatch: t.Array(
      t.UnionEnum(
        [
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
        ],
        { example: null, default: undefined },
      ),
      {
        example: null,
        description:
          "An array of strings indicating the properties that were used to match and identify the contact. Valid values include various contact attributes such as 'email', 'firstname', 'lastname', and many more.",
      },
    ),
    contactVid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the contact, represented as an integer in int64 format.',
    }),
  },
  { example: null },
)

export const PreResolvedContactsSchema = t.Object(
  {
    contacts: t.Array(PreResolvedContactSchema, {
      example: null,
      description:
        'An array of PreResolvedContact objects. Each object contains information about a contact that has been pre-resolved, including properties that led to the match. This array is required.',
    }),
  },
  { example: null },
)

export const PublicDeliveryIdentifierSchema = t.Object(
  {
    type: t.UnionEnum(
      ['CHANNEL_SPECIFIC_OPAQUE_ID', 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE'],
      {
        example: null,
        description:
          "A string representing the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
        default: undefined,
      },
    ),
    value: t.String({
      example: null,
      description: 'A string representing the value associated with the delivery identifier type.',
    }),
  },
  { example: null },
)

export const ChannelIntegrationParticipantSchema = t.Object(
  {
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the participant. It is a string that can be used to identify the participant within the channel.',
      }),
    ),
    senderActorId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the sender actor. This is used to distinguish the sender within the channel integration.',
      }),
    ),
  },
  { example: null },
)

export const ChannelIntegrationMessageEggSchema = t.Object(
  {
    associateWithContactId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The ID of the contact with which this message should be associated.',
      }),
    ),
    attachments: t.Array(
      t.Union(
        [
          FileAttachmentSchema,
          LocationAttachmentSchema,
          ContactAttachmentSchema,
          UnsupportedContentAttachmentSchema,
          MessageHeaderAttachmentSchema,
          QuickRepliesAttachmentSchema,
          SocialMetadataIntegrationAttachmentSchema,
        ],
        { example: null },
      ),
      {
        example: null,
        description:
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
      },
    ),
    channelAccountId: t.String({
      example: null,
      description: 'The ID of the channel account through which the message is sent.',
    }),
    inReplyToId: t.Optional(
      t.String({
        example: null,
        description: 'The ID of the message this message is replying to.',
      }),
    ),
    integrationIdempotencyId: t.Optional(
      t.String({
        example: null,
        description:
          'A unique identifier to ensure idempotency of the message within the integration.',
      }),
    ),
    integrationThreadId: t.Optional(
      t.String({
        example: null,
        description: 'A unique identifier for the thread within the integration.',
      }),
    ),
    messageDirection: t.UnionEnum(['INCOMING', 'OUTGOING'], {
      example: null,
      description:
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      default: undefined,
    }),
    preResolvedContacts: t.Optional(PreResolvedContactsSchema),
    recipients: t.Array(ChannelIntegrationParticipantSchema, {
      example: null,
      description: 'An array of participants representing the recipients of the message.',
    }),
    richText: t.Optional(
      t.String({
        example: null,
        description: 'The rich text content of the message, allowing for formatting.',
      }),
    ),
    senders: t.Array(ChannelIntegrationParticipantSchema, {
      example: null,
      description: 'An array of participants representing the senders of the message.',
    }),
    text: t.String({ example: null, description: 'The plain text content of the message.' }),
    timestamp: t.Date({
      example: null,
      description: 'The date and time when the message was created, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A paging cursor token for retrieving subsequent pages.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL that can be used to retrieve the next page results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description:
        'A string token indicating the position before the current page in the pagination sequence.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that can be used to access the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const PublicChannelAccountSchema = t.Object(
  {
    active: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is currently active.',
    }),
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the channel account was archived, in ISO 8601 format.',
      }),
    ),
    authorized: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is authorized.',
    }),
    channelId: t.String({
      example: null,
      description:
        'The unique identifier for the channel to which this account belongs, represented as a string.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the channel account was created, in ISO 8601 format.',
    }),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    id: t.String({
      example: null,
      description: 'The unique identifier for this channel account, represented as a string.',
    }),
    inboxId: t.String({
      example: null,
      description:
        'The unique identifier for the inbox associated with this channel account, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the channel account, represented as a string.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicChannelAccountSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicChannelAccountSchema, {
      example: null,
      description:
        'An array of PublicChannelAccount objects, each representing a public channel account with its details.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the total number of public channel accounts available.',
    }),
  },
  { example: null },
)

export const PublicChannelIntegrationChannelSchema = t.Object(
  {
    capabilities: t.Record(t.String(), t.Object({}, { example: null }), {
      example: null,
      description:
        'An object detailing the capabilities of the channel, with additional properties as objects.',
    }),
    channelAccountConnectionRedirectUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the URL used to redirect for channel account connection.',
      }),
    ),
    channelDescription: t.Optional(
      t.String({ example: null, description: 'A string providing a description of the channel.' }),
    ),
    channelLogoUrl: t.Optional(
      t.String({
        example: null,
        description: "A string representing the URL of the channel's logo.",
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the channel was created, in ISO 8601 format.',
    }),
    id: t.String({ example: null, description: 'A string that uniquely identifies the channel.' }),
    name: t.String({
      example: null,
      description: 'A string representing the name of the channel.',
    }),
    webhookUrl: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL to which webhook events will be sent.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponseWithTotalPublicChannelIntegrationChannelSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicChannelIntegrationChannelSchema, {
      example: null,
      description:
        'An array of public channel integration channels. Each item in the array is a PublicChannelIntegrationChannel object.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The total number of public channel integration channels available. This is an integer value.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PublicChannelAccountEggSchema = t.Object(
  {
    authorized: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the channel account is authorized.',
    }),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    inboxId: t.String({
      example: null,
      description:
        'The unique identifier for the inbox associated with this channel account. It is a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the channel account. It is a string.',
    }),
  },
  { example: null },
)

export const PublicChannelAccountStagingTokenSchema = t.Object(
  {
    accountName: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the account.' }),
    ),
    accountToken: t.String({
      example: null,
      description: 'A string representing the unique token for the account.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the token was created, in ISO 8601 format.',
    }),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    genericChannelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier of the generic channel.',
    }),
    inboxId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the inbox associated with the account.',
    }),
    userId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the unique identifier of the user associated with the account.',
    }),
  },
  { example: null },
)

export const PublicChannelAccountStagingTokenUpdateRequestSchema = t.Object(
  {
    accountName: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the name of the account associated with the staging token.',
      }),
    ),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
  },
  { example: null },
)

export const PublicChannelAccountUpdateRequestSchema = t.Object(
  {
    authorized: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the channel account is authorized.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the name of the channel account.',
      }),
    ),
  },
  { example: null },
)

export const PublicChannelIntegrationChannelCreateSchema = t.Object(
  {
    capabilities: t.Record(t.String(), t.Object({}, { example: null }), {
      example: null,
      description:
        'An object that defines the capabilities of the channel, with additional properties as key-value pairs.',
    }),
    channelAccountConnectionRedirectUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the URL to which users will be redirected to connect their channel account.',
      }),
    ),
    channelDescription: t.Optional(
      t.String({ example: null, description: 'A string providing a description of the channel.' }),
    ),
    channelLogoUrl: t.Optional(
      t.String({
        example: null,
        description: "A string representing the URL of the channel's logo.",
      }),
    ),
    name: t.String({
      example: null,
      description: 'A string representing the name of the channel.',
    }),
    webhookUrl: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL to which webhook events will be sent.',
      }),
    ),
  },
  { example: null },
)

export const PublicChannelIntegrationChannelPatchSchema = t.Object(
  {
    capabilities: t.Record(t.String(), t.Object({}, { example: null }), {
      example: null,
      description:
        'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
    }),
    channelAccountConnectionRedirectUrl: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing the URL used to redirect for channel account connection.',
      },
    ),
    channelDescription: t.Object(
      {},
      { example: null, description: 'An object containing the description of the channel.' },
    ),
    channelLogoUrl: t.Object(
      {},
      { example: null, description: "An object representing the URL of the channel's logo." },
    ),
    name: t.Object(
      {},
      { example: null, description: 'An object representing the name of the channel.' },
    ),
    webhookUrl: t.Object(
      {},
      {
        example: null,
        description: 'An object representing the URL for the webhook associated with the channel.',
      },
    ),
  },
  { example: null },
)

export const PublicChannelIntegrationMessageUpdateRequestSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        example: null,
        description: 'A string containing an error message, if applicable.',
      }),
    ),
    statusType: t.UnionEnum(['FAILED', 'READ', 'SENT'], {
      example: null,
      description: 'Valid status are SENT, FAILED, and READ',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicClientSchema = t.Object(
  {
    clientType: t.UnionEnum(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN'], {
      example: null,
      description:
        "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
      default: undefined,
    }),
    integrationAppId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The unique identifier for the integration application associated with this client. It is an integer value.',
      }),
    ),
  },
  { example: null },
)

export const PublicContactSchema = t.Object(
  {
    contactProfile: ContactProfileSchema,
    type: t.Literal('CONTACT', {
      example: null,
      description: "A string indicating the type of the component, which is 'CONTACT' by default.",
      default: 'CONTACT',
    }),
  },
  { example: null, title: 'CONTACT' },
)

export const PublicFileSchema = t.Object(
  {
    fileId: t.String({
      example: null,
      description: 'A string representing the unique identifier for the file.',
    }),
    fileUsageType: t.UnionEnum(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING'], {
      example: null,
      description:
        "A string specifying the usage type of the file, which can be 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', or 'OTHER'.",
      default: undefined,
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string containing the name of the file.' }),
    ),
    type: t.Literal('FILE', {
      example: null,
      description: "A string indicating the type of the attachment, which is always 'FILE'.",
      default: 'FILE',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL where the file can be accessed.',
      }),
    ),
  },
  { example: null, title: 'FILE' },
)

export const PublicLocationSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the address of the location.',
      }),
    ),
    latitude: t.Number({
      example: null,
      description: 'A number representing the latitude of the location.',
    }),
    longitude: t.Number({
      example: null,
      description: 'A number representing the longitude of the location.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the location.' }),
    ),
    type: t.Literal('LOCATION', {
      example: null,
      description: "A string that specifies the type of the component, which is 'LOCATION'.",
      default: 'LOCATION',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a URL associated with the location.',
      }),
    ),
  },
  { example: null, title: 'LOCATION' },
)

export const PublicUnsupportedContentSchema = t.Object(
  {
    type: t.Literal('UNSUPPORTED_CONTENT', {
      example: null,
      description:
        "A string that specifies the type of unsupported content. The default and only valid value is 'UNSUPPORTED_CONTENT'.",
      default: 'UNSUPPORTED_CONTENT',
    }),
  },
  { example: null, title: 'UNSUPPORTED_CONTENT' },
)

export const PublicMessageHeaderSchema = t.Object(
  {
    fileId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer representing the ID of an associated file, formatted as an int64.',
      }),
    ),
    text: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the text content of the message header.',
      }),
    ),
    type: t.Literal('MESSAGE_HEADER', {
      example: null,
      description:
        "A string indicating the type of message header. The default and only valid value is 'MESSAGE_HEADER'.",
      default: 'MESSAGE_HEADER',
    }),
  },
  { example: null, title: 'MESSAGE_HEADER' },
)

export const PublicQuickRepliesSchema = t.Object(
  {
    allowMultiSelect: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether multiple quick replies can be selected by the user.',
    }),
    allowUserInput: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
    }),
    quickReplies: t.Array(QuickReplySchema, {
      example: null,
      description:
        'An array of QuickReply objects, each representing a single quick reply option available to the user.',
    }),
    type: t.Literal('QUICK_REPLIES', {
      example: null,
      description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
      default: 'QUICK_REPLIES',
    }),
  },
  { example: null, title: 'QUICK_REPLIES' },
)

export const PublicWhatsAppTemplateMetadataSchema = t.Object(
  {
    contentId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the content ID associated with the template. This is a 64-bit integer.',
      }),
    ),
    crmObjectIds: t.Record(
      t.String(),
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
      {
        example: null,
        description:
          'An object mapping CRM object types to their respective IDs, where each ID is a 64-bit integer.',
      },
    ),
    mappedTemplateId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
      }),
    ),
    parameters: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs of parameters used for template customization, where each value is a string.',
    }),
    rootMicId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the root message interaction context ID. This is a 64-bit integer.',
      }),
    ),
    type: t.Literal('WHATSAPP_TEMPLATE_METADATA', {
      example: null,
      description:
        "A string indicating the type of metadata, which is 'WHATSAPP_TEMPLATE_METADATA'.",
      default: 'WHATSAPP_TEMPLATE_METADATA',
    }),
  },
  { example: null, title: 'WHATSAPP_TEMPLATE_METADATA' },
)

export const PublicSocialMetadataAttachmentSchema = t.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: t.Literal('SOCIAL_MEDIA_METADATA', {
      example: null,
      description: "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
      default: 'SOCIAL_MEDIA_METADATA',
    }),
  },
  { example: null, title: 'SOCIAL_MEDIA_METADATA' },
)

export const PublicRecipientSchema = t.Object(
  {
    actorId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the actor associated with the recipient.',
      }),
    ),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: t.Optional(
      t.String({ example: null, description: 'A string representing the name of the recipient.' }),
    ),
    recipientField: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a specific field related to the recipient.',
      }),
    ),
  },
  { example: null },
)

export const PublicSenderSchema = t.Object(
  {
    actorId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the sender, represented as a string.',
      }),
    ),
    deliveryIdentifier: t.Optional(PublicDeliveryIdentifierSchema),
    name: t.Optional(
      t.String({ example: null, description: 'The name of the sender, represented as a string.' }),
    ),
    senderField: t.Optional(
      t.String({
        example: null,
        description:
          'A string field associated with the sender, its specific use is not detailed in the spec.',
      }),
    ),
  },
  { example: null },
)

export const PublicMessageFailureDetailsSchema = t.Object(
  {
    errorMessage: t.Optional(
      t.String({
        example: null,
        description:
          'A string containing a human-readable description of the error that occurred during message delivery.',
      }),
    ),
    errorMessageTokens: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
    }),
  },
  { example: null },
)

export const PublicMessageStatusSchema = t.Object(
  {
    failureDetails: t.Optional(PublicMessageFailureDetailsSchema),
    statusType: t.UnionEnum(['FAILED', 'READ', 'RECEIVED', 'SENT'], {
      example: null,
      description:
        "The current status of the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicConversationsMessageSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the message is archived.',
    }),
    attachments: t.Array(
      t.Union(
        [
          PublicFileSchema,
          PublicLocationSchema,
          PublicContactSchema,
          PublicUnsupportedContentSchema,
          PublicMessageHeaderSchema,
          PublicQuickRepliesSchema,
          PublicWhatsAppTemplateMetadataSchema,
          PublicSocialMetadataAttachmentSchema,
        ],
        { example: null },
      ),
      {
        example: null,
        description:
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
      },
    ),
    channelAccountId: t.String({
      example: null,
      description: 'The identifier of the channel account associated with the message.',
    }),
    channelId: t.String({
      example: null,
      description: 'The identifier of the channel through which the message was sent.',
    }),
    client: PublicClientSchema,
    conversationsThreadId: t.String({
      example: null,
      description: 'The identifier for the conversation thread to which this message belongs.',
    }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the message was created, in ISO 8601 format.',
    }),
    createdBy: t.String({
      example: null,
      description: 'The identifier of the user or system that created the message.',
    }),
    direction: t.UnionEnum(['INCOMING', 'OUTGOING'], {
      example: null,
      description: "The direction of the message, either 'INCOMING' or 'OUTGOING'.",
      default: undefined,
    }),
    id: t.String({ example: null, description: 'The unique identifier for the message.' }),
    inReplyToId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier of the message to which this message is a reply, if applicable.',
      }),
    ),
    recipients: t.Array(PublicRecipientSchema, {
      example: null,
      description: 'An array of recipients of the message, each containing recipient details.',
    }),
    richText: t.Optional(
      t.String({
        example: null,
        description: 'The rich text content of the message, if available.',
      }),
    ),
    senders: t.Array(PublicSenderSchema, {
      example: null,
      description:
        'An array of senders associated with the message, each containing sender details.',
    }),
    status: t.Optional(PublicMessageStatusSchema),
    subject: t.Optional(
      t.String({ example: null, description: 'The subject of the message, if applicable.' }),
    ),
    text: t.String({ example: null, description: 'The plain text content of the message.' }),
    truncationStatus: t.UnionEnum(
      ['NOT_TRUNCATED', 'TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY'],
      {
        example: null,
        description:
          "Indicates whether the message content is truncated. Valid values are 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', and 'TRUNCATED'.",
        default: undefined,
      },
    ),
    type: t.Literal('MESSAGE', {
      example: null,
      description: "The type of the message, which is always 'MESSAGE'.",
      default: 'MESSAGE',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the message was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)
