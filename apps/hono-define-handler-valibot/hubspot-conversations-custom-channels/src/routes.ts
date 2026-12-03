import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FileAttachmentSchema = v.pipe(
  v.object({
    fileId: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier for the file.'),
      v.metadata({ examples: [null] }),
    ),
    fileUsageType: v.optional(
      v.pipe(
        v.picklist(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING']),
        v.description(
          "A string that specifies the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('FILE'), 'FILE'),
      v.description("A string that indicates the type of attachment. The default value is 'FILE'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FileAttachment = v.InferOutput<typeof FileAttachmentSchema>

export const LocationAttachmentSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the address of the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    latitude: v.pipe(
      v.number(),
      v.description('A number representing the latitude of the location.'),
      v.metadata({ examples: [null] }),
    ),
    longitude: v.pipe(
      v.number(),
      v.description('A number representing the longitude of the location.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('LOCATION'), 'LOCATION'),
      v.description("A string indicating the type of attachment, which is always 'LOCATION'."),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing a URL associated with the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type LocationAttachment = v.InferOutput<typeof LocationAttachmentSchema>

export const ContactAddressSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(
        v.string(),
        v.description('The city where the contact is located. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country where the contact is located. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      countryCode: v.pipe(
        v.string(),
        v.description(
          "The code representing the country of the contact's address. It is a string value.",
        ),
        v.metadata({ examples: [null] }),
      ),
      state: v.pipe(
        v.string(),
        v.description('The state where the contact is located. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      street: v.pipe(
        v.string(),
        v.description('The street address of the contact. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.picklist(['HOME', 'WORK']),
        v.description("The type of address, which can be either 'HOME' or 'WORK'."),
        v.metadata({ examples: [null] }),
      ),
      zip: v.pipe(
        v.string(),
        v.description("The postal code of the contact's address. It is a string value."),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ContactAddress = v.InferOutput<typeof ContactAddressSchema>

export const ContactEmailSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('The actual email address of the contact, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['HOME', 'WORK']),
        v.description("The type of email address, which can be either 'HOME' or 'WORK'."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactEmail = v.InferOutput<typeof ContactEmailSchema>

export const ContactNameSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(
        v.string(),
        v.description('A string representing the first name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
      lastName: v.pipe(
        v.string(),
        v.description('A string representing the last name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
      middleName: v.pipe(
        v.string(),
        v.description('A string representing the middle name of the contact.'),
        v.metadata({ examples: [null] }),
      ),
      prefix: v.pipe(
        v.string(),
        v.description(
          "A string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      suffix: v.pipe(
        v.string(),
        v.description(
          "A string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const ContactOrgSchema = v.pipe(
  v.partial(
    v.object({
      company: v.pipe(
        v.string(),
        v.description(
          'The name of the company the contact is associated with. It is a string value.',
        ),
        v.metadata({ examples: [null] }),
      ),
      department: v.pipe(
        v.string(),
        v.description(
          'The department within the company where the contact works. It is a string value.',
        ),
        v.metadata({ examples: [null] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The job title of the contact within their company. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type ContactOrg = v.InferOutput<typeof ContactOrgSchema>

export const ContactPhoneSchema = v.pipe(
  v.object({
    phone: v.pipe(
      v.string(),
      v.description(
        "The phone number associated with the contact. This is a string representing the contact's phone number.",
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['CELL', 'HOME', 'MAIN', 'WORK']),
        v.description(
          "The type of phone, which can be one of the following: 'CELL', 'MAIN', 'HOME', or 'WORK'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactPhone = v.InferOutput<typeof ContactPhoneSchema>

export const ContactUrlSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        v.picklist(['HOME', 'WORK']),
        v.description(
          "The category of the URL, indicating its purpose. Valid values include 'HOME' and 'WORK'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('The actual URL string associated with the contact.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactUrl = v.InferOutput<typeof ContactUrlSchema>

export const ContactProfileSchema = v.pipe(
  v.object({
    addresses: v.pipe(
      v.array(ContactAddressSchema),
      v.description(
        'An array of addresses associated with the contact, where each address includes details such as type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
      ),
      v.metadata({ examples: [null] }),
    ),
    emails: v.pipe(
      v.array(ContactEmailSchema),
      v.description(
        'An array of email addresses for the contact, with each email having a type (e.g., HOME, WORK) and the email address itself.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(ContactNameSchema),
    org: v.optional(ContactOrgSchema),
    phones: v.pipe(
      v.array(ContactPhoneSchema),
      v.description(
        'An array of phone numbers for the contact, with each phone number including a type (e.g., CELL, MAIN, HOME, WORK) and the phone number.',
      ),
      v.metadata({ examples: [null] }),
    ),
    urls: v.pipe(
      v.array(ContactUrlSchema),
      v.description(
        'An array of URLs related to the contact, where each URL includes a type (e.g., HOME, WORK) and the URL itself.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactProfile = v.InferOutput<typeof ContactProfileSchema>

export const ContactAttachmentSchema = v.pipe(
  v.object({
    contactProfile: ContactProfileSchema,
    type: v.pipe(
      v.optional(v.literal('CONTACT'), 'CONTACT'),
      v.description("A string indicating the type of attachment. The default value is 'CONTACT'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContactAttachment = v.InferOutput<typeof ContactAttachmentSchema>

export const UnsupportedContentAttachmentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('UNSUPPORTED_CONTENT'), 'UNSUPPORTED_CONTENT'),
      v.description(
        "A string indicating the type of the attachment. The default value is 'UNSUPPORTED_CONTENT'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type UnsupportedContentAttachment = v.InferOutput<typeof UnsupportedContentAttachmentSchema>

export const MessageHeaderAttachmentSchema = v.pipe(
  v.object({
    fileId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An optional integer representing the ID of an associated file, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional string containing text information for the message header.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('MESSAGE_HEADER'), 'MESSAGE_HEADER'),
      v.description(
        "A string representing the type of attachment, which is always 'MESSAGE_HEADER'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MessageHeaderAttachment = v.InferOutput<typeof MessageHeaderAttachmentSchema>

export const QuickReplySchema = v.pipe(
  v.object({
    label: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The label displayed to the user for the quick reply option. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The value associated with the quick reply, typically used as the response when the quick reply is selected. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    valueType: v.pipe(
      v.picklist(['TEXT', 'URL']),
      v.description(
        "The type of the value, indicating how the value should be interpreted. It is a string and can be either 'TEXT' or 'URL'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type QuickReply = v.InferOutput<typeof QuickReplySchema>

export const QuickRepliesAttachmentSchema = v.pipe(
  v.object({
    quickReplies: v.pipe(
      v.array(QuickReplySchema),
      v.description(
        'An array of QuickReply objects, each representing a predefined option that a user can select.',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('QUICK_REPLIES'), 'QUICK_REPLIES'),
      v.description(
        "A string indicating the type of attachment. The default value is 'QUICK_REPLIES'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type QuickRepliesAttachment = v.InferOutput<typeof QuickRepliesAttachmentSchema>

export const SocialMetadataSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description of the media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier for this media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    mediaTitle: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    mediaType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The type of media content, such as 'PHOTO', 'VIDEO', 'CAROUSEL', 'LINK', 'ARTICLE', 'GIF', 'DOCUMENT', 'POLL', 'NONE', 'STORY', or 'AUDIO'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    mediaUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL where the media content is located.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    mediaUrlString: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL of the media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    thumbnailUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL of the thumbnail image for the media content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SocialMetadata = v.InferOutput<typeof SocialMetadataSchema>

export const SocialMetadataIntegrationAttachmentSchema = v.pipe(
  v.object({
    socialMetadata: SocialMetadataSchema,
    type: v.pipe(
      v.optional(v.literal('SOCIAL_MEDIA_METADATA'), 'SOCIAL_MEDIA_METADATA'),
      v.description(
        "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SocialMetadataIntegrationAttachment = v.InferOutput<
  typeof SocialMetadataIntegrationAttachmentSchema
>

export const PreResolvedContactSchema = v.pipe(
  v.object({
    contactPropertiesLeadingToMatch: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        "An array of strings indicating the properties that were used to match and identify the contact. Valid values include various contact attributes such as 'email', 'firstname', 'lastname', and many more.",
      ),
      v.metadata({ examples: [null] }),
    ),
    contactVid: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier for the contact, represented as an integer in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PreResolvedContact = v.InferOutput<typeof PreResolvedContactSchema>

export const PreResolvedContactsSchema = v.pipe(
  v.object({
    contacts: v.pipe(
      v.array(PreResolvedContactSchema),
      v.description(
        'An array of PreResolvedContact objects. Each object contains information about a contact that has been pre-resolved, including properties that led to the match. This array is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PreResolvedContacts = v.InferOutput<typeof PreResolvedContactsSchema>

export const PublicDeliveryIdentifierSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist([
        'CHANNEL_SPECIFIC_OPAQUE_ID',
        'HS_EMAIL_ADDRESS',
        'HS_PHONE_NUMBER',
        'HS_SHORT_CODE',
      ]),
      v.description(
        "A string representing the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'A string representing the value associated with the delivery identifier type.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicDeliveryIdentifier = v.InferOutput<typeof PublicDeliveryIdentifierSchema>

export const ChannelIntegrationParticipantSchema = v.pipe(
  v.object({
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the participant. It is a string that can be used to identify the participant within the channel.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    senderActorId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the sender actor. This is used to distinguish the sender within the channel integration.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ChannelIntegrationParticipant = v.InferOutput<
  typeof ChannelIntegrationParticipantSchema
>

export const ChannelIntegrationMessageEggSchema = v.pipe(
  v.object({
    associateWithContactId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ID of the contact with which this message should be associated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    attachments: v.pipe(
      v.array(
        v.pipe(
          v.union([
            FileAttachmentSchema,
            LocationAttachmentSchema,
            ContactAttachmentSchema,
            UnsupportedContentAttachmentSchema,
            MessageHeaderAttachmentSchema,
            QuickRepliesAttachmentSchema,
            SocialMetadataIntegrationAttachmentSchema,
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountId: v.pipe(
      v.string(),
      v.description('The ID of the channel account through which the message is sent.'),
      v.metadata({ examples: [null] }),
    ),
    inReplyToId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the message this message is replying to.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    integrationIdempotencyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A unique identifier to ensure idempotency of the message within the integration.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    integrationThreadId: v.optional(
      v.pipe(
        v.string(),
        v.description('A unique identifier for the thread within the integration.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    messageDirection: v.pipe(
      v.picklist(['INCOMING', 'OUTGOING']),
      v.description(
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    preResolvedContacts: v.optional(PreResolvedContactsSchema),
    recipients: v.pipe(
      v.array(ChannelIntegrationParticipantSchema),
      v.description('An array of participants representing the recipients of the message.'),
      v.metadata({ examples: [null] }),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description('The rich text content of the message, allowing for formatting.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    senders: v.pipe(
      v.array(ChannelIntegrationParticipantSchema),
      v.description('An array of participants representing the senders of the message.'),
      v.metadata({ examples: [null] }),
    ),
    text: v.pipe(
      v.string(),
      v.description('The plain text content of the message.'),
      v.metadata({ examples: [null] }),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the message was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ChannelIntegrationMessageEgg = v.InferOutput<typeof ChannelIntegrationMessageEggSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving subsequent pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that can be used to retrieve the next page results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description(
        'A string token indicating the position before the current page in the pagination sequence.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL string that can be used to access the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const PublicChannelAccountSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is currently active.'),
      v.metadata({ examples: [null] }),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the channel account was archived, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    authorized: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is authorized.'),
      v.metadata({ examples: [null] }),
    ),
    channelId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the channel to which this account belongs, represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the channel account was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this channel account, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    inboxId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the inbox associated with this channel account, represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the channel account, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelAccount = v.InferOutput<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicChannelAccountSchema),
      v.description(
        'An array of PublicChannelAccount objects, each representing a public channel account with its details.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the total number of public channel accounts available.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicChannelAccount = v.InferOutput<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicChannelIntegrationChannelSchema = v.pipe(
  v.object({
    capabilities: v.pipe(
      v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description(
        'An object detailing the capabilities of the channel, with additional properties as objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountConnectionRedirectUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the URL used to redirect for channel account connection.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    channelDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing a description of the channel.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    channelLogoUrl: v.optional(
      v.pipe(
        v.string(),
        v.description("A string representing the URL of the channel's logo."),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the channel was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string that uniquely identifies the channel.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A string representing the name of the channel.'),
      v.metadata({ examples: [null] }),
    ),
    webhookUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL to which webhook events will be sent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelIntegrationChannel = v.InferOutput<
  typeof PublicChannelIntegrationChannelSchema
>

export const CollectionResponseWithTotalPublicChannelIntegrationChannelSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(PublicChannelIntegrationChannelSchema),
      v.description(
        'An array of public channel integration channels. Each item in the array is a PublicChannelIntegrationChannel object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The total number of public channel integration channels available. This is an integer value.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalPublicChannelIntegrationChannel = v.InferOutput<
  typeof CollectionResponseWithTotalPublicChannelIntegrationChannelSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PublicChannelAccountEggSchema = v.pipe(
  v.object({
    authorized: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the channel account is authorized.'),
      v.metadata({ examples: [null] }),
    ),
    deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
    inboxId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the inbox associated with this channel account. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the channel account. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelAccountEgg = v.InferOutput<typeof PublicChannelAccountEggSchema>

export const PublicChannelAccountStagingTokenSchema = v.pipe(
  v.object({
    accountName: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the account.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    accountToken: v.pipe(
      v.string(),
      v.description('A string representing the unique token for the account.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the token was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    deliveryIdentifier: v.optional(PublicDeliveryIdentifierSchema),
    genericChannelId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the unique identifier of the generic channel.'),
      v.metadata({ examples: [null] }),
    ),
    inboxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the inbox associated with the account.',
      ),
      v.metadata({ examples: [null] }),
    ),
    userId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the unique identifier of the user associated with the account.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelAccountStagingToken = v.InferOutput<
  typeof PublicChannelAccountStagingTokenSchema
>

export const PublicChannelAccountStagingTokenUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      accountName: v.pipe(
        v.string(),
        v.description(
          'A string representing the name of the account associated with the staging token.',
        ),
        v.metadata({ examples: [null] }),
      ),
      deliveryIdentifier: PublicDeliveryIdentifierSchema,
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicChannelAccountStagingTokenUpdateRequest = v.InferOutput<
  typeof PublicChannelAccountStagingTokenUpdateRequestSchema
>

export const PublicChannelAccountUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      authorized: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the channel account is authorized.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A string representing the name of the channel account.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicChannelAccountUpdateRequest = v.InferOutput<
  typeof PublicChannelAccountUpdateRequestSchema
>

export const PublicChannelIntegrationChannelCreateSchema = v.pipe(
  v.object({
    capabilities: v.pipe(
      v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description(
        'An object that defines the capabilities of the channel, with additional properties as key-value pairs.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountConnectionRedirectUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the URL to which users will be redirected to connect their channel account.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    channelDescription: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing a description of the channel.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    channelLogoUrl: v.optional(
      v.pipe(
        v.string(),
        v.description("A string representing the URL of the channel's logo."),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A string representing the name of the channel.'),
      v.metadata({ examples: [null] }),
    ),
    webhookUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the URL to which webhook events will be sent.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelIntegrationChannelCreate = v.InferOutput<
  typeof PublicChannelIntegrationChannelCreateSchema
>

export const PublicChannelIntegrationChannelPatchSchema = v.pipe(
  v.object({
    capabilities: v.pipe(
      v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description(
        'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountConnectionRedirectUrl: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing the URL used to redirect for channel account connection.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelDescription: v.pipe(
      v.partial(v.object({})),
      v.description('An object containing the description of the channel.'),
      v.metadata({ examples: [null] }),
    ),
    channelLogoUrl: v.pipe(
      v.partial(v.object({})),
      v.description("An object representing the URL of the channel's logo."),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.partial(v.object({})),
      v.description('An object representing the name of the channel.'),
      v.metadata({ examples: [null] }),
    ),
    webhookUrl: v.pipe(
      v.partial(v.object({})),
      v.description('An object representing the URL for the webhook associated with the channel.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelIntegrationChannelPatch = v.InferOutput<
  typeof PublicChannelIntegrationChannelPatchSchema
>

export const PublicChannelIntegrationMessageUpdateRequestSchema = v.pipe(
  v.object({
    errorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing an error message, if applicable.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    statusType: v.pipe(
      v.picklist(['FAILED', 'READ', 'SENT']),
      v.description('Valid status are SENT, FAILED, and READ'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicChannelIntegrationMessageUpdateRequest = v.InferOutput<
  typeof PublicChannelIntegrationMessageUpdateRequestSchema
>

export const PublicClientSchema = v.pipe(
  v.object({
    clientType: v.pipe(
      v.picklist(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN']),
      v.description(
        "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    integrationAppId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The unique identifier for the integration application associated with this client. It is an integer value.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicClient = v.InferOutput<typeof PublicClientSchema>

export const PublicContactSchema = v.pipe(
  v.object({
    contactProfile: ContactProfileSchema,
    type: v.pipe(
      v.optional(v.literal('CONTACT'), 'CONTACT'),
      v.description(
        "A string indicating the type of the component, which is 'CONTACT' by default.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicContact = v.InferOutput<typeof PublicContactSchema>

export const PublicFileSchema = v.pipe(
  v.object({
    fileId: v.pipe(
      v.string(),
      v.description('A string representing the unique identifier for the file.'),
      v.metadata({ examples: [null] }),
    ),
    fileUsageType: v.pipe(
      v.picklist(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING']),
      v.description(
        "A string specifying the usage type of the file, which can be 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', or 'OTHER'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the name of the file.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('FILE'), 'FILE'),
      v.description("A string indicating the type of the attachment, which is always 'FILE'."),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the URL where the file can be accessed.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicFile = v.InferOutput<typeof PublicFileSchema>

export const PublicLocationSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the address of the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    latitude: v.pipe(
      v.number(),
      v.description('A number representing the latitude of the location.'),
      v.metadata({ examples: [null] }),
    ),
    longitude: v.pipe(
      v.number(),
      v.description('A number representing the longitude of the location.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('LOCATION'), 'LOCATION'),
      v.description("A string that specifies the type of the component, which is 'LOCATION'."),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing a URL associated with the location.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicLocation = v.InferOutput<typeof PublicLocationSchema>

export const PublicUnsupportedContentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('UNSUPPORTED_CONTENT'), 'UNSUPPORTED_CONTENT'),
      v.description(
        "A string that specifies the type of unsupported content. The default and only valid value is 'UNSUPPORTED_CONTENT'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicUnsupportedContent = v.InferOutput<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = v.pipe(
  v.object({
    fileId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the ID of an associated file, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('A string containing the text content of the message header.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('MESSAGE_HEADER'), 'MESSAGE_HEADER'),
      v.description(
        "A string indicating the type of message header. The default and only valid value is 'MESSAGE_HEADER'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicMessageHeader = v.InferOutput<typeof PublicMessageHeaderSchema>

export const PublicQuickRepliesSchema = v.pipe(
  v.object({
    allowMultiSelect: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether multiple quick replies can be selected by the user.',
      ),
      v.metadata({ examples: [null] }),
    ),
    allowUserInput: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
      ),
      v.metadata({ examples: [null] }),
    ),
    quickReplies: v.pipe(
      v.array(QuickReplySchema),
      v.description(
        'An array of QuickReply objects, each representing a single quick reply option available to the user.',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('QUICK_REPLIES'), 'QUICK_REPLIES'),
      v.description("A string indicating the type of the component, which is 'QUICK_REPLIES'."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicQuickReplies = v.InferOutput<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = v.pipe(
  v.object({
    contentId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the content ID associated with the template. This is a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    crmObjectIds: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object mapping CRM object types to their respective IDs, where each ID is a 64-bit integer.',
      ),
      v.metadata({ examples: [null] }),
    ),
    mappedTemplateId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    parameters: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs of parameters used for template customization, where each value is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    rootMicId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'An integer representing the root message interaction context ID. This is a 64-bit integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.optional(v.literal('WHATSAPP_TEMPLATE_METADATA'), 'WHATSAPP_TEMPLATE_METADATA'),
      v.description(
        "A string indicating the type of metadata, which is 'WHATSAPP_TEMPLATE_METADATA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicWhatsAppTemplateMetadata = v.InferOutput<
  typeof PublicWhatsAppTemplateMetadataSchema
>

export const PublicSocialMetadataAttachmentSchema = v.pipe(
  v.object({
    socialMetadata: SocialMetadataSchema,
    type: v.pipe(
      v.optional(v.literal('SOCIAL_MEDIA_METADATA'), 'SOCIAL_MEDIA_METADATA'),
      v.description(
        "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSocialMetadataAttachment = v.InferOutput<
  typeof PublicSocialMetadataAttachmentSchema
>

export const PublicRecipientSchema = v.pipe(
  v.object({
    actorId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the actor associated with the recipient.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing the name of the recipient.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    recipientField: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing a specific field related to the recipient.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicRecipient = v.InferOutput<typeof PublicRecipientSchema>

export const PublicSenderSchema = v.pipe(
  v.partial(
    v.object({
      actorId: v.pipe(
        v.string(),
        v.description('The unique identifier for the sender, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      deliveryIdentifier: PublicDeliveryIdentifierSchema,
      name: v.pipe(
        v.string(),
        v.description('The name of the sender, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      senderField: v.pipe(
        v.string(),
        v.description(
          'A string field associated with the sender, its specific use is not detailed in the spec.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicSender = v.InferOutput<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = v.pipe(
  v.object({
    errorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A string containing a human-readable description of the error that occurred during message delivery.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    errorMessageTokens: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicMessageFailureDetails = v.InferOutput<typeof PublicMessageFailureDetailsSchema>

export const PublicMessageStatusSchema = v.pipe(
  v.object({
    failureDetails: v.optional(PublicMessageFailureDetailsSchema),
    statusType: v.pipe(
      v.picklist(['FAILED', 'READ', 'RECEIVED', 'SENT']),
      v.description(
        "The current status of the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicMessageStatus = v.InferOutput<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the message is archived.'),
      v.metadata({ examples: [null] }),
    ),
    attachments: v.pipe(
      v.array(
        v.pipe(
          v.union([
            PublicFileSchema,
            PublicLocationSchema,
            PublicContactSchema,
            PublicUnsupportedContentSchema,
            PublicMessageHeaderSchema,
            PublicQuickRepliesSchema,
            PublicWhatsAppTemplateMetadataSchema,
            PublicSocialMetadataAttachmentSchema,
          ]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
      ),
      v.metadata({ examples: [null] }),
    ),
    channelAccountId: v.pipe(
      v.string(),
      v.description('The identifier of the channel account associated with the message.'),
      v.metadata({ examples: [null] }),
    ),
    channelId: v.pipe(
      v.string(),
      v.description('The identifier of the channel through which the message was sent.'),
      v.metadata({ examples: [null] }),
    ),
    client: PublicClientSchema,
    conversationsThreadId: v.pipe(
      v.string(),
      v.description('The identifier for the conversation thread to which this message belongs.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the message was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.pipe(
      v.string(),
      v.description('The identifier of the user or system that created the message.'),
      v.metadata({ examples: [null] }),
    ),
    direction: v.pipe(
      v.picklist(['INCOMING', 'OUTGOING']),
      v.description("The direction of the message, either 'INCOMING' or 'OUTGOING'."),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the message.'),
      v.metadata({ examples: [null] }),
    ),
    inReplyToId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier of the message to which this message is a reply, if applicable.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    recipients: v.pipe(
      v.array(PublicRecipientSchema),
      v.description('An array of recipients of the message, each containing recipient details.'),
      v.metadata({ examples: [null] }),
    ),
    richText: v.optional(
      v.pipe(
        v.string(),
        v.description('The rich text content of the message, if available.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    senders: v.pipe(
      v.array(PublicSenderSchema),
      v.description(
        'An array of senders associated with the message, each containing sender details.',
      ),
      v.metadata({ examples: [null] }),
    ),
    status: v.optional(PublicMessageStatusSchema),
    subject: v.optional(
      v.pipe(
        v.string(),
        v.description('The subject of the message, if applicable.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    text: v.pipe(
      v.string(),
      v.description('The plain text content of the message.'),
      v.metadata({ examples: [null] }),
    ),
    truncationStatus: v.pipe(
      v.picklist(['NOT_TRUNCATED', 'TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY']),
      v.description(
        "Indicates whether the message content is truncated. Valid values are 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', and 'TRUNCATED'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('MESSAGE'), 'MESSAGE'),
      v.description("The type of the message, which is always 'MESSAGE'."),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the message was last updated, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicConversationsMessage = v.InferOutput<typeof PublicConversationsMessageSchema>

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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      defaultPageLength: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
})

export const postConversationsCustomChannels202609Handler = defineHandler({
  json: PublicChannelIntegrationChannelCreateSchema,
  response: PublicChannelIntegrationChannelSchema,
})

export const getConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PublicChannelIntegrationChannelSchema,
})

export const deleteConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})

export const patchConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PublicChannelIntegrationChannelPatchSchema,
  response: PublicChannelIntegrationChannelSchema,
})

export const patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenHandler =
  defineHandler({
    param: v.object({
      accountToken: v.pipe(v.string(), v.metadata({ examples: [null] })),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    json: PublicChannelAccountStagingTokenUpdateRequestSchema,
    response: PublicChannelAccountStagingTokenSchema,
  })

export const getConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultPageLength: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      deliveryIdentifierType: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.picklist([
                'HS_EMAIL_ADDRESS',
                'HS_PHONE_NUMBER',
                'HS_SHORT_CODE',
                'CHANNEL_SPECIFIC_OPAQUE_ID',
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      deliveryIdentifierValue: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalPublicChannelAccountSchema,
})

export const postConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: PublicChannelAccountEggSchema,
  response: PublicChannelAccountSchema,
})

export const getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: v.object({
      channelAccountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    query: v.object({
      archived: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    response: PublicChannelAccountSchema,
  })

export const patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: v.object({
      channelAccountId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    json: PublicChannelAccountUpdateRequestSchema,
    response: PublicChannelAccountSchema,
  })

export const postConversationsCustomChannels202609ChannelIdMessagesHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: ChannelIntegrationMessageEggSchema,
  response: PublicConversationsMessageSchema,
})

export const getConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler = defineHandler({
  param: v.object({
    channelId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: PublicConversationsMessageSchema,
})

export const patchConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler =
  defineHandler({
    param: v.object({
      channelId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      messageId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    }),
    json: PublicChannelIntegrationMessageUpdateRequestSchema,
    response: PublicConversationsMessageSchema,
  })
