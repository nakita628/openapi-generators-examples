import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FileAttachmentSchema = z
  .object({
    fileId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the file.',
        examples: [null],
      }),
    fileUsageType: z
      .enum(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING'])
      .meta({
        description:
          "A string that specifies the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('FILE')
      .default('FILE')
      .meta({
        description: "A string that indicates the type of attachment. The default value is 'FILE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FileAttachment = z.infer<typeof FileAttachmentSchema>

export const LocationAttachmentSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'A string representing the address of the location.', examples: [null] })
      .exactOptional(),
    latitude: z
      .number()
      .meta({
        description: 'A number representing the latitude of the location.',
        examples: [null],
      }),
    longitude: z
      .number()
      .meta({
        description: 'A number representing the longitude of the location.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the location.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('LOCATION')
      .default('LOCATION')
      .meta({
        description: "A string indicating the type of attachment, which is always 'LOCATION'.",
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'A string representing a URL associated with the location.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type LocationAttachment = z.infer<typeof LocationAttachmentSchema>

export const ContactAddressSchema = z
  .object({
    city: z
      .string()
      .meta({
        description: 'The city where the contact is located. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country where the contact is located. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({
        description:
          "The code representing the country of the contact's address. It is a string value.",
        examples: [null],
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description: 'The state where the contact is located. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    street: z
      .string()
      .meta({
        description: 'The street address of the contact. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .enum(['HOME', 'WORK'])
      .meta({
        description: "The type of address, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
    zip: z
      .string()
      .meta({
        description: "The postal code of the contact's address. It is a string value.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactAddress = z.infer<typeof ContactAddressSchema>

export const ContactEmailSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'The actual email address of the contact, represented as a string.',
        examples: [null],
      }),
    type: z
      .enum(['HOME', 'WORK'])
      .meta({
        description: "The type of email address, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactEmail = z.infer<typeof ContactEmailSchema>

export const ContactNameSchema = z
  .object({
    firstName: z
      .string()
      .meta({
        description: 'A string representing the first name of the contact.',
        examples: [null],
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description: 'A string representing the last name of the contact.',
        examples: [null],
      })
      .exactOptional(),
    middleName: z
      .string()
      .meta({
        description: 'A string representing the middle name of the contact.',
        examples: [null],
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          "A string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
        examples: [null],
      })
      .exactOptional(),
    suffix: z
      .string()
      .meta({
        description:
          "A string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactName = z.infer<typeof ContactNameSchema>

export const ContactOrgSchema = z
  .object({
    company: z
      .string()
      .meta({
        description:
          'The name of the company the contact is associated with. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    department: z
      .string()
      .meta({
        description:
          'The department within the company where the contact works. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The job title of the contact within their company. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactOrg = z.infer<typeof ContactOrgSchema>

export const ContactPhoneSchema = z
  .object({
    phone: z
      .string()
      .meta({
        description:
          "The phone number associated with the contact. This is a string representing the contact's phone number.",
        examples: [null],
      }),
    type: z
      .enum(['CELL', 'HOME', 'MAIN', 'WORK'])
      .meta({
        description:
          "The type of phone, which can be one of the following: 'CELL', 'MAIN', 'HOME', or 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ContactPhone = z.infer<typeof ContactPhoneSchema>

export const ContactUrlSchema = z
  .object({
    type: z
      .enum(['HOME', 'WORK'])
      .meta({
        description:
          "The category of the URL, indicating its purpose. Valid values include 'HOME' and 'WORK'.",
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The actual URL string associated with the contact.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContactUrl = z.infer<typeof ContactUrlSchema>

export const ContactProfileSchema = z
  .object({
    addresses: z
      .array(ContactAddressSchema)
      .meta({
        description:
          'An array of addresses associated with the contact, where each address includes details such as type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
        examples: [null],
      }),
    emails: z
      .array(ContactEmailSchema)
      .meta({
        description:
          'An array of email addresses for the contact, with each email having a type (e.g., HOME, WORK) and the email address itself.',
        examples: [null],
      }),
    name: ContactNameSchema.exactOptional(),
    org: ContactOrgSchema.exactOptional(),
    phones: z
      .array(ContactPhoneSchema)
      .meta({
        description:
          'An array of phone numbers for the contact, with each phone number including a type (e.g., CELL, MAIN, HOME, WORK) and the phone number.',
        examples: [null],
      }),
    urls: z
      .array(ContactUrlSchema)
      .meta({
        description:
          'An array of URLs related to the contact, where each URL includes a type (e.g., HOME, WORK) and the URL itself.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContactProfile = z.infer<typeof ContactProfileSchema>

export const ContactAttachmentSchema = z
  .object({
    contactProfile: ContactProfileSchema,
    type: z
      .literal('CONTACT')
      .default('CONTACT')
      .meta({
        description: "A string indicating the type of attachment. The default value is 'CONTACT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContactAttachment = z.infer<typeof ContactAttachmentSchema>

export const UnsupportedContentAttachmentSchema = z
  .object({
    type: z
      .literal('UNSUPPORTED_CONTENT')
      .default('UNSUPPORTED_CONTENT')
      .meta({
        description:
          "A string indicating the type of the attachment. The default value is 'UNSUPPORTED_CONTENT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UnsupportedContentAttachment = z.infer<typeof UnsupportedContentAttachmentSchema>

export const MessageHeaderAttachmentSchema = z
  .object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An optional integer representing the ID of an associated file, formatted as an int64.',
        examples: [null],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'An optional string containing text information for the message header.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('MESSAGE_HEADER')
      .default('MESSAGE_HEADER')
      .meta({
        description:
          "A string representing the type of attachment, which is always 'MESSAGE_HEADER'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MessageHeaderAttachment = z.infer<typeof MessageHeaderAttachmentSchema>

export const QuickReplySchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'The label displayed to the user for the quick reply option. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value associated with the quick reply, typically used as the response when the quick reply is selected. It is a string.',
        examples: [null],
      }),
    valueType: z
      .enum(['TEXT', 'URL'])
      .meta({
        description:
          "The type of the value, indicating how the value should be interpreted. It is a string and can be either 'TEXT' or 'URL'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type QuickReply = z.infer<typeof QuickReplySchema>

export const QuickRepliesAttachmentSchema = z
  .object({
    quickReplies: z
      .array(QuickReplySchema)
      .meta({
        description:
          'An array of QuickReply objects, each representing a predefined option that a user can select.',
        examples: [null],
      }),
    type: z
      .literal('QUICK_REPLIES')
      .default('QUICK_REPLIES')
      .meta({
        description:
          "A string indicating the type of attachment. The default value is 'QUICK_REPLIES'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type QuickRepliesAttachment = z.infer<typeof QuickRepliesAttachmentSchema>

export const SocialMetadataSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'A description of the media content.', examples: [null] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this media content.', examples: [null] })
      .exactOptional(),
    mediaTitle: z
      .string()
      .meta({ description: 'The title of the media content.', examples: [null] })
      .exactOptional(),
    mediaType: z
      .enum([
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
      ])
      .meta({
        description:
          "The type of media content, such as 'PHOTO', 'VIDEO', 'CAROUSEL', 'LINK', 'ARTICLE', 'GIF', 'DOCUMENT', 'POLL', 'NONE', 'STORY', or 'AUDIO'.",
        examples: [null],
      }),
    mediaUrl: z
      .string()
      .meta({ description: 'The URL where the media content is located.', examples: [null] })
      .exactOptional(),
    mediaUrlString: z
      .string()
      .meta({
        description: 'A string representing the URL of the media content.',
        examples: [null],
      })
      .exactOptional(),
    thumbnailUrl: z
      .string()
      .meta({
        description: 'The URL of the thumbnail image for the media content.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SocialMetadata = z.infer<typeof SocialMetadataSchema>

export const SocialMetadataIntegrationAttachmentSchema = z
  .object({
    socialMetadata: SocialMetadataSchema,
    type: z
      .literal('SOCIAL_MEDIA_METADATA')
      .default('SOCIAL_MEDIA_METADATA')
      .meta({
        description:
          "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type SocialMetadataIntegrationAttachment = z.infer<
  typeof SocialMetadataIntegrationAttachmentSchema
>

export const PreResolvedContactSchema = z
  .object({
    contactPropertiesLeadingToMatch: z
      .array(
        z
          .enum([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of strings indicating the properties that were used to match and identify the contact. Valid values include various contact attributes such as 'email', 'firstname', 'lastname', and many more.",
        examples: [null],
      }),
    contactVid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the contact, represented as an integer in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PreResolvedContact = z.infer<typeof PreResolvedContactSchema>

export const PreResolvedContactsSchema = z
  .object({
    contacts: z
      .array(PreResolvedContactSchema)
      .meta({
        description:
          'An array of PreResolvedContact objects. Each object contains information about a contact that has been pre-resolved, including properties that led to the match. This array is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PreResolvedContacts = z.infer<typeof PreResolvedContactsSchema>

export const PublicDeliveryIdentifierSchema = z
  .object({
    type: z
      .enum(['CHANNEL_SPECIFIC_OPAQUE_ID', 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE'])
      .meta({
        description:
          "A string representing the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'A string representing the value associated with the delivery identifier type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicDeliveryIdentifier = z.infer<typeof PublicDeliveryIdentifierSchema>

export const ChannelIntegrationParticipantSchema = z
  .object({
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: z
      .string()
      .meta({
        description:
          'The name of the participant. It is a string that can be used to identify the participant within the channel.',
        examples: [null],
      })
      .exactOptional(),
    senderActorId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the sender actor. This is used to distinguish the sender within the channel integration.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ChannelIntegrationParticipant = z.infer<typeof ChannelIntegrationParticipantSchema>

export const ChannelIntegrationMessageEggSchema = z
  .object({
    associateWithContactId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the contact with which this message should be associated.',
        examples: [null],
      })
      .exactOptional(),
    attachments: z
      .array(
        z
          .xor([
            FileAttachmentSchema,
            LocationAttachmentSchema,
            ContactAttachmentSchema,
            UnsupportedContentAttachmentSchema,
            MessageHeaderAttachmentSchema,
            QuickRepliesAttachmentSchema,
            SocialMetadataIntegrationAttachmentSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
        examples: [null],
      }),
    channelAccountId: z
      .string()
      .meta({
        description: 'The ID of the channel account through which the message is sent.',
        examples: [null],
      }),
    inReplyToId: z
      .string()
      .meta({ description: 'The ID of the message this message is replying to.', examples: [null] })
      .exactOptional(),
    integrationIdempotencyId: z
      .string()
      .meta({
        description:
          'A unique identifier to ensure idempotency of the message within the integration.',
        examples: [null],
      })
      .exactOptional(),
    integrationThreadId: z
      .string()
      .meta({
        description: 'A unique identifier for the thread within the integration.',
        examples: [null],
      })
      .exactOptional(),
    messageDirection: z
      .enum(['INCOMING', 'OUTGOING'])
      .meta({
        description:
          "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
        examples: [null],
      }),
    preResolvedContacts: PreResolvedContactsSchema.exactOptional(),
    recipients: z
      .array(ChannelIntegrationParticipantSchema)
      .meta({
        description: 'An array of participants representing the recipients of the message.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description: 'The rich text content of the message, allowing for formatting.',
        examples: [null],
      })
      .exactOptional(),
    senders: z
      .array(ChannelIntegrationParticipantSchema)
      .meta({
        description: 'An array of participants representing the senders of the message.',
        examples: [null],
      }),
    text: z
      .string()
      .meta({ description: 'The plain text content of the message.', examples: [null] }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the message was created, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ChannelIntegrationMessageEgg = z.infer<typeof ChannelIntegrationMessageEggSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A paging cursor token for retrieving subsequent pages.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL that can be used to retrieve the next page results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string token indicating the position before the current page in the pagination sequence.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that can be used to access the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const PublicChannelAccountSchema = z
  .object({
    active: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is currently active.',
        examples: [null],
      }),
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel account was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    authorized: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is authorized.',
        examples: [null],
      }),
    channelId: z
      .string()
      .meta({
        description:
          'The unique identifier for the channel to which this account belongs, represented as a string.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel account was created, in ISO 8601 format.',
        examples: [null],
      }),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this channel account, represented as a string.',
        examples: [null],
      }),
    inboxId: z
      .string()
      .meta({
        description:
          'The unique identifier for the inbox associated with this channel account, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the channel account, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicChannelAccount = z.infer<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicChannelAccountSchema)
      .meta({
        description:
          'An array of PublicChannelAccount objects, each representing a public channel account with its details.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'An integer representing the total number of public channel accounts available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicChannelAccount = z.infer<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicChannelIntegrationChannelSchema = z
  .object({
    capabilities: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object detailing the capabilities of the channel, with additional properties as objects.',
        examples: [null],
      }),
    channelAccountConnectionRedirectUrl: z
      .string()
      .meta({
        description:
          'A string representing the URL used to redirect for channel account connection.',
        examples: [null],
      })
      .exactOptional(),
    channelDescription: z
      .string()
      .meta({ description: 'A string providing a description of the channel.', examples: [null] })
      .exactOptional(),
    channelLogoUrl: z
      .string()
      .meta({
        description: "A string representing the URL of the channel's logo.",
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the channel was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'A string that uniquely identifies the channel.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the channel.', examples: [null] }),
    webhookUrl: z
      .string()
      .meta({
        description: 'A string representing the URL to which webhook events will be sent.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicChannelIntegrationChannel = z.infer<typeof PublicChannelIntegrationChannelSchema>

export const CollectionResponseWithTotalPublicChannelIntegrationChannelSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicChannelIntegrationChannelSchema)
      .meta({
        description:
          'An array of public channel integration channels. Each item in the array is a PublicChannelIntegrationChannel object.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'The total number of public channel integration channels available. This is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalPublicChannelIntegrationChannel = z.infer<
  typeof CollectionResponseWithTotalPublicChannelIntegrationChannelSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const PublicChannelAccountEggSchema = z
  .object({
    authorized: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is authorized.',
        examples: [null],
      }),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    inboxId: z
      .string()
      .meta({
        description:
          'The unique identifier for the inbox associated with this channel account. It is a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the channel account. It is a string.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicChannelAccountEgg = z.infer<typeof PublicChannelAccountEggSchema>

export const PublicChannelAccountStagingTokenSchema = z
  .object({
    accountName: z
      .string()
      .meta({ description: 'A string representing the name of the account.', examples: [null] })
      .exactOptional(),
    accountToken: z
      .string()
      .meta({
        description: 'A string representing the unique token for the account.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the token was created, in ISO 8601 format.',
        examples: [null],
      }),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    genericChannelId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier of the generic channel.',
        examples: [null],
      }),
    inboxId: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the inbox associated with the account.',
        examples: [null],
      }),
    userId: z
      .int32()
      .meta({
        description:
          'An integer representing the unique identifier of the user associated with the account.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicChannelAccountStagingToken = z.infer<
  typeof PublicChannelAccountStagingTokenSchema
>

export const PublicChannelAccountStagingTokenUpdateRequestSchema = z
  .object({
    accountName: z
      .string()
      .meta({
        description:
          'A string representing the name of the account associated with the staging token.',
        examples: [null],
      })
      .exactOptional(),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicChannelAccountStagingTokenUpdateRequest = z.infer<
  typeof PublicChannelAccountStagingTokenUpdateRequestSchema
>

export const PublicChannelAccountUpdateRequestSchema = z
  .object({
    authorized: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the channel account is authorized.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'A string representing the name of the channel account.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicChannelAccountUpdateRequest = z.infer<
  typeof PublicChannelAccountUpdateRequestSchema
>

export const PublicChannelIntegrationChannelCreateSchema = z
  .object({
    capabilities: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object that defines the capabilities of the channel, with additional properties as key-value pairs.',
        examples: [null],
      }),
    channelAccountConnectionRedirectUrl: z
      .string()
      .meta({
        description:
          'A string representing the URL to which users will be redirected to connect their channel account.',
        examples: [null],
      })
      .exactOptional(),
    channelDescription: z
      .string()
      .meta({ description: 'A string providing a description of the channel.', examples: [null] })
      .exactOptional(),
    channelLogoUrl: z
      .string()
      .meta({
        description: "A string representing the URL of the channel's logo.",
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the channel.', examples: [null] }),
    webhookUrl: z
      .string()
      .meta({
        description: 'A string representing the URL to which webhook events will be sent.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicChannelIntegrationChannelCreate = z.infer<
  typeof PublicChannelIntegrationChannelCreateSchema
>

export const PublicChannelIntegrationChannelPatchSchema = z
  .object({
    capabilities: z
      .record(z.string(), z.object({}).meta({ examples: [null] }))
      .meta({
        description:
          'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
        examples: [null],
      }),
    channelAccountConnectionRedirectUrl: z
      .object({})
      .meta({
        description:
          'An object representing the URL used to redirect for channel account connection.',
        examples: [null],
      }),
    channelDescription: z
      .object({})
      .meta({
        description: 'An object containing the description of the channel.',
        examples: [null],
      }),
    channelLogoUrl: z
      .object({})
      .meta({
        description: "An object representing the URL of the channel's logo.",
        examples: [null],
      }),
    name: z
      .object({})
      .meta({ description: 'An object representing the name of the channel.', examples: [null] }),
    webhookUrl: z
      .object({})
      .meta({
        description: 'An object representing the URL for the webhook associated with the channel.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicChannelIntegrationChannelPatch = z.infer<
  typeof PublicChannelIntegrationChannelPatchSchema
>

export const PublicChannelIntegrationMessageUpdateRequestSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description: 'A string containing an error message, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    statusType: z
      .enum(['FAILED', 'READ', 'SENT'])
      .meta({ description: 'Valid status are SENT, FAILED, and READ', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicChannelIntegrationMessageUpdateRequest = z.infer<
  typeof PublicChannelIntegrationMessageUpdateRequestSchema
>

export const PublicClientSchema = z
  .object({
    clientType: z
      .enum(['HUBSPOT', 'INTEGRATION', 'SYSTEM', 'UNKNOWN'])
      .meta({
        description:
          "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
        examples: [null],
      }),
    integrationAppId: z
      .int32()
      .meta({
        description:
          'The unique identifier for the integration application associated with this client. It is an integer value.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicClient = z.infer<typeof PublicClientSchema>

export const PublicContactSchema = z
  .object({
    contactProfile: ContactProfileSchema,
    type: z
      .literal('CONTACT')
      .default('CONTACT')
      .meta({
        description:
          "A string indicating the type of the component, which is 'CONTACT' by default.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicContact = z.infer<typeof PublicContactSchema>

export const PublicFileSchema = z
  .object({
    fileId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the file.',
        examples: [null],
      }),
    fileUsageType: z
      .enum(['AUDIO', 'IMAGE', 'OTHER', 'STICKER', 'VOICE_RECORDING'])
      .meta({
        description:
          "A string specifying the usage type of the file, which can be 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', or 'OTHER'.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string containing the name of the file.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('FILE')
      .default('FILE')
      .meta({
        description: "A string indicating the type of the attachment, which is always 'FILE'.",
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'A string containing the URL where the file can be accessed.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicFile = z.infer<typeof PublicFileSchema>

export const PublicLocationSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'A string representing the address of the location.', examples: [null] })
      .exactOptional(),
    latitude: z
      .number()
      .meta({
        description: 'A number representing the latitude of the location.',
        examples: [null],
      }),
    longitude: z
      .number()
      .meta({
        description: 'A number representing the longitude of the location.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the location.', examples: [null] })
      .exactOptional(),
    type: z
      .literal('LOCATION')
      .default('LOCATION')
      .meta({
        description: "A string that specifies the type of the component, which is 'LOCATION'.",
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'A string representing a URL associated with the location.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicLocation = z.infer<typeof PublicLocationSchema>

export const PublicUnsupportedContentSchema = z
  .object({
    type: z
      .literal('UNSUPPORTED_CONTENT')
      .default('UNSUPPORTED_CONTENT')
      .meta({
        description:
          "A string that specifies the type of unsupported content. The default and only valid value is 'UNSUPPORTED_CONTENT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicUnsupportedContent = z.infer<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = z
  .object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the ID of an associated file, formatted as an int64.',
        examples: [null],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: 'A string containing the text content of the message header.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('MESSAGE_HEADER')
      .default('MESSAGE_HEADER')
      .meta({
        description:
          "A string indicating the type of message header. The default and only valid value is 'MESSAGE_HEADER'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMessageHeader = z.infer<typeof PublicMessageHeaderSchema>

export const PublicQuickRepliesSchema = z
  .object({
    allowMultiSelect: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether multiple quick replies can be selected by the user.',
        examples: [null],
      }),
    allowUserInput: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
        examples: [null],
      }),
    quickReplies: z
      .array(QuickReplySchema)
      .meta({
        description:
          'An array of QuickReply objects, each representing a single quick reply option available to the user.',
        examples: [null],
      }),
    type: z
      .literal('QUICK_REPLIES')
      .default('QUICK_REPLIES')
      .meta({
        description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicQuickReplies = z.infer<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = z
  .object({
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the content ID associated with the template. This is a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    crmObjectIds: z
      .record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An object mapping CRM object types to their respective IDs, where each ID is a 64-bit integer.',
        examples: [null],
      }),
    mappedTemplateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    parameters: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs of parameters used for template customization, where each value is a string.',
        examples: [null],
      }),
    rootMicId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the root message interaction context ID. This is a 64-bit integer.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('WHATSAPP_TEMPLATE_METADATA')
      .default('WHATSAPP_TEMPLATE_METADATA')
      .meta({
        description:
          "A string indicating the type of metadata, which is 'WHATSAPP_TEMPLATE_METADATA'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicWhatsAppTemplateMetadata = z.infer<typeof PublicWhatsAppTemplateMetadataSchema>

export const PublicSocialMetadataAttachmentSchema = z
  .object({
    socialMetadata: SocialMetadataSchema,
    type: z
      .literal('SOCIAL_MEDIA_METADATA')
      .default('SOCIAL_MEDIA_METADATA')
      .meta({
        description:
          "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicSocialMetadataAttachment = z.infer<typeof PublicSocialMetadataAttachmentSchema>

export const PublicRecipientSchema = z
  .object({
    actorId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the actor associated with the recipient.',
        examples: [null],
      })
      .exactOptional(),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: z
      .string()
      .meta({ description: 'A string representing the name of the recipient.', examples: [null] })
      .exactOptional(),
    recipientField: z
      .string()
      .meta({
        description: 'A string representing a specific field related to the recipient.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicRecipient = z.infer<typeof PublicRecipientSchema>

export const PublicSenderSchema = z
  .object({
    actorId: z
      .string()
      .meta({
        description: 'The unique identifier for the sender, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    deliveryIdentifier: PublicDeliveryIdentifierSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the sender, represented as a string.', examples: [null] })
      .exactOptional(),
    senderField: z
      .string()
      .meta({
        description:
          'A string field associated with the sender, its specific use is not detailed in the spec.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSender = z.infer<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = z
  .object({
    errorMessage: z
      .string()
      .meta({
        description:
          'A string containing a human-readable description of the error that occurred during message delivery.',
        examples: [null],
      })
      .exactOptional(),
    errorMessageTokens: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMessageFailureDetails = z.infer<typeof PublicMessageFailureDetailsSchema>

export const PublicMessageStatusSchema = z
  .object({
    failureDetails: PublicMessageFailureDetailsSchema.exactOptional(),
    statusType: z
      .enum(['FAILED', 'READ', 'RECEIVED', 'SENT'])
      .meta({
        description:
          "The current status of the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMessageStatus = z.infer<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the message is archived.',
        examples: [null],
      }),
    attachments: z
      .array(
        z
          .xor([
            PublicFileSchema,
            PublicLocationSchema,
            PublicContactSchema,
            PublicUnsupportedContentSchema,
            PublicMessageHeaderSchema,
            PublicQuickRepliesSchema,
            PublicWhatsAppTemplateMetadataSchema,
            PublicSocialMetadataAttachmentSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
        examples: [null],
      }),
    channelAccountId: z
      .string()
      .meta({
        description: 'The identifier of the channel account associated with the message.',
        examples: [null],
      }),
    channelId: z
      .string()
      .meta({
        description: 'The identifier of the channel through which the message was sent.',
        examples: [null],
      }),
    client: PublicClientSchema,
    conversationsThreadId: z
      .string()
      .meta({
        description: 'The identifier for the conversation thread to which this message belongs.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the message was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .string()
      .meta({
        description: 'The identifier of the user or system that created the message.',
        examples: [null],
      }),
    direction: z
      .enum(['INCOMING', 'OUTGOING'])
      .meta({
        description: "The direction of the message, either 'INCOMING' or 'OUTGOING'.",
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the message.', examples: [null] }),
    inReplyToId: z
      .string()
      .meta({
        description:
          'The identifier of the message to which this message is a reply, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    recipients: z
      .array(PublicRecipientSchema)
      .meta({
        description: 'An array of recipients of the message, each containing recipient details.',
        examples: [null],
      }),
    richText: z
      .string()
      .meta({
        description: 'The rich text content of the message, if available.',
        examples: [null],
      })
      .exactOptional(),
    senders: z
      .array(PublicSenderSchema)
      .meta({
        description:
          'An array of senders associated with the message, each containing sender details.',
        examples: [null],
      }),
    status: PublicMessageStatusSchema.exactOptional(),
    subject: z
      .string()
      .meta({ description: 'The subject of the message, if applicable.', examples: [null] })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The plain text content of the message.', examples: [null] }),
    truncationStatus: z
      .enum(['NOT_TRUNCATED', 'TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY'])
      .meta({
        description:
          "Indicates whether the message content is truncated. Valid values are 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', and 'TRUNCATED'.",
        examples: [null],
      }),
    type: z
      .literal('MESSAGE')
      .default('MESSAGE')
      .meta({
        description: "The type of the message, which is always 'MESSAGE'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the message was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicConversationsMessage = z.infer<typeof PublicConversationsMessageSchema>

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
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    defaultPageLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicChannelIntegrationChannelSchema,
})

export const postConversationsCustomChannels202609Handler = defineHandler({
  json: PublicChannelIntegrationChannelCreateSchema,
  response: PublicChannelIntegrationChannelSchema,
})

export const getConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: PublicChannelIntegrationChannelSchema,
})

export const deleteConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
})

export const patchConversationsCustomChannels202609ChannelIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: PublicChannelIntegrationChannelPatchSchema,
  response: PublicChannelIntegrationChannelSchema,
})

export const patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenHandler =
  defineHandler({
    param: z.object({
      accountToken: z.string().meta({ examples: [null] }),
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
    }),
    json: PublicChannelAccountStagingTokenUpdateRequestSchema,
    response: PublicChannelAccountStagingTokenSchema,
  })

export const getConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    defaultPageLength: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    deliveryIdentifierType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .enum([
              'HS_EMAIL_ADDRESS',
              'HS_PHONE_NUMBER',
              'HS_SHORT_CODE',
              'CHANNEL_SPECIFIC_OPAQUE_ID',
            ])
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    deliveryIdentifierValue: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalPublicChannelAccountSchema,
})

export const postConversationsCustomChannels202609ChannelIdChannelAccountsHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: PublicChannelAccountEggSchema,
  response: PublicChannelAccountSchema,
})

export const getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: z.object({
      channelAccountId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
    }),
    query: z.object({
      archived: z
        .stringbool()
        .default(false)
        .meta({ examples: [null] })
        .exactOptional(),
    }),
    response: PublicChannelAccountSchema,
  })

export const patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler =
  defineHandler({
    param: z.object({
      channelAccountId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
    }),
    json: PublicChannelAccountUpdateRequestSchema,
    response: PublicChannelAccountSchema,
  })

export const postConversationsCustomChannels202609ChannelIdMessagesHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: ChannelIntegrationMessageEggSchema,
  response: PublicConversationsMessageSchema,
})

export const getConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler = defineHandler({
  param: z.object({
    channelId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    messageId: z.string().meta({ examples: [null] }),
  }),
  response: PublicConversationsMessageSchema,
})

export const patchConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler =
  defineHandler({
    param: z.object({
      channelId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      messageId: z.string().meta({ examples: [null] }),
    }),
    json: PublicChannelIntegrationMessageUpdateRequestSchema,
    response: PublicConversationsMessageSchema,
  })
