import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FileAttachmentSchema = Type.Object(
  {
    fileId: Type.String({
      description: 'A string representing the unique identifier for the file.',
      examples: [null],
    }),
    fileUsageType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUDIO'),
          Type.Literal('IMAGE'),
          Type.Literal('OTHER'),
          Type.Literal('STICKER'),
          Type.Literal('VOICE_RECORDING'),
        ],
        {
          description:
            "A string that specifies the usage type of the file. Valid values include 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', and 'OTHER'.",
          examples: [null],
        },
      ),
    ),
    type: Type.Optional(
      Type.Literal('FILE', {
        description: "A string that indicates the type of attachment. The default value is 'FILE'.",
        examples: [null],
        default: 'FILE',
      }),
    ),
  },
  { ref: 'FileAttachment', examples: [null] },
)

export type FileAttachment = Static<typeof FileAttachmentSchema>

export const LocationAttachmentSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'A string representing the address of the location.',
        examples: [null],
      }),
    ),
    latitude: Type.Number({
      description: 'A number representing the latitude of the location.',
      examples: [null],
    }),
    longitude: Type.Number({
      description: 'A number representing the longitude of the location.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the location.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('LOCATION', {
        description: "A string indicating the type of attachment, which is always 'LOCATION'.",
        examples: [null],
        default: 'LOCATION',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A string representing a URL associated with the location.',
        examples: [null],
      }),
    ),
  },
  { ref: 'LocationAttachment', examples: [null] },
)

export type LocationAttachment = Static<typeof LocationAttachmentSchema>

export const ContactAddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description: 'The city where the contact is located. It is a string value.',
        examples: [null],
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country where the contact is located. It is a string value.',
        examples: [null],
      }),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "The code representing the country of the contact's address. It is a string value.",
        examples: [null],
      }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'The state where the contact is located. It is a string value.',
        examples: [null],
      }),
    ),
    street: Type.Optional(
      Type.String({
        description: 'The street address of the contact. It is a string value.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], {
        description: "The type of address, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      }),
    ),
    zip: Type.Optional(
      Type.String({
        description: "The postal code of the contact's address. It is a string value.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactAddress', examples: [null] },
)

export type ContactAddress = Static<typeof ContactAddressSchema>

export const ContactEmailSchema = Type.Object(
  {
    email: Type.String({
      description: 'The actual email address of the contact, represented as a string.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], {
        description: "The type of email address, which can be either 'HOME' or 'WORK'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactEmail', examples: [null] },
)

export type ContactEmail = Static<typeof ContactEmailSchema>

export const ContactNameSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({
        description: 'A string representing the first name of the contact.',
        examples: [null],
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: 'A string representing the last name of the contact.',
        examples: [null],
      }),
    ),
    middleName: Type.Optional(
      Type.String({
        description: 'A string representing the middle name of the contact.',
        examples: [null],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          "A string representing the prefix of the contact's name, such as 'Mr.', 'Ms.', or 'Dr.'.",
        examples: [null],
      }),
    ),
    suffix: Type.Optional(
      Type.String({
        description:
          "A string representing the suffix of the contact's name, such as 'Jr.', 'Sr.', or 'III'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactName', examples: [null] },
)

export type ContactName = Static<typeof ContactNameSchema>

export const ContactOrgSchema = Type.Object(
  {
    company: Type.Optional(
      Type.String({
        description:
          'The name of the company the contact is associated with. It is a string value.',
        examples: [null],
      }),
    ),
    department: Type.Optional(
      Type.String({
        description:
          'The department within the company where the contact works. It is a string value.',
        examples: [null],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The job title of the contact within their company. It is a string value.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ContactOrg', examples: [null] },
)

export type ContactOrg = Static<typeof ContactOrgSchema>

export const ContactPhoneSchema = Type.Object(
  {
    phone: Type.String({
      description:
        "The phone number associated with the contact. This is a string representing the contact's phone number.",
      examples: [null],
    }),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('CELL'), Type.Literal('HOME'), Type.Literal('MAIN'), Type.Literal('WORK')],
        {
          description:
            "The type of phone, which can be one of the following: 'CELL', 'MAIN', 'HOME', or 'WORK'.",
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'ContactPhone', examples: [null] },
)

export type ContactPhone = Static<typeof ContactPhoneSchema>

export const ContactUrlSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], {
        description:
          "The category of the URL, indicating its purpose. Valid values include 'HOME' and 'WORK'.",
        examples: [null],
      }),
    ),
    url: Type.String({
      description: 'The actual URL string associated with the contact.',
      examples: [null],
    }),
  },
  { ref: 'ContactUrl', examples: [null] },
)

export type ContactUrl = Static<typeof ContactUrlSchema>

export const ContactProfileSchema = Type.Object(
  {
    addresses: Type.Array(ContactAddressSchema, {
      description:
        'An array of addresses associated with the contact, where each address includes details such as type (e.g., HOME, WORK), street, city, state, zip, country, and country code.',
      examples: [null],
    }),
    emails: Type.Array(ContactEmailSchema, {
      description:
        'An array of email addresses for the contact, with each email having a type (e.g., HOME, WORK) and the email address itself.',
      examples: [null],
    }),
    name: Type.Optional(ContactNameSchema),
    org: Type.Optional(ContactOrgSchema),
    phones: Type.Array(ContactPhoneSchema, {
      description:
        'An array of phone numbers for the contact, with each phone number including a type (e.g., CELL, MAIN, HOME, WORK) and the phone number.',
      examples: [null],
    }),
    urls: Type.Array(ContactUrlSchema, {
      description:
        'An array of URLs related to the contact, where each URL includes a type (e.g., HOME, WORK) and the URL itself.',
      examples: [null],
    }),
  },
  { ref: 'ContactProfile', examples: [null] },
)

export type ContactProfile = Static<typeof ContactProfileSchema>

export const ContactAttachmentSchema = Type.Object(
  {
    contactProfile: ContactProfileSchema,
    type: Type.Optional(
      Type.Literal('CONTACT', {
        description: "A string indicating the type of attachment. The default value is 'CONTACT'.",
        examples: [null],
        default: 'CONTACT',
      }),
    ),
  },
  { ref: 'ContactAttachment', examples: [null] },
)

export type ContactAttachment = Static<typeof ContactAttachmentSchema>

export const UnsupportedContentAttachmentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('UNSUPPORTED_CONTENT', {
        description:
          "A string indicating the type of the attachment. The default value is 'UNSUPPORTED_CONTENT'.",
        examples: [null],
        default: 'UNSUPPORTED_CONTENT',
      }),
    ),
  },
  { ref: 'UnsupportedContentAttachment', examples: [null] },
)

export type UnsupportedContentAttachment = Static<typeof UnsupportedContentAttachmentSchema>

export const MessageHeaderAttachmentSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.Integer({
        description:
          'An optional integer representing the ID of an associated file, formatted as an int64.',
        examples: [null],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'An optional string containing text information for the message header.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('MESSAGE_HEADER', {
        description:
          "A string representing the type of attachment, which is always 'MESSAGE_HEADER'.",
        examples: [null],
        default: 'MESSAGE_HEADER',
      }),
    ),
  },
  { ref: 'MessageHeaderAttachment', examples: [null] },
)

export type MessageHeaderAttachment = Static<typeof MessageHeaderAttachmentSchema>

export const QuickReplySchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({
        description: 'The label displayed to the user for the quick reply option. It is a string.',
        examples: [null],
      }),
    ),
    value: Type.String({
      description:
        'The value associated with the quick reply, typically used as the response when the quick reply is selected. It is a string.',
      examples: [null],
    }),
    valueType: Type.Union([Type.Literal('TEXT'), Type.Literal('URL')], {
      description:
        "The type of the value, indicating how the value should be interpreted. It is a string and can be either 'TEXT' or 'URL'.",
      examples: [null],
    }),
  },
  { ref: 'QuickReply', examples: [null] },
)

export type QuickReply = Static<typeof QuickReplySchema>

export const QuickRepliesAttachmentSchema = Type.Object(
  {
    quickReplies: Type.Array(QuickReplySchema, {
      description:
        'An array of QuickReply objects, each representing a predefined option that a user can select.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('QUICK_REPLIES', {
        description:
          "A string indicating the type of attachment. The default value is 'QUICK_REPLIES'.",
        examples: [null],
        default: 'QUICK_REPLIES',
      }),
    ),
  },
  { ref: 'QuickRepliesAttachment', examples: [null] },
)

export type QuickRepliesAttachment = Static<typeof QuickRepliesAttachmentSchema>

export const SocialMetadataSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'A description of the media content.', examples: [null] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this media content.',
        examples: [null],
      }),
    ),
    mediaTitle: Type.Optional(
      Type.String({ description: 'The title of the media content.', examples: [null] }),
    ),
    mediaType: Type.Union(
      [
        Type.Literal('ARTICLE'),
        Type.Literal('AUDIO'),
        Type.Literal('CAROUSEL'),
        Type.Literal('DOCUMENT'),
        Type.Literal('GIF'),
        Type.Literal('LINK'),
        Type.Literal('NONE'),
        Type.Literal('PHOTO'),
        Type.Literal('POLL'),
        Type.Literal('STORY'),
        Type.Literal('VIDEO'),
      ],
      {
        description:
          "The type of media content, such as 'PHOTO', 'VIDEO', 'CAROUSEL', 'LINK', 'ARTICLE', 'GIF', 'DOCUMENT', 'POLL', 'NONE', 'STORY', or 'AUDIO'.",
        examples: [null],
      },
    ),
    mediaUrl: Type.Optional(
      Type.String({ description: 'The URL where the media content is located.', examples: [null] }),
    ),
    mediaUrlString: Type.Optional(
      Type.String({
        description: 'A string representing the URL of the media content.',
        examples: [null],
      }),
    ),
    thumbnailUrl: Type.Optional(
      Type.String({
        description: 'The URL of the thumbnail image for the media content.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SocialMetadata', examples: [null] },
)

export type SocialMetadata = Static<typeof SocialMetadataSchema>

export const SocialMetadataIntegrationAttachmentSchema = Type.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: Type.Optional(
      Type.Literal('SOCIAL_MEDIA_METADATA', {
        description:
          "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
        default: 'SOCIAL_MEDIA_METADATA',
      }),
    ),
  },
  { ref: 'SocialMetadataIntegrationAttachment', examples: [null] },
)

export type SocialMetadataIntegrationAttachment = Static<
  typeof SocialMetadataIntegrationAttachmentSchema
>

export const PreResolvedContactSchema = Type.Object(
  {
    contactPropertiesLeadingToMatch: Type.Array(
      Type.Union(
        [
          Type.Literal('address'),
          Type.Literal('annualrevenue'),
          Type.Literal('associatedcompanyid'),
          Type.Literal('associatedcompanylastupdated'),
          Type.Literal('city'),
          Type.Literal('closedate'),
          Type.Literal('company'),
          Type.Literal('company_size'),
          Type.Literal('country'),
          Type.Literal('createdate'),
          Type.Literal('currentlyinworkflow'),
          Type.Literal('date_of_birth'),
          Type.Literal('days_to_close'),
          Type.Literal('degree'),
          Type.Literal('email'),
          Type.Literal('engagements_last_meeting_booked'),
          Type.Literal('engagements_last_meeting_booked_campaign'),
          Type.Literal('engagements_last_meeting_booked_medium'),
          Type.Literal('engagements_last_meeting_booked_source'),
          Type.Literal('fax'),
          Type.Literal('field_of_study'),
          Type.Literal('first_conversion_date'),
          Type.Literal('first_conversion_event_name'),
          Type.Literal('first_deal_created_date'),
          Type.Literal('firstname'),
          Type.Literal('followercount'),
          Type.Literal('gender'),
          Type.Literal('graduation_date'),
          Type.Literal('hs_active_contracts_arr'),
          Type.Literal('hs_active_contracts_mrr'),
          Type.Literal('hs_active_contracts_tcv'),
          Type.Literal('hs_additional_emails'),
          Type.Literal('hs_all_contact_vids'),
          Type.Literal('hs_analytics_average_page_views'),
          Type.Literal('hs_analytics_first_referrer'),
          Type.Literal('hs_analytics_first_timestamp'),
          Type.Literal('hs_analytics_first_touch_converting_campaign'),
          Type.Literal('hs_analytics_first_url'),
          Type.Literal('hs_analytics_first_visit_timestamp'),
          Type.Literal('hs_analytics_last_referrer'),
          Type.Literal('hs_analytics_last_timestamp'),
          Type.Literal('hs_analytics_last_touch_converting_campaign'),
          Type.Literal('hs_analytics_last_url'),
          Type.Literal('hs_analytics_last_visit_timestamp'),
          Type.Literal('hs_analytics_num_event_completions'),
          Type.Literal('hs_analytics_num_page_views'),
          Type.Literal('hs_analytics_num_visits'),
          Type.Literal('hs_analytics_revenue'),
          Type.Literal('hs_analytics_source'),
          Type.Literal('hs_analytics_source_composite_data'),
          Type.Literal('hs_analytics_source_data_1'),
          Type.Literal('hs_analytics_source_data_2'),
          Type.Literal('hs_associated_target_accounts'),
          Type.Literal('hs_avatar_filemanager_key'),
          Type.Literal('hs_bing_ad_clicked'),
          Type.Literal('hs_bing_click_id'),
          Type.Literal('hs_buying_role'),
          Type.Literal('hs_calculated_form_submissions'),
          Type.Literal('hs_calculated_merged_vids'),
          Type.Literal('hs_calculated_mobile_number'),
          Type.Literal('hs_calculated_phone_number'),
          Type.Literal('hs_calculated_phone_number_area_code'),
          Type.Literal('hs_calculated_phone_number_country_code'),
          Type.Literal('hs_calculated_phone_number_region_code'),
          Type.Literal('hs_chat_assistant_iql_date'),
          Type.Literal('hs_chat_assistant_source'),
          Type.Literal('hs_chat_assistant_summary'),
          Type.Literal('hs_chatgpt_ad_clicked'),
          Type.Literal('hs_chatgpt_click_id'),
          Type.Literal('hs_clicked_linkedin_ad'),
          Type.Literal('hs_consent_to_email_tracking'),
          Type.Literal('hs_contact_creation_legal_basis_source_instance_id'),
          Type.Literal('hs_contact_enrichment_opt_out'),
          Type.Literal('hs_contact_enrichment_opt_out_timestamp'),
          Type.Literal('hs_content_membership_email'),
          Type.Literal('hs_content_membership_email_confirmed'),
          Type.Literal('hs_content_membership_follow_up_enqueued_at'),
          Type.Literal('hs_content_membership_notes'),
          Type.Literal('hs_content_membership_registered_at'),
          Type.Literal('hs_content_membership_registration_domain_sent_to'),
          Type.Literal('hs_content_membership_registration_email_sent_at'),
          Type.Literal('hs_content_membership_status'),
          Type.Literal('hs_conversations_visitor_email'),
          Type.Literal('hs_count_is_unworked'),
          Type.Literal('hs_count_is_worked'),
          Type.Literal('hs_country_region_code'),
          Type.Literal('hs_created_by_conversations'),
          Type.Literal('hs_cross_account_data_mirroring_source_account_ids'),
          Type.Literal('hs_cross_account_note'),
          Type.Literal('hs_cross_sell_opportunity'),
          Type.Literal('hs_current_customer'),
          Type.Literal('hs_currently_enrolled_in_prospecting_agent'),
          Type.Literal('hs_customer_agent_lead_status'),
          Type.Literal('hs_data_privacy_ads_consent'),
          Type.Literal('hs_date_entered_customer'),
          Type.Literal('hs_date_entered_evangelist'),
          Type.Literal('hs_date_entered_lead'),
          Type.Literal('hs_date_entered_marketingqualifiedlead'),
          Type.Literal('hs_date_entered_opportunity'),
          Type.Literal('hs_date_entered_other'),
          Type.Literal('hs_date_entered_salesqualifiedlead'),
          Type.Literal('hs_date_entered_subscriber'),
          Type.Literal('hs_date_exited_customer'),
          Type.Literal('hs_date_exited_evangelist'),
          Type.Literal('hs_date_exited_lead'),
          Type.Literal('hs_date_exited_marketingqualifiedlead'),
          Type.Literal('hs_date_exited_opportunity'),
          Type.Literal('hs_date_exited_other'),
          Type.Literal('hs_date_exited_salesqualifiedlead'),
          Type.Literal('hs_date_exited_subscriber'),
          Type.Literal('hs_document_last_revisited'),
          Type.Literal('hs_email_bad_address'),
          Type.Literal('hs_email_bounce'),
          Type.Literal('hs_email_click'),
          Type.Literal('hs_email_communication_subscriptions_opted_in'),
          Type.Literal('hs_email_communication_subscriptions_opted_out'),
          Type.Literal('hs_email_customer_quarantined_reason'),
          Type.Literal('hs_email_delivered'),
          Type.Literal('hs_email_domain'),
          Type.Literal('hs_email_engagement_likelihood_category'),
          Type.Literal('hs_email_first_click_date'),
          Type.Literal('hs_email_first_open_date'),
          Type.Literal('hs_email_first_reply_date'),
          Type.Literal('hs_email_first_send_date'),
          Type.Literal('hs_email_hard_bounce_reason'),
          Type.Literal('hs_email_hard_bounce_reason_enum'),
          Type.Literal('hs_email_is_ineligible'),
          Type.Literal('hs_email_last_click_date'),
          Type.Literal('hs_email_last_email_name'),
          Type.Literal('hs_email_last_open_date'),
          Type.Literal('hs_email_last_reply_date'),
          Type.Literal('hs_email_last_send_date'),
          Type.Literal('hs_email_live_sourcing_restricted'),
          Type.Literal('hs_email_open'),
          Type.Literal('hs_email_optimal_send_day_of_week'),
          Type.Literal('hs_email_optimal_send_time_of_day'),
          Type.Literal('hs_email_optout'),
          Type.Literal('hs_email_optout_survey_reason'),
          Type.Literal('hs_email_quarantined'),
          Type.Literal('hs_email_quarantined_reason'),
          Type.Literal('hs_email_recipient_fatigue_recovery_time'),
          Type.Literal('hs_email_replied'),
          Type.Literal('hs_email_sends_since_last_engagement'),
          Type.Literal('hs_email_type'),
          Type.Literal('hs_emailconfirmationstatus'),
          Type.Literal('hs_employment_change_detected_date'),
          Type.Literal('hs_enforce_double_opt_in'),
          Type.Literal('hs_enriched_email_bounce_detected'),
          Type.Literal('hs_excluded_from_cross_account_data_mirroring'),
          Type.Literal('hs_facebook_ad_clicked'),
          Type.Literal('hs_facebook_click_id'),
          Type.Literal('hs_facebookid'),
          Type.Literal('hs_feedback_last_ces_survey_date'),
          Type.Literal('hs_feedback_last_ces_survey_follow_up'),
          Type.Literal('hs_feedback_last_ces_survey_rating'),
          Type.Literal('hs_feedback_last_csat_survey_date'),
          Type.Literal('hs_feedback_last_csat_survey_follow_up'),
          Type.Literal('hs_feedback_last_csat_survey_rating'),
          Type.Literal('hs_feedback_last_nps_follow_up'),
          Type.Literal('hs_feedback_last_nps_rating'),
          Type.Literal('hs_feedback_last_nps_rating_number'),
          Type.Literal('hs_feedback_last_survey_date'),
          Type.Literal('hs_feedback_show_nps_web_survey'),
          Type.Literal('hs_first_closed_order_id'),
          Type.Literal('hs_first_engagement_object_id'),
          Type.Literal('hs_first_order_closed_date'),
          Type.Literal('hs_first_outreach_date'),
          Type.Literal('hs_first_subscription_create_date'),
          Type.Literal('hs_full_name_or_email'),
          Type.Literal('hs_geocode_mapping_id'),
          Type.Literal('hs_geohash_1'),
          Type.Literal('hs_geohash_2'),
          Type.Literal('hs_geohash_3'),
          Type.Literal('hs_geohash_4'),
          Type.Literal('hs_geohash_5'),
          Type.Literal('hs_geohash_6'),
          Type.Literal('hs_google_click_id'),
          Type.Literal('hs_googleplusid'),
          Type.Literal('hs_gps_coordinates'),
          Type.Literal('hs_gps_error'),
          Type.Literal('hs_gps_latitude'),
          Type.Literal('hs_gps_longitude'),
          Type.Literal('hs_has_active_subscription'),
          Type.Literal('hs_inbound_agent_inquiry_type'),
          Type.Literal('hs_inbound_agent_last_conversation_date'),
          Type.Literal('hs_inbound_agent_qualification_status'),
          Type.Literal('hs_inferred_language_codes'),
          Type.Literal('hs_intent_paid_up_to_date'),
          Type.Literal('hs_intent_signals_enabled'),
          Type.Literal('hs_internal_normalized_email'),
          Type.Literal('hs_ip_timezone'),
          Type.Literal('hs_is_contact'),
          Type.Literal('hs_is_enriched'),
          Type.Literal('hs_is_mass_marketing_activation_disallowed'),
          Type.Literal('hs_is_merge_revertible'),
          Type.Literal('hs_is_unworked'),
          Type.Literal('hs_job_change_detected_date'),
          Type.Literal('hs_journey_stage'),
          Type.Literal('hs_language'),
          Type.Literal('hs_last_metered_enrichment_timestamp'),
          Type.Literal('hs_last_sales_activity_date'),
          Type.Literal('hs_last_sales_activity_timestamp'),
          Type.Literal('hs_last_sales_activity_type'),
          Type.Literal('hs_last_sms_send_date'),
          Type.Literal('hs_last_sms_send_name'),
          Type.Literal('hs_latest_disqualified_lead_date'),
          Type.Literal('hs_latest_meeting_activity'),
          Type.Literal('hs_latest_open_lead_date'),
          Type.Literal('hs_latest_qualified_lead_date'),
          Type.Literal('hs_latest_sequence_ended_date'),
          Type.Literal('hs_latest_sequence_enrolled'),
          Type.Literal('hs_latest_sequence_enrolled_date'),
          Type.Literal('hs_latest_sequence_finished_date'),
          Type.Literal('hs_latest_sequence_unenrolled_date'),
          Type.Literal('hs_latest_source'),
          Type.Literal('hs_latest_source_composite_data'),
          Type.Literal('hs_latest_source_data_1'),
          Type.Literal('hs_latest_source_data_2'),
          Type.Literal('hs_latest_source_timestamp'),
          Type.Literal('hs_latest_subscription_create_date'),
          Type.Literal('hs_latitude'),
          Type.Literal('hs_lead_status'),
          Type.Literal('hs_legal_basis'),
          Type.Literal('hs_lifecyclestage_customer_date'),
          Type.Literal('hs_lifecyclestage_evangelist_date'),
          Type.Literal('hs_lifecyclestage_lead_date'),
          Type.Literal('hs_lifecyclestage_marketingqualifiedlead_date'),
          Type.Literal('hs_lifecyclestage_opportunity_date'),
          Type.Literal('hs_lifecyclestage_other_date'),
          Type.Literal('hs_lifecyclestage_salesqualifiedlead_date'),
          Type.Literal('hs_lifecyclestage_subscriber_date'),
          Type.Literal('hs_linkedin_ad_clicked'),
          Type.Literal('hs_linkedin_click_id'),
          Type.Literal('hs_linkedin_url'),
          Type.Literal('hs_linkedinid'),
          Type.Literal('hs_live_enrichment_deadline'),
          Type.Literal('hs_longitude'),
          Type.Literal('hs_manual_campaign_ids'),
          Type.Literal('hs_marketable_reason_id'),
          Type.Literal('hs_marketable_reason_type'),
          Type.Literal('hs_marketable_status'),
          Type.Literal('hs_marketable_until_renewal'),
          Type.Literal('hs_membership_has_accessed_private_content'),
          Type.Literal('hs_membership_last_private_content_access_date'),
          Type.Literal('hs_messaging_engagement_score'),
          Type.Literal('hs_mobile_sdk_push_tokens'),
          Type.Literal('hs_next_renewal_date'),
          Type.Literal('hs_normalized_email'),
          Type.Literal('hs_notes_last_activity'),
          Type.Literal('hs_notes_next_activity'),
          Type.Literal('hs_notes_next_activity_type'),
          Type.Literal('hs_num_active_contracts'),
          Type.Literal('hs_num_associated_open_deals'),
          Type.Literal('hs_persona'),
          Type.Literal('hs_pinned_engagement_id'),
          Type.Literal('hs_pipeline'),
          Type.Literal('hs_predictivecontactscore'),
          Type.Literal('hs_predictivecontactscore_tmp'),
          Type.Literal('hs_predictivecontactscore_v2'),
          Type.Literal('hs_predictivecontactscorebucket'),
          Type.Literal('hs_predictivescoringtier'),
          Type.Literal('hs_predictivescoringtier_tmp'),
          Type.Literal('hs_prospecting_agent_activation_email_id'),
          Type.Literal('hs_prospecting_agent_activation_status'),
          Type.Literal('hs_prospecting_agent_actively_enrolled_count'),
          Type.Literal('hs_prospecting_agent_enrollment_status'),
          Type.Literal('hs_prospecting_agent_enrollment_status_raw'),
          Type.Literal('hs_prospecting_agent_last_enrolled'),
          Type.Literal('hs_prospecting_agent_sender'),
          Type.Literal('hs_prospecting_agent_total_enrolled_count'),
          Type.Literal('hs_quarantined_emails'),
          Type.Literal('hs_recent_closed_order_date'),
          Type.Literal('hs_reddit_ad_clicked'),
          Type.Literal('hs_reddit_click_id'),
          Type.Literal('hs_registered_member'),
          Type.Literal('hs_registration_method'),
          Type.Literal('hs_returning_to_office_detected_date'),
          Type.Literal('hs_role'),
          Type.Literal('hs_sa_first_engagement_date'),
          Type.Literal('hs_sa_first_engagement_descr'),
          Type.Literal('hs_sa_first_engagement_object_type'),
          Type.Literal('hs_sales_email_last_clicked'),
          Type.Literal('hs_sales_email_last_opened'),
          Type.Literal('hs_sales_email_last_replied'),
          Type.Literal('hs_searchable_calculated_international_mobile_number'),
          Type.Literal('hs_searchable_calculated_international_phone_number'),
          Type.Literal('hs_searchable_calculated_mobile_number'),
          Type.Literal('hs_searchable_calculated_phone_number'),
          Type.Literal('hs_seniority'),
          Type.Literal('hs_sequences_actively_enrolled_count'),
          Type.Literal('hs_sequences_enrolled_count'),
          Type.Literal('hs_sequences_is_enrolled'),
          Type.Literal('hs_sms_mobilephone_communication_subscriptions_opted_in'),
          Type.Literal('hs_sms_mobilephone_communication_subscriptions_opted_out'),
          Type.Literal('hs_sms_phone_communication_subscriptions_opted_in'),
          Type.Literal('hs_sms_phone_communication_subscriptions_opted_out'),
          Type.Literal('hs_social_facebook_clicks'),
          Type.Literal('hs_social_google_plus_clicks'),
          Type.Literal('hs_social_last_engagement'),
          Type.Literal('hs_social_linkedin_clicks'),
          Type.Literal('hs_social_num_broadcast_clicks'),
          Type.Literal('hs_social_twitter_clicks'),
          Type.Literal('hs_source_object_id'),
          Type.Literal('hs_source_portal_id'),
          Type.Literal('hs_sourced_contact_origin'),
          Type.Literal('hs_state_code'),
          Type.Literal('hs_sub_role'),
          Type.Literal('hs_testpurge'),
          Type.Literal('hs_testrollback'),
          Type.Literal('hs_tiktok_ad_clicked'),
          Type.Literal('hs_tiktok_click_id'),
          Type.Literal('hs_time_between_contact_creation_and_deal_close'),
          Type.Literal('hs_time_between_contact_creation_and_deal_creation'),
          Type.Literal('hs_time_in_customer'),
          Type.Literal('hs_time_in_evangelist'),
          Type.Literal('hs_time_in_lead'),
          Type.Literal('hs_time_in_marketingqualifiedlead'),
          Type.Literal('hs_time_in_opportunity'),
          Type.Literal('hs_time_in_other'),
          Type.Literal('hs_time_in_salesqualifiedlead'),
          Type.Literal('hs_time_in_subscriber'),
          Type.Literal('hs_time_to_first_engagement'),
          Type.Literal('hs_time_to_move_from_lead_to_customer'),
          Type.Literal('hs_time_to_move_from_marketingqualifiedlead_to_customer'),
          Type.Literal('hs_time_to_move_from_opportunity_to_customer'),
          Type.Literal('hs_time_to_move_from_salesqualifiedlead_to_customer'),
          Type.Literal('hs_time_to_move_from_subscriber_to_customer'),
          Type.Literal('hs_timezone'),
          Type.Literal('hs_twitterid'),
          Type.Literal('hs_user_ids_of_all_notification_recipients'),
          Type.Literal('hs_v2_cumulative_time_in_customer'),
          Type.Literal('hs_v2_cumulative_time_in_evangelist'),
          Type.Literal('hs_v2_cumulative_time_in_lead'),
          Type.Literal('hs_v2_cumulative_time_in_marketingqualifiedlead'),
          Type.Literal('hs_v2_cumulative_time_in_opportunity'),
          Type.Literal('hs_v2_cumulative_time_in_other'),
          Type.Literal('hs_v2_cumulative_time_in_salesqualifiedlead'),
          Type.Literal('hs_v2_cumulative_time_in_subscriber'),
          Type.Literal('hs_v2_date_entered_current_stage'),
          Type.Literal('hs_v2_date_entered_customer'),
          Type.Literal('hs_v2_date_entered_evangelist'),
          Type.Literal('hs_v2_date_entered_lead'),
          Type.Literal('hs_v2_date_entered_marketingqualifiedlead'),
          Type.Literal('hs_v2_date_entered_opportunity'),
          Type.Literal('hs_v2_date_entered_other'),
          Type.Literal('hs_v2_date_entered_salesqualifiedlead'),
          Type.Literal('hs_v2_date_entered_subscriber'),
          Type.Literal('hs_v2_date_exited_customer'),
          Type.Literal('hs_v2_date_exited_evangelist'),
          Type.Literal('hs_v2_date_exited_lead'),
          Type.Literal('hs_v2_date_exited_marketingqualifiedlead'),
          Type.Literal('hs_v2_date_exited_opportunity'),
          Type.Literal('hs_v2_date_exited_other'),
          Type.Literal('hs_v2_date_exited_salesqualifiedlead'),
          Type.Literal('hs_v2_date_exited_subscriber'),
          Type.Literal('hs_v2_latest_time_in_customer'),
          Type.Literal('hs_v2_latest_time_in_evangelist'),
          Type.Literal('hs_v2_latest_time_in_lead'),
          Type.Literal('hs_v2_latest_time_in_marketingqualifiedlead'),
          Type.Literal('hs_v2_latest_time_in_opportunity'),
          Type.Literal('hs_v2_latest_time_in_other'),
          Type.Literal('hs_v2_latest_time_in_salesqualifiedlead'),
          Type.Literal('hs_v2_latest_time_in_subscriber'),
          Type.Literal('hs_v2_time_in_current_stage'),
          Type.Literal('hs_whatsapp_bsuids'),
          Type.Literal('hs_whatsapp_communication_subscriptions_opted_in'),
          Type.Literal('hs_whatsapp_communication_subscriptions_opted_out'),
          Type.Literal('hs_whatsapp_phone_number'),
          Type.Literal('hs_why_this_contact'),
          Type.Literal('hubspot_owner_id'),
          Type.Literal('hubspotscore'),
          Type.Literal('industry'),
          Type.Literal('ip_city'),
          Type.Literal('ip_country'),
          Type.Literal('ip_country_code'),
          Type.Literal('ip_latlon'),
          Type.Literal('ip_state'),
          Type.Literal('ip_state_code'),
          Type.Literal('ip_zipcode'),
          Type.Literal('job_function'),
          Type.Literal('jobtitle'),
          Type.Literal('kloutscoregeneral'),
          Type.Literal('lastmodifieddate'),
          Type.Literal('lastname'),
          Type.Literal('lifecyclestage'),
          Type.Literal('linkedinbio'),
          Type.Literal('linkedinconnections'),
          Type.Literal('marital_status'),
          Type.Literal('message'),
          Type.Literal('military_status'),
          Type.Literal('mobilephone'),
          Type.Literal('notes_last_contacted'),
          Type.Literal('notes_last_updated'),
          Type.Literal('notes_next_activity_date'),
          Type.Literal('num_associated_deals'),
          Type.Literal('num_contacted_notes'),
          Type.Literal('num_conversion_events'),
          Type.Literal('num_notes'),
          Type.Literal('num_unique_conversion_events'),
          Type.Literal('numemployees'),
          Type.Literal('owneremail'),
          Type.Literal('ownername'),
          Type.Literal('phone'),
          Type.Literal('photo'),
          Type.Literal('recent_conversion_date'),
          Type.Literal('recent_conversion_event_name'),
          Type.Literal('recent_deal_amount'),
          Type.Literal('recent_deal_close_date'),
          Type.Literal('relationship_status'),
          Type.Literal('salutation'),
          Type.Literal('school'),
          Type.Literal('seniority'),
          Type.Literal('start_date'),
          Type.Literal('state'),
          Type.Literal('surveymonkeyeventlastupdated'),
          Type.Literal('total_revenue'),
          Type.Literal('twitterbio'),
          Type.Literal('twitterhandle'),
          Type.Literal('twitterprofilephoto'),
          Type.Literal('webinareventlastupdated'),
          Type.Literal('website'),
          Type.Literal('work_email'),
          Type.Literal('zip'),
        ],
        { examples: [null] },
      ),
      {
        description:
          "An array of strings indicating the properties that were used to match and identify the contact. Valid values include various contact attributes such as 'email', 'firstname', 'lastname', and many more.",
        examples: [null],
      },
    ),
    contactVid: Type.Integer({
      description:
        'The unique identifier for the contact, represented as an integer in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'PreResolvedContact', examples: [null] },
)

export type PreResolvedContact = Static<typeof PreResolvedContactSchema>

export const PreResolvedContactsSchema = Type.Object(
  {
    contacts: Type.Array(PreResolvedContactSchema, {
      description:
        'An array of PreResolvedContact objects. Each object contains information about a contact that has been pre-resolved, including properties that led to the match. This array is required.',
      examples: [null],
    }),
  },
  { ref: 'PreResolvedContacts', examples: [null] },
)

export type PreResolvedContacts = Static<typeof PreResolvedContactsSchema>

export const PublicDeliveryIdentifierSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('CHANNEL_SPECIFIC_OPAQUE_ID'),
        Type.Literal('HS_EMAIL_ADDRESS'),
        Type.Literal('HS_PHONE_NUMBER'),
        Type.Literal('HS_SHORT_CODE'),
      ],
      {
        description:
          "A string representing the type of delivery identifier. Valid values include 'HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', and 'CHANNEL_SPECIFIC_OPAQUE_ID'.",
        examples: [null],
      },
    ),
    value: Type.String({
      description: 'A string representing the value associated with the delivery identifier type.',
      examples: [null],
    }),
  },
  { ref: 'PublicDeliveryIdentifier', examples: [null] },
)

export type PublicDeliveryIdentifier = Static<typeof PublicDeliveryIdentifierSchema>

export const ChannelIntegrationParticipantSchema = Type.Object(
  {
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: Type.Optional(
      Type.String({
        description:
          'The name of the participant. It is a string that can be used to identify the participant within the channel.',
        examples: [null],
      }),
    ),
    senderActorId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier of the sender actor. This is used to distinguish the sender within the channel integration.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ChannelIntegrationParticipant', examples: [null] },
)

export type ChannelIntegrationParticipant = Static<typeof ChannelIntegrationParticipantSchema>

export const ChannelIntegrationMessageEggSchema = Type.Object(
  {
    associateWithContactId: Type.Optional(
      Type.Integer({
        description: 'The ID of the contact with which this message should be associated.',
        examples: [null],
      }),
    ),
    attachments: Type.Array(
      Type.Union(
        [
          FileAttachmentSchema,
          LocationAttachmentSchema,
          ContactAttachmentSchema,
          UnsupportedContentAttachmentSchema,
          MessageHeaderAttachmentSchema,
          QuickRepliesAttachmentSchema,
          SocialMetadataIntegrationAttachmentSchema,
        ],
        { examples: [null] },
      ),
      {
        description:
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
        examples: [null],
      },
    ),
    channelAccountId: Type.String({
      description: 'The ID of the channel account through which the message is sent.',
      examples: [null],
    }),
    inReplyToId: Type.Optional(
      Type.String({
        description: 'The ID of the message this message is replying to.',
        examples: [null],
      }),
    ),
    integrationIdempotencyId: Type.Optional(
      Type.String({
        description:
          'A unique identifier to ensure idempotency of the message within the integration.',
        examples: [null],
      }),
    ),
    integrationThreadId: Type.Optional(
      Type.String({
        description: 'A unique identifier for the thread within the integration.',
        examples: [null],
      }),
    ),
    messageDirection: Type.Union([Type.Literal('INCOMING'), Type.Literal('OUTGOING')], {
      description:
        "The direction of the message, indicating whether it is 'INCOMING' or 'OUTGOING'.",
      examples: [null],
    }),
    preResolvedContacts: Type.Optional(PreResolvedContactsSchema),
    recipients: Type.Array(ChannelIntegrationParticipantSchema, {
      description: 'An array of participants representing the recipients of the message.',
      examples: [null],
    }),
    richText: Type.Optional(
      Type.String({
        description: 'The rich text content of the message, allowing for formatting.',
        examples: [null],
      }),
    ),
    senders: Type.Array(ChannelIntegrationParticipantSchema, {
      description: 'An array of participants representing the senders of the message.',
      examples: [null],
    }),
    text: Type.String({ description: 'The plain text content of the message.', examples: [null] }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The date and time when the message was created, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'ChannelIntegrationMessageEgg', examples: [null] },
)

export type ChannelIntegrationMessageEgg = Static<typeof ChannelIntegrationMessageEggSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A paging cursor token for retrieving subsequent pages.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL that can be used to retrieve the next page results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description:
        'A string token indicating the position before the current page in the pagination sequence.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that can be used to access the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const PublicChannelAccountSchema = Type.Object(
  {
    active: Type.Boolean({
      description: 'A boolean indicating whether the channel account is currently active.',
      examples: [null],
    }),
    archived: Type.Boolean({
      description: 'A boolean indicating whether the channel account is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the channel account was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    authorized: Type.Boolean({
      description: 'A boolean indicating whether the channel account is authorized.',
      examples: [null],
    }),
    channelId: Type.String({
      description:
        'The unique identifier for the channel to which this account belongs, represented as a string.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the channel account was created, in ISO 8601 format.',
      examples: [null],
    }),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    id: Type.String({
      description: 'The unique identifier for this channel account, represented as a string.',
      examples: [null],
    }),
    inboxId: Type.String({
      description:
        'The unique identifier for the inbox associated with this channel account, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the channel account, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicChannelAccount', examples: [null] },
)

export type PublicChannelAccount = Static<typeof PublicChannelAccountSchema>

export const CollectionResponseWithTotalPublicChannelAccountSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicChannelAccountSchema, {
      description:
        'An array of PublicChannelAccount objects, each representing a public channel account with its details.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'An integer representing the total number of public channel accounts available.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicChannelAccount', examples: [null] },
)

export type CollectionResponseWithTotalPublicChannelAccount = Static<
  typeof CollectionResponseWithTotalPublicChannelAccountSchema
>

export const PublicChannelIntegrationChannelSchema = Type.Object(
  {
    capabilities: Type.Record(Type.String(), Type.Object({}, { examples: [null] }), {
      description:
        'An object detailing the capabilities of the channel, with additional properties as objects.',
      examples: [null],
    }),
    channelAccountConnectionRedirectUrl: Type.Optional(
      Type.String({
        description:
          'A string representing the URL used to redirect for channel account connection.',
        examples: [null],
      }),
    ),
    channelDescription: Type.Optional(
      Type.String({
        description: 'A string providing a description of the channel.',
        examples: [null],
      }),
    ),
    channelLogoUrl: Type.Optional(
      Type.String({
        description: "A string representing the URL of the channel's logo.",
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the channel was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'A string that uniquely identifies the channel.',
      examples: [null],
    }),
    name: Type.String({
      description: 'A string representing the name of the channel.',
      examples: [null],
    }),
    webhookUrl: Type.Optional(
      Type.String({
        description: 'A string representing the URL to which webhook events will be sent.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicChannelIntegrationChannel', examples: [null] },
)

export type PublicChannelIntegrationChannel = Static<typeof PublicChannelIntegrationChannelSchema>

export const CollectionResponseWithTotalPublicChannelIntegrationChannelSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicChannelIntegrationChannelSchema, {
      description:
        'An array of public channel integration channels. Each item in the array is a PublicChannelIntegrationChannel object.',
      examples: [null],
    }),
    total: Type.Integer({
      description:
        'The total number of public channel integration channels available. This is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalPublicChannelIntegrationChannel', examples: [null] },
)

export type CollectionResponseWithTotalPublicChannelIntegrationChannel = Static<
  typeof CollectionResponseWithTotalPublicChannelIntegrationChannelSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

export const PublicChannelAccountEggSchema = Type.Object(
  {
    authorized: Type.Boolean({
      description: 'A boolean indicating whether the channel account is authorized.',
      examples: [null],
    }),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    inboxId: Type.String({
      description:
        'The unique identifier for the inbox associated with this channel account. It is a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the channel account. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicChannelAccountEgg', examples: [null] },
)

export type PublicChannelAccountEgg = Static<typeof PublicChannelAccountEggSchema>

export const PublicChannelAccountStagingTokenSchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        description: 'A string representing the name of the account.',
        examples: [null],
      }),
    ),
    accountToken: Type.String({
      description: 'A string representing the unique token for the account.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the token was created, in ISO 8601 format.',
      examples: [null],
    }),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    genericChannelId: Type.Integer({
      description: 'An integer representing the unique identifier of the generic channel.',
      examples: [null],
    }),
    inboxId: Type.Integer({
      description:
        'An integer representing the unique identifier of the inbox associated with the account.',
      examples: [null],
    }),
    userId: Type.Integer({
      description:
        'An integer representing the unique identifier of the user associated with the account.',
      examples: [null],
    }),
  },
  { ref: 'PublicChannelAccountStagingToken', examples: [null] },
)

export type PublicChannelAccountStagingToken = Static<typeof PublicChannelAccountStagingTokenSchema>

export const PublicChannelAccountStagingTokenUpdateRequestSchema = Type.Object(
  {
    accountName: Type.Optional(
      Type.String({
        description:
          'A string representing the name of the account associated with the staging token.',
        examples: [null],
      }),
    ),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
  },
  { ref: 'PublicChannelAccountStagingTokenUpdateRequest', examples: [null] },
)

export type PublicChannelAccountStagingTokenUpdateRequest = Static<
  typeof PublicChannelAccountStagingTokenUpdateRequestSchema
>

export const PublicChannelAccountUpdateRequestSchema = Type.Object(
  {
    authorized: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the channel account is authorized.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the channel account.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicChannelAccountUpdateRequest', examples: [null] },
)

export type PublicChannelAccountUpdateRequest = Static<
  typeof PublicChannelAccountUpdateRequestSchema
>

export const PublicChannelIntegrationChannelCreateSchema = Type.Object(
  {
    capabilities: Type.Record(Type.String(), Type.Object({}, { examples: [null] }), {
      description:
        'An object that defines the capabilities of the channel, with additional properties as key-value pairs.',
      examples: [null],
    }),
    channelAccountConnectionRedirectUrl: Type.Optional(
      Type.String({
        description:
          'A string representing the URL to which users will be redirected to connect their channel account.',
        examples: [null],
      }),
    ),
    channelDescription: Type.Optional(
      Type.String({
        description: 'A string providing a description of the channel.',
        examples: [null],
      }),
    ),
    channelLogoUrl: Type.Optional(
      Type.String({
        description: "A string representing the URL of the channel's logo.",
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'A string representing the name of the channel.',
      examples: [null],
    }),
    webhookUrl: Type.Optional(
      Type.String({
        description: 'A string representing the URL to which webhook events will be sent.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicChannelIntegrationChannelCreate', examples: [null] },
)

export type PublicChannelIntegrationChannelCreate = Static<
  typeof PublicChannelIntegrationChannelCreateSchema
>

export const PublicChannelIntegrationChannelPatchSchema = Type.Object(
  {
    capabilities: Type.Record(Type.String(), Type.Object({}, { examples: [null] }), {
      description:
        'An object that defines the capabilities of the channel. This can include various properties that describe what the channel can do.',
      examples: [null],
    }),
    channelAccountConnectionRedirectUrl: Type.Object(
      {},
      {
        description:
          'An object representing the URL used to redirect for channel account connection.',
        examples: [null],
      },
    ),
    channelDescription: Type.Object(
      {},
      { description: 'An object containing the description of the channel.', examples: [null] },
    ),
    channelLogoUrl: Type.Object(
      {},
      { description: "An object representing the URL of the channel's logo.", examples: [null] },
    ),
    name: Type.Object(
      {},
      { description: 'An object representing the name of the channel.', examples: [null] },
    ),
    webhookUrl: Type.Object(
      {},
      {
        description: 'An object representing the URL for the webhook associated with the channel.',
        examples: [null],
      },
    ),
  },
  { ref: 'PublicChannelIntegrationChannelPatch', examples: [null] },
)

export type PublicChannelIntegrationChannelPatch = Static<
  typeof PublicChannelIntegrationChannelPatchSchema
>

export const PublicChannelIntegrationMessageUpdateRequestSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description: 'A string containing an error message, if applicable.',
        examples: [null],
      }),
    ),
    statusType: Type.Union([Type.Literal('FAILED'), Type.Literal('READ'), Type.Literal('SENT')], {
      description: 'Valid status are SENT, FAILED, and READ',
      examples: [null],
    }),
  },
  { ref: 'PublicChannelIntegrationMessageUpdateRequest', examples: [null] },
)

export type PublicChannelIntegrationMessageUpdateRequest = Static<
  typeof PublicChannelIntegrationMessageUpdateRequestSchema
>

export const PublicClientSchema = Type.Object(
  {
    clientType: Type.Union(
      [
        Type.Literal('HUBSPOT'),
        Type.Literal('INTEGRATION'),
        Type.Literal('SYSTEM'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          "The type of client interacting with the API. Valid values include 'HUBSPOT', 'SYSTEM', 'INTEGRATION', and 'UNKNOWN'.",
        examples: [null],
      },
    ),
    integrationAppId: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier for the integration application associated with this client. It is an integer value.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicClient', examples: [null] },
)

export type PublicClient = Static<typeof PublicClientSchema>

export const PublicContactSchema = Type.Object(
  {
    contactProfile: ContactProfileSchema,
    type: Type.Optional(
      Type.Literal('CONTACT', {
        description:
          "A string indicating the type of the component, which is 'CONTACT' by default.",
        examples: [null],
        default: 'CONTACT',
      }),
    ),
  },
  { ref: 'PublicContact', examples: [null] },
)

export type PublicContact = Static<typeof PublicContactSchema>

export const PublicFileSchema = Type.Object(
  {
    fileId: Type.String({
      description: 'A string representing the unique identifier for the file.',
      examples: [null],
    }),
    fileUsageType: Type.Union(
      [
        Type.Literal('AUDIO'),
        Type.Literal('IMAGE'),
        Type.Literal('OTHER'),
        Type.Literal('STICKER'),
        Type.Literal('VOICE_RECORDING'),
      ],
      {
        description:
          "A string specifying the usage type of the file, which can be 'STICKER', 'VOICE_RECORDING', 'IMAGE', 'AUDIO', or 'OTHER'.",
        examples: [null],
      },
    ),
    name: Type.Optional(
      Type.String({ description: 'A string containing the name of the file.', examples: [null] }),
    ),
    type: Type.Optional(
      Type.Literal('FILE', {
        description: "A string indicating the type of the attachment, which is always 'FILE'.",
        examples: [null],
        default: 'FILE',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A string containing the URL where the file can be accessed.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicFile', examples: [null] },
)

export type PublicFile = Static<typeof PublicFileSchema>

export const PublicLocationSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'A string representing the address of the location.',
        examples: [null],
      }),
    ),
    latitude: Type.Number({
      description: 'A number representing the latitude of the location.',
      examples: [null],
    }),
    longitude: Type.Number({
      description: 'A number representing the longitude of the location.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the location.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('LOCATION', {
        description: "A string that specifies the type of the component, which is 'LOCATION'.",
        examples: [null],
        default: 'LOCATION',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'A string representing a URL associated with the location.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicLocation', examples: [null] },
)

export type PublicLocation = Static<typeof PublicLocationSchema>

export const PublicUnsupportedContentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('UNSUPPORTED_CONTENT', {
        description:
          "A string that specifies the type of unsupported content. The default and only valid value is 'UNSUPPORTED_CONTENT'.",
        examples: [null],
        default: 'UNSUPPORTED_CONTENT',
      }),
    ),
  },
  { ref: 'PublicUnsupportedContent', examples: [null] },
)

export type PublicUnsupportedContent = Static<typeof PublicUnsupportedContentSchema>

export const PublicMessageHeaderSchema = Type.Object(
  {
    fileId: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of an associated file, formatted as an int64.',
        examples: [null],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'A string containing the text content of the message header.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('MESSAGE_HEADER', {
        description:
          "A string indicating the type of message header. The default and only valid value is 'MESSAGE_HEADER'.",
        examples: [null],
        default: 'MESSAGE_HEADER',
      }),
    ),
  },
  { ref: 'PublicMessageHeader', examples: [null] },
)

export type PublicMessageHeader = Static<typeof PublicMessageHeaderSchema>

export const PublicQuickRepliesSchema = Type.Object(
  {
    allowMultiSelect: Type.Boolean({
      description:
        'A boolean indicating whether multiple quick replies can be selected by the user.',
      examples: [null],
    }),
    allowUserInput: Type.Boolean({
      description:
        'A boolean indicating whether the user is allowed to input their own response in addition to selecting from the quick replies.',
      examples: [null],
    }),
    quickReplies: Type.Array(QuickReplySchema, {
      description:
        'An array of QuickReply objects, each representing a single quick reply option available to the user.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('QUICK_REPLIES', {
        description: "A string indicating the type of the component, which is 'QUICK_REPLIES'.",
        examples: [null],
        default: 'QUICK_REPLIES',
      }),
    ),
  },
  { ref: 'PublicQuickReplies', examples: [null] },
)

export type PublicQuickReplies = Static<typeof PublicQuickRepliesSchema>

export const PublicWhatsAppTemplateMetadataSchema = Type.Object(
  {
    contentId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the content ID associated with the template. This is a 64-bit integer.',
        examples: [null],
      }),
    ),
    crmObjectIds: Type.Record(Type.String(), Type.Integer({ examples: [null] }), {
      description:
        'An object mapping CRM object types to their respective IDs, where each ID is a 64-bit integer.',
      examples: [null],
    }),
    mappedTemplateId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the ID of the mapped template. This is a 64-bit integer.',
        examples: [null],
      }),
    ),
    parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing key-value pairs of parameters used for template customization, where each value is a string.',
      examples: [null],
    }),
    rootMicId: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the root message interaction context ID. This is a 64-bit integer.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('WHATSAPP_TEMPLATE_METADATA', {
        description:
          "A string indicating the type of metadata, which is 'WHATSAPP_TEMPLATE_METADATA'.",
        examples: [null],
        default: 'WHATSAPP_TEMPLATE_METADATA',
      }),
    ),
  },
  { ref: 'PublicWhatsAppTemplateMetadata', examples: [null] },
)

export type PublicWhatsAppTemplateMetadata = Static<typeof PublicWhatsAppTemplateMetadataSchema>

export const PublicSocialMetadataAttachmentSchema = Type.Object(
  {
    socialMetadata: SocialMetadataSchema,
    type: Type.Optional(
      Type.Literal('SOCIAL_MEDIA_METADATA', {
        description:
          "A string indicating the type of attachment, which is 'SOCIAL_MEDIA_METADATA'.",
        examples: [null],
        default: 'SOCIAL_MEDIA_METADATA',
      }),
    ),
  },
  { ref: 'PublicSocialMetadataAttachment', examples: [null] },
)

export type PublicSocialMetadataAttachment = Static<typeof PublicSocialMetadataAttachmentSchema>

export const PublicRecipientSchema = Type.Object(
  {
    actorId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier of the actor associated with the recipient.',
        examples: [null],
      }),
    ),
    deliveryIdentifier: PublicDeliveryIdentifierSchema,
    name: Type.Optional(
      Type.String({
        description: 'A string representing the name of the recipient.',
        examples: [null],
      }),
    ),
    recipientField: Type.Optional(
      Type.String({
        description: 'A string representing a specific field related to the recipient.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicRecipient', examples: [null] },
)

export type PublicRecipient = Static<typeof PublicRecipientSchema>

export const PublicSenderSchema = Type.Object(
  {
    actorId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the sender, represented as a string.',
        examples: [null],
      }),
    ),
    deliveryIdentifier: Type.Optional(PublicDeliveryIdentifierSchema),
    name: Type.Optional(
      Type.String({
        description: 'The name of the sender, represented as a string.',
        examples: [null],
      }),
    ),
    senderField: Type.Optional(
      Type.String({
        description:
          'A string field associated with the sender, its specific use is not detailed in the spec.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicSender', examples: [null] },
)

export type PublicSender = Static<typeof PublicSenderSchema>

export const PublicMessageFailureDetailsSchema = Type.Object(
  {
    errorMessage: Type.Optional(
      Type.String({
        description:
          'A string containing a human-readable description of the error that occurred during message delivery.',
        examples: [null],
      }),
    ),
    errorMessageTokens: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing key-value pairs where each key is a token name and each value is a string. These tokens provide additional context or details related to the error message.',
      examples: [null],
    }),
  },
  { ref: 'PublicMessageFailureDetails', examples: [null] },
)

export type PublicMessageFailureDetails = Static<typeof PublicMessageFailureDetailsSchema>

export const PublicMessageStatusSchema = Type.Object(
  {
    failureDetails: Type.Optional(PublicMessageFailureDetailsSchema),
    statusType: Type.Union(
      [
        Type.Literal('FAILED'),
        Type.Literal('READ'),
        Type.Literal('RECEIVED'),
        Type.Literal('SENT'),
      ],
      {
        description:
          "The current status of the message. Valid values include 'SENT', 'FAILED', 'RECEIVED', and 'READ'.",
        examples: [null],
      },
    ),
  },
  { ref: 'PublicMessageStatus', examples: [null] },
)

export type PublicMessageStatus = Static<typeof PublicMessageStatusSchema>

export const PublicConversationsMessageSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether the message is archived.',
      examples: [null],
    }),
    attachments: Type.Array(
      Type.Union(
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
        { examples: [null] },
      ),
      {
        description:
          'An array of attachments included with the message, which can be files, locations, contacts, or other supported types.',
        examples: [null],
      },
    ),
    channelAccountId: Type.String({
      description: 'The identifier of the channel account associated with the message.',
      examples: [null],
    }),
    channelId: Type.String({
      description: 'The identifier of the channel through which the message was sent.',
      examples: [null],
    }),
    client: PublicClientSchema,
    conversationsThreadId: Type.String({
      description: 'The identifier for the conversation thread to which this message belongs.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the message was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.String({
      description: 'The identifier of the user or system that created the message.',
      examples: [null],
    }),
    direction: Type.Union([Type.Literal('INCOMING'), Type.Literal('OUTGOING')], {
      description: "The direction of the message, either 'INCOMING' or 'OUTGOING'.",
      examples: [null],
    }),
    id: Type.String({ description: 'The unique identifier for the message.', examples: [null] }),
    inReplyToId: Type.Optional(
      Type.String({
        description:
          'The identifier of the message to which this message is a reply, if applicable.',
        examples: [null],
      }),
    ),
    recipients: Type.Array(PublicRecipientSchema, {
      description: 'An array of recipients of the message, each containing recipient details.',
      examples: [null],
    }),
    richText: Type.Optional(
      Type.String({
        description: 'The rich text content of the message, if available.',
        examples: [null],
      }),
    ),
    senders: Type.Array(PublicSenderSchema, {
      description:
        'An array of senders associated with the message, each containing sender details.',
      examples: [null],
    }),
    status: Type.Optional(PublicMessageStatusSchema),
    subject: Type.Optional(
      Type.String({ description: 'The subject of the message, if applicable.', examples: [null] }),
    ),
    text: Type.String({ description: 'The plain text content of the message.', examples: [null] }),
    truncationStatus: Type.Union(
      [
        Type.Literal('NOT_TRUNCATED'),
        Type.Literal('TRUNCATED'),
        Type.Literal('TRUNCATED_TO_MOST_RECENT_REPLY'),
      ],
      {
        description:
          "Indicates whether the message content is truncated. Valid values are 'NOT_TRUNCATED', 'TRUNCATED_TO_MOST_RECENT_REPLY', and 'TRUNCATED'.",
        examples: [null],
      },
    ),
    type: Type.Optional(
      Type.Literal('MESSAGE', {
        description: "The type of the message, which is always 'MESSAGE'.",
        examples: [null],
        default: 'MESSAGE',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the message was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicConversationsMessage', examples: [null] },
)

export type PublicConversationsMessage = Static<typeof PublicConversationsMessageSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
