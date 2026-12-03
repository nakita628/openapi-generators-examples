import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FileAttachmentSchema = type({
  fileId: type('string').describe('A string representing the unique identifier for the file.'),
  'fileUsageType?': type("'AUDIO' | 'IMAGE' | 'OTHER' | 'STICKER' | 'VOICE_RECORDING'").describe(
    "A string that specifies the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
  ),
  type: type("'FILE'").describe(
    "A string that indicates the type of attachment. The default value is 'FILE'.",
  ),
})

export type FileAttachment = typeof FileAttachmentSchema.infer

export const LocationAttachmentSchema = type({
  'address?': type('string').describe('A string representing the address of the location.'),
  latitude: type('number').describe('A number representing the latitude of the location.'),
  longitude: type('number').describe('A number representing the longitude of the location.'),
  'name?': type('string').describe('A string representing the name of the location.'),
  type: type("'LOCATION'").describe(
    "A string indicating the type of attachment, which is always 'LOCATION'.",
  ),
  'url?': type('string').describe('A string representing a URL associated with the location.'),
})

export type LocationAttachment = typeof LocationAttachmentSchema.infer

export const ContactAddressSchema = type({
  'city?': type('string').describe('The city where the contact is located. It is a string value.'),
  'country?': type('string').describe(
    'The country where the contact is located. It is a string value.',
  ),
  'countryCode?': type('string').describe(
    "The code representing the country of the contact's address. It is a string value.",
  ),
  'state?': type('string').describe(
    'The state where the contact is located. It is a string value.',
  ),
  'street?': type('string').describe('The street address of the contact. It is a string value.'),
  'type?': type("'HOME' | 'WORK'").describe(
    "The type of address, which can be either 'HOME' or 'WORK'.",
  ),
  'zip?': type('string').describe(
    "The postal code of the contact's address. It is a string value.",
  ),
})

export type ContactAddress = typeof ContactAddressSchema.infer

export const ContactEmailSchema = type({
  email: type('string').describe(
    'The actual email address of the contact, represented as a string.',
  ),
  'type?': type("'HOME' | 'WORK'").describe(
    "The type of email address, which can be either 'HOME' or 'WORK'.",
  ),
})

export type ContactEmail = typeof ContactEmailSchema.infer

export const ContactNameSchema = type({
  'firstName?': type('string').describe('A string representing the first name of the contact.'),
  'lastName?': type('string').describe('A string representing the last name of the contact.'),
  'middleName?': type('string').describe('A string representing the middle name of the contact.'),
  'prefix?': type('string').describe(
    "A string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
  ),
  'suffix?': type('string').describe(
    "A string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
  ),
})

export type ContactName = typeof ContactNameSchema.infer

export const ContactOrgSchema = type({
  'company?': type('string').describe(
    'The name of the company the contact is associated with. It is a string value.',
  ),
  'department?': type('string').describe(
    'The department within the company where the contact works. It is a string value.',
  ),
  'title?': type('string').describe(
    'The job title of the contact within their company. It is a string value.',
  ),
})

export type ContactOrg = typeof ContactOrgSchema.infer

export const ContactPhoneSchema = type({
  phone: type('string').describe(
    "The phone number associated with the contact. This is a string representing the contact's phone number.",
  ),
  'type?': type("'CELL' | 'HOME' | 'MAIN' | 'WORK'").describe(
    "The type of phone, which can be one of the following: 'CELL', 'MAIN', 'HOME', or 'WORK'.",
  ),
})

export type ContactPhone = typeof ContactPhoneSchema.infer

export const ContactUrlSchema = type({
  'type?': type("'HOME' | 'WORK'").describe(
    "The category of the URL, indicating its purpose. Valid values include 'HOME' and 'WORK'.",
  ),
  url: type('string').describe('The actual URL string associated with the contact.'),
})

export type ContactUrl = typeof ContactUrlSchema.infer

export const ContactProfileSchema = type({
  addresses: type(ContactAddressSchema)
    .array()
    .describe(
      'An array of addresses associated with the contact, where each address includes details such as type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
    ),
  emails: type(ContactEmailSchema)
    .array()
    .describe(
      'An array of email addresses for the contact, with each email having a type (e.g., HOME, WORK) and the email address itself.',
    ),
  'name?': ContactNameSchema,
  'org?': ContactOrgSchema,
  phones: type(ContactPhoneSchema)
    .array()
    .describe(
      'An array of phone numbers for the contact, with each phone number including a type (e.g., CELL, MAIN, HOME, WORK) and the phone number.',
    ),
  urls: type(ContactUrlSchema)
    .array()
    .describe(
      'An array of URLs related to the contact, where each URL includes a type (e.g., HOME, WORK) and the URL itself.',
    ),
})

export type ContactProfile = typeof ContactProfileSchema.infer

export const ContactAttachmentSchema = type({
  contactProfile: ContactProfileSchema,
  type: type("'CONTACT'").describe(
    "A string indicating the type of attachment. The default value is 'CONTACT'.",
  ),
})

export type ContactAttachment = typeof ContactAttachmentSchema.infer

export const UnsupportedContentAttachmentSchema = type({
  type: type("'UNSUPPORTED_CONTENT'").describe(
    "A string indicating the type of the attachment. The default value is 'UNSUPPORTED_CONTENT'.",
  ),
})

export type UnsupportedContentAttachment = typeof UnsupportedContentAttachmentSchema.infer

export const MessageHeaderAttachmentSchema = type({
  'fileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An optional integer representing the ID of an associated file, formatted as an int64.',
    ),
  'text?': type('string').describe(
    'An optional string containing text information for the message header.',
  ),
  type: type("'MESSAGE_HEADER'").describe(
    "A string representing the type of attachment, which is always 'MESSAGE_HEADER'.",
  ),
})

export type MessageHeaderAttachment = typeof MessageHeaderAttachmentSchema.infer

export const QuickReplySchema = type({
  'label?': type('string').describe(
    'The label displayed to the user for the quick reply option. It is a string.',
  ),
  value: type('string').describe(
    'The value associated with the quick reply, typically used as the response when the quick reply is selected. It is a string.',
  ),
  valueType: type("'TEXT' | 'URL'").describe(
    "The type of the value, indicating how the value should be interpreted. It is a string and can be either 'TEXT' or 'URL'.",
  ),
})

export type QuickReply = typeof QuickReplySchema.infer

export const QuickRepliesAttachmentSchema = type({
  quickReplies: type(QuickReplySchema)
    .array()
    .describe(
      'An array of QuickReply objects, each representing a predefined option that a user can select.',
    ),
  type: type("'QUICK_REPLIES'").describe(
    "A string indicating the type of attachment. The default value is 'QUICK_REPLIES'.",
  ),
})

export type QuickRepliesAttachment = typeof QuickRepliesAttachmentSchema.infer

export const SocialMetadataSchema = type({
  'description?': type('string').describe('A description of the media content.'),
  'id?': type('string').describe('The unique identifier for this media content.'),
  'mediaTitle?': type('string').describe('The title of the media content.'),
  mediaType: type(
    "'ARTICLE' | 'AUDIO' | 'CAROUSEL' | 'DOCUMENT' | 'GIF' | 'LINK' | 'NONE' | 'PHOTO' | 'POLL' | 'STORY' | 'VIDEO'",
  ).describe(
    "The type of media content, such as 'PHOTO', 'VIDEO', 'CAROUSEL', 'LINK', 'ARTICLE', 'GIF', 'DOCUMENT', 'POLL', 'NONE', 'STORY', or 'AUDIO'.",
  ),
  'mediaUrl?': type('string').describe('The URL where the media content is located.'),
  'mediaUrlString?': type('string').describe('A string representing the URL of the media content.'),
  'thumbnailUrl?': type('string').describe('The URL of the thumbnail image for the media content.'),
})

export type SocialMetadata = typeof SocialMetadataSchema.infer

export const SocialMetadataIntegrationAttachmentSchema = type({
  socialMetadata: SocialMetadataSchema,
  type: type("'SOCIAL_MEDIA_METADATA'").describe(
    "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
  ),
})

export type SocialMetadataIntegrationAttachment =
  typeof SocialMetadataIntegrationAttachmentSchema.infer

export const PreResolvedContactSchema = type({
  contactPropertiesLeadingToMatch: type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      "An array of strings indicating the properties that were used to match and identify the contact. Valid values include various contact attributes such as 'email', 'firstname', 'lastname', and many more.",
    ),
  contactVid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the contact, represented as an integer in int64 format.'),
})

export type PreResolvedContact = typeof PreResolvedContactSchema.infer

export const PreResolvedContactsSchema = type({
  contacts: type(PreResolvedContactSchema)
    .array()
    .describe(
      'An array of PreResolvedContact objects. Each object contains information about a contact that has been pre-resolved, including properties that led to the match. This array is required.',
    ),
})

export type PreResolvedContacts = typeof PreResolvedContactsSchema.infer

export const PublicDeliveryIdentifierSchema = type({
  type: type(
    "'CHANNEL_SPECIFIC_OPAQUE_ID' | 'HS_EMAIL_ADDRESS' | 'HS_PHONE_NUMBER' | 'HS_SHORT_CODE'",
  ).describe(
    "A string representing the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
  ),
  value: type('string').describe(
    'A string representing the value associated with the delivery identifier type.',
  ),
})

export type PublicDeliveryIdentifier = typeof PublicDeliveryIdentifierSchema.infer

export const ChannelIntegrationParticipantSchema = type({
  deliveryIdentifier: PublicDeliveryIdentifierSchema,
  'name?': type('string').describe(
    'The name of the participant. It is a string that can be used to identify the participant within the channel.',
  ),
  'senderActorId?': type('string').describe(
    'A string representing the unique identifier of the sender actor. This is used to distinguish the sender within the channel integration.',
  ),
})

export type ChannelIntegrationParticipant = typeof ChannelIntegrationParticipantSchema.infer

export const ChannelIntegrationMessageEggSchema = type({
  'associateWithContactId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the contact with which this message should be associated.'),
  attachments: type(
    type(
      type(
        type(
          type(
            type(type(FileAttachmentSchema).or(LocationAttachmentSchema)).or(
              ContactAttachmentSchema,
            ),
          ).or(UnsupportedContentAttachmentSchema),
        ).or(MessageHeaderAttachmentSchema),
      ).or(QuickRepliesAttachmentSchema),
    ).or(SocialMetadataIntegrationAttachmentSchema),
  )
    .array()
    .describe(
      'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
    ),
  channelAccountId: type('string').describe(
    'The ID of the channel account through which the message is sent.',
  ),
  'inReplyToId?': type('string').describe('The ID of the message this message is replying to.'),
  'integrationIdempotencyId?': type('string').describe(
    'A unique identifier to ensure idempotency of the message within the integration.',
  ),
  'integrationThreadId?': type('string').describe(
    'A unique identifier for the thread within the integration.',
  ),
  messageDirection: type("'INCOMING' | 'OUTGOING'").describe(
    "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
  ),
  'preResolvedContacts?': PreResolvedContactsSchema,
  recipients: type(ChannelIntegrationParticipantSchema)
    .array()
    .describe('An array of participants representing the recipients of the message.'),
  'richText?': type('string').describe(
    'The rich text content of the message, allowing for formatting.',
  ),
  senders: type(ChannelIntegrationParticipantSchema)
    .array()
    .describe('An array of participants representing the senders of the message.'),
  text: type('string').describe('The plain text content of the message.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the message was created, in ISO 8601 format.'),
})

export type ChannelIntegrationMessageEgg = typeof ChannelIntegrationMessageEggSchema.infer

export const NextPageSchema = type({
  after: type('string').describe('A paging cursor token for retrieving subsequent pages.'),
  'link?': type('string').describe('A URL that can be used to retrieve the next page results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string token indicating the position before the current page in the pagination sequence.',
  ),
  'link?': type('string').describe(
    'A URL string that can be used to access the previous page of results.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const PublicChannelAccountSchema = type({
  active: type('boolean').describe(
    'A boolean indicating whether the channel account is currently active.',
  ),
  archived: type('boolean').describe(
    'A boolean indicating whether the channel account is archived.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel account was archived, in ISO 8601 format.'),
  authorized: type('boolean').describe(
    'A boolean indicating whether the channel account is authorized.',
  ),
  channelId: type('string').describe(
    'The unique identifier for the channel to which this account belongs, represented as a string.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel account was created, in ISO 8601 format.'),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  id: type('string').describe(
    'The unique identifier for this channel account, represented as a string.',
  ),
  inboxId: type('string').describe(
    'The unique identifier for the inbox associated with this channel account, represented as a string.',
  ),
  name: type('string').describe('The name of the channel account, represented as a string.'),
})

export type PublicChannelAccount = typeof PublicChannelAccountSchema.infer

export const CollectionResponseWithTotalPublicChannelAccountSchema = type({
  'paging?': PagingSchema,
  results: type(PublicChannelAccountSchema)
    .array()
    .describe(
      'An array of PublicChannelAccount objects, each representing a public channel account with its details.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the total number of public channel accounts available.',
  ),
})

export type CollectionResponseWithTotalPublicChannelAccount =
  typeof CollectionResponseWithTotalPublicChannelAccountSchema.infer

export const PublicChannelIntegrationChannelSchema = type({
  capabilities: type({ '[string]': type({}) }).describe(
    'An object detailing the capabilities of the channel, with additional properties as objects.',
  ),
  'channelAccountConnectionRedirectUrl?': type('string').describe(
    'A string representing the URL used to redirect for channel account connection.',
  ),
  'channelDescription?': type('string').describe(
    'A string providing a description of the channel.',
  ),
  'channelLogoUrl?': type('string').describe(
    "A string representing the URL of the channel's logo.",
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the channel was created, in ISO 8601 format.'),
  id: type('string').describe('A string that uniquely identifies the channel.'),
  name: type('string').describe('A string representing the name of the channel.'),
  'webhookUrl?': type('string').describe(
    'A string representing the URL to which webhook events will be sent.',
  ),
})

export type PublicChannelIntegrationChannel = typeof PublicChannelIntegrationChannelSchema.infer

export const CollectionResponseWithTotalPublicChannelIntegrationChannelSchema = type({
  'paging?': PagingSchema,
  results: type(PublicChannelIntegrationChannelSchema)
    .array()
    .describe(
      'An array of public channel integration channels. Each item in the array is a PublicChannelIntegrationChannel object.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of public channel integration channels available. This is an integer value.',
  ),
})

export type CollectionResponseWithTotalPublicChannelIntegrationChannel =
  typeof CollectionResponseWithTotalPublicChannelIntegrationChannelSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicChannelAccountEggSchema = type({
  authorized: type('boolean').describe(
    'A boolean indicating whether the channel account is authorized.',
  ),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  inboxId: type('string').describe(
    'The unique identifier for the inbox associated with this channel account. It is a string.',
  ),
  name: type('string').describe('The name of the channel account. It is a string.'),
})

export type PublicChannelAccountEgg = typeof PublicChannelAccountEggSchema.infer

export const PublicChannelAccountStagingTokenSchema = type({
  'accountName?': type('string').describe('A string representing the name of the account.'),
  accountToken: type('string').describe('A string representing the unique token for the account.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the token was created, in ISO 8601 format.'),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  genericChannelId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the generic channel.',
  ),
  inboxId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the inbox associated with the account.',
  ),
  userId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier of the user associated with the account.',
  ),
})

export type PublicChannelAccountStagingToken = typeof PublicChannelAccountStagingTokenSchema.infer

export const PublicChannelAccountStagingTokenUpdateRequestSchema = type({
  'accountName?': type('string').describe(
    'A string representing the name of the account associated with the staging token.',
  ),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
})

export type PublicChannelAccountStagingTokenUpdateRequest =
  typeof PublicChannelAccountStagingTokenUpdateRequestSchema.infer

export const PublicChannelAccountUpdateRequestSchema = type({
  'authorized?': type('boolean').describe(
    'A boolean indicating whether the channel account is authorized.',
  ),
  'name?': type('string').describe('A string representing the name of the channel account.'),
})

export type PublicChannelAccountUpdateRequest = typeof PublicChannelAccountUpdateRequestSchema.infer

export const PublicChannelIntegrationChannelCreateSchema = type({
  capabilities: type({ '[string]': type({}) }).describe(
    'An object that defines the capabilities of the channel, with additional properties as key-value pairs.',
  ),
  'channelAccountConnectionRedirectUrl?': type('string').describe(
    'A string representing the URL to which users will be redirected to connect their channel account.',
  ),
  'channelDescription?': type('string').describe(
    'A string providing a description of the channel.',
  ),
  'channelLogoUrl?': type('string').describe(
    "A string representing the URL of the channel's logo.",
  ),
  name: type('string').describe('A string representing the name of the channel.'),
  'webhookUrl?': type('string').describe(
    'A string representing the URL to which webhook events will be sent.',
  ),
})

export type PublicChannelIntegrationChannelCreate =
  typeof PublicChannelIntegrationChannelCreateSchema.infer

export const PublicChannelIntegrationChannelPatchSchema = type({
  capabilities: type({ '[string]': type({}) }).describe(
    'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
  ),
  channelAccountConnectionRedirectUrl: type({}).describe(
    'An object representing the URL used to redirect for channel account connection.',
  ),
  channelDescription: type({}).describe('An object containing the description of the channel.'),
  channelLogoUrl: type({}).describe("An object representing the URL of the channel's logo."),
  name: type({}).describe('An object representing the name of the channel.'),
  webhookUrl: type({}).describe(
    'An object representing the URL for the webhook associated with the channel.',
  ),
})

export type PublicChannelIntegrationChannelPatch =
  typeof PublicChannelIntegrationChannelPatchSchema.infer

export const PublicChannelIntegrationMessageUpdateRequestSchema = type({
  'errorMessage?': type('string').describe('A string containing an error message, if applicable.'),
  statusType: type("'FAILED' | 'READ' | 'SENT'").describe(
    'Valid status are SENT, FAILED, and READ',
  ),
})

export type PublicChannelIntegrationMessageUpdateRequest =
  typeof PublicChannelIntegrationMessageUpdateRequestSchema.infer

export const PublicClientSchema = type({
  clientType: type("'HUBSPOT' | 'INTEGRATION' | 'SYSTEM' | 'UNKNOWN'").describe(
    "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
  ),
  'integrationAppId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The unique identifier for the integration application associated with this client. It is an integer value.',
  ),
})

export type PublicClient = typeof PublicClientSchema.infer

export const PublicContactSchema = type({
  contactProfile: ContactProfileSchema,
  type: type("'CONTACT'").describe(
    "A string indicating the type of the component, which is 'CONTACT' by default.",
  ),
})

export type PublicContact = typeof PublicContactSchema.infer

export const PublicFileSchema = type({
  fileId: type('string').describe('A string representing the unique identifier for the file.'),
  fileUsageType: type("'AUDIO' | 'IMAGE' | 'OTHER' | 'STICKER' | 'VOICE_RECORDING'").describe(
    "A string specifying the usage type of the file, which can be 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', or 'OTHER'.",
  ),
  'name?': type('string').describe('A string containing the name of the file.'),
  type: type("'FILE'").describe(
    "A string indicating the type of the attachment, which is always 'FILE'.",
  ),
  'url?': type('string').describe('A string containing the URL where the file can be accessed.'),
})

export type PublicFile = typeof PublicFileSchema.infer

export const PublicLocationSchema = type({
  'address?': type('string').describe('A string representing the address of the location.'),
  latitude: type('number').describe('A number representing the latitude of the location.'),
  longitude: type('number').describe('A number representing the longitude of the location.'),
  'name?': type('string').describe('A string representing the name of the location.'),
  type: type("'LOCATION'").describe(
    "A string that specifies the type of the component, which is 'LOCATION'.",
  ),
  'url?': type('string').describe('A string representing a URL associated with the location.'),
})

export type PublicLocation = typeof PublicLocationSchema.infer

export const PublicUnsupportedContentSchema = type({
  type: type("'UNSUPPORTED_CONTENT'").describe(
    "A string that specifies the type of unsupported content. The default and only valid value is 'UNSUPPORTED_CONTENT'.",
  ),
})

export type PublicUnsupportedContent = typeof PublicUnsupportedContentSchema.infer

export const PublicMessageHeaderSchema = type({
  'fileId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the ID of an associated file, formatted as an int64.'),
  'text?': type('string').describe('A string containing the text content of the message header.'),
  type: type("'MESSAGE_HEADER'").describe(
    "A string indicating the type of message header. The default and only valid value is 'MESSAGE_HEADER'.",
  ),
})

export type PublicMessageHeader = typeof PublicMessageHeaderSchema.infer

export const PublicQuickRepliesSchema = type({
  allowMultiSelect: type('boolean').describe(
    'A boolean indicating whether multiple quick replies can be selected by the user.',
  ),
  allowUserInput: type('boolean').describe(
    'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
  ),
  quickReplies: type(QuickReplySchema)
    .array()
    .describe(
      'An array of QuickReply objects, each representing a single quick reply option available to the user.',
    ),
  type: type("'QUICK_REPLIES'").describe(
    "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
  ),
})

export type PublicQuickReplies = typeof PublicQuickRepliesSchema.infer

export const PublicWhatsAppTemplateMetadataSchema = type({
  'contentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the content ID associated with the template. This is a 64-bit integer.',
    ),
  crmObjectIds: type({
    '[string]': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe(
    'An object mapping CRM object types to their respective IDs, where each ID is a 64-bit integer.',
  ),
  'mappedTemplateId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the ID of the mapped template. This is a 64-bit integer.'),
  parameters: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs of parameters used for template customization, where each value is a string.',
  ),
  'rootMicId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the root message interaction context ID. This is a 64-bit integer.',
    ),
  type: type("'WHATSAPP_TEMPLATE_METADATA'").describe(
    "A string indicating the type of metadata, which is 'WHATSAPP_TEMPLATE_METADATA'.",
  ),
})

export type PublicWhatsAppTemplateMetadata = typeof PublicWhatsAppTemplateMetadataSchema.infer

export const PublicSocialMetadataAttachmentSchema = type({
  socialMetadata: SocialMetadataSchema,
  type: type("'SOCIAL_MEDIA_METADATA'").describe(
    "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
  ),
})

export type PublicSocialMetadataAttachment = typeof PublicSocialMetadataAttachmentSchema.infer

export const PublicRecipientSchema = type({
  'actorId?': type('string').describe(
    'A string representing the unique identifier of the actor associated with the recipient.',
  ),
  deliveryIdentifier: PublicDeliveryIdentifierSchema,
  'name?': type('string').describe('A string representing the name of the recipient.'),
  'recipientField?': type('string').describe(
    'A string representing a specific field related to the recipient.',
  ),
})

export type PublicRecipient = typeof PublicRecipientSchema.infer

export const PublicSenderSchema = type({
  'actorId?': type('string').describe(
    'The unique identifier for the sender, represented as a string.',
  ),
  'deliveryIdentifier?': PublicDeliveryIdentifierSchema,
  'name?': type('string').describe('The name of the sender, represented as a string.'),
  'senderField?': type('string').describe(
    'A string field associated with the sender, its specific use is not detailed in the spec.',
  ),
})

export type PublicSender = typeof PublicSenderSchema.infer

export const PublicMessageFailureDetailsSchema = type({
  'errorMessage?': type('string').describe(
    'A string containing a human-readable description of the error that occurred during message delivery.',
  ),
  errorMessageTokens: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
  ),
})

export type PublicMessageFailureDetails = typeof PublicMessageFailureDetailsSchema.infer

export const PublicMessageStatusSchema = type({
  'failureDetails?': PublicMessageFailureDetailsSchema,
  statusType: type("'FAILED' | 'READ' | 'RECEIVED' | 'SENT'").describe(
    "The current status of the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
  ),
})

export type PublicMessageStatus = typeof PublicMessageStatusSchema.infer

export const PublicConversationsMessageSchema = type({
  archived: type('boolean').describe('A boolean indicating whether the message is archived.'),
  attachments: type(
    type(
      type(
        type(
          type(
            type(type(type(PublicFileSchema).or(PublicLocationSchema)).or(PublicContactSchema)).or(
              PublicUnsupportedContentSchema,
            ),
          ).or(PublicMessageHeaderSchema),
        ).or(PublicQuickRepliesSchema),
      ).or(PublicWhatsAppTemplateMetadataSchema),
    ).or(PublicSocialMetadataAttachmentSchema),
  )
    .array()
    .describe(
      'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
    ),
  channelAccountId: type('string').describe(
    'The identifier of the channel account associated with the message.',
  ),
  channelId: type('string').describe(
    'The identifier of the channel through which the message was sent.',
  ),
  client: PublicClientSchema,
  conversationsThreadId: type('string').describe(
    'The identifier for the conversation thread to which this message belongs.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the message was created, in ISO 8601 format.'),
  createdBy: type('string').describe(
    'The identifier of the user or system that created the message.',
  ),
  direction: type("'INCOMING' | 'OUTGOING'").describe(
    "The direction of the message, either 'INCOMING' or 'OUTGOING'.",
  ),
  id: type('string').describe('The unique identifier for the message.'),
  'inReplyToId?': type('string').describe(
    'The identifier of the message to which this message is a reply, if applicable.',
  ),
  recipients: type(PublicRecipientSchema)
    .array()
    .describe('An array of recipients of the message, each containing recipient details.'),
  'richText?': type('string').describe('The rich text content of the message, if available.'),
  senders: type(PublicSenderSchema)
    .array()
    .describe('An array of senders associated with the message, each containing sender details.'),
  'status?': PublicMessageStatusSchema,
  'subject?': type('string').describe('The subject of the message, if applicable.'),
  text: type('string').describe('The plain text content of the message.'),
  truncationStatus: type(
    "'NOT_TRUNCATED' | 'TRUNCATED' | 'TRUNCATED_TO_MOST_RECENT_REPLY'",
  ).describe(
    "Indicates whether the message content is truncated. Valid values are 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', and 'TRUNCATED'.",
  ),
  type: type("'MESSAGE'").describe("The type of the message, which is always 'MESSAGE'."),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the message was last updated, in ISO 8601 format.'),
})

export type PublicConversationsMessage = typeof PublicConversationsMessageSchema.infer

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
  query: {
    '~standard': type({
      'after?': 'string',
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': CollectionResponseWithTotalPublicChannelIntegrationChannelSchema['~standard'],
  },
})

export const postConversationsCustomChannels202609Handler = defineHandler({
  json: { '~standard': PublicChannelIntegrationChannelCreateSchema['~standard'] },
  response: { '~standard': PublicChannelIntegrationChannelSchema['~standard'] },
})

export const getConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PublicChannelIntegrationChannelSchema['~standard'] },
})

export const deleteConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': PublicChannelIntegrationChannelPatchSchema['~standard'] },
  response: { '~standard': PublicChannelIntegrationChannelSchema['~standard'] },
})

export const patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenHandler =
  defineHandler({
    param: {
      '~standard': type({
        accountToken: 'string',
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    json: { '~standard': PublicChannelAccountStagingTokenUpdateRequestSchema['~standard'] },
    response: { '~standard': PublicChannelAccountStagingTokenSchema['~standard'] },
  })

export const getConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'defaultPageLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'deliveryIdentifierType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'HS_EMAIL_ADDRESS' | 'HS_PHONE_NUMBER' | 'HS_SHORT_CODE' | 'CHANNEL_SPECIFIC_OPAQUE_ID'",
        ).array(),
      ),
      'deliveryIdentifierValue?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalPublicChannelAccountSchema['~standard'] },
})

export const postConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': PublicChannelAccountEggSchema['~standard'] },
  response: { '~standard': PublicChannelAccountSchema['~standard'] },
})

export const getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        channelAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    query: {
      '~standard': type({
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': PublicChannelAccountSchema['~standard'] },
  })

export const patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        channelAccountId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      })['~standard'],
    },
    json: { '~standard': PublicChannelAccountUpdateRequestSchema['~standard'] },
    response: { '~standard': PublicChannelAccountSchema['~standard'] },
  })

export const postConversationsCustomChannels202609ChannelIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': ChannelIntegrationMessageEggSchema['~standard'] },
  response: { '~standard': PublicConversationsMessageSchema['~standard'] },
})

export const getConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      channelId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      messageId: 'string',
    })['~standard'],
  },
  response: { '~standard': PublicConversationsMessageSchema['~standard'] },
})

export const patchConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        channelId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        messageId: 'string',
      })['~standard'],
    },
    json: { '~standard': PublicChannelIntegrationMessageUpdateRequestSchema['~standard'] },
    response: { '~standard': PublicConversationsMessageSchema['~standard'] },
  })
