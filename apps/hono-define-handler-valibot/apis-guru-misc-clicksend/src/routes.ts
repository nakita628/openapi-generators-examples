import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptableImportFieldsSchema = v.any()

export type AcceptableImportFields = v.InferOutput<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = v.any()

export type AccountActivation = v.InferOutput<typeof AccountActivationSchema>

export const AccountCollectionSchema = v.any()

export type AccountCollection = v.InferOutput<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = v.any()

export type AllowedFromEmailAddresses = v.InferOutput<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = v.any()

export type BuyDedicatedNumber = v.InferOutput<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = v.any()

export type CSVImportFilePreview = v.InferOutput<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = v.any()

export type CalculatePrice = v.InferOutput<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = v.any()

export type CalculatePriceForSMSCampaign = v.InferOutput<typeof CalculatePriceForSMSCampaignSchema>

export const CalculatePricingSchema = v.any()

export type CalculatePricing = v.InferOutput<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = v.any()

export type CancelScheduledMessages = v.InferOutput<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = v.any()

export type CancelVoiceCalls = v.InferOutput<typeof CancelVoiceCallsSchema>

export const ContactSchema = v.any()

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactCollectionSchema = v.any()

export type ContactCollection = v.InferOutput<typeof ContactCollectionSchema>

export const ContactListSchema = v.any()

export type ContactList = v.InferOutput<typeof ContactListSchema>

export const ContactListCollectionSchema = v.any()

export type ContactListCollection = v.InferOutput<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = v.any()

export type ContactSuggestions = v.InferOutput<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = v.any()

export type CountryCollection = v.InferOutput<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = v.any()

export type CreateSMSCampaign = v.InferOutput<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = v.any()

export type CreditCardInfo = v.InferOutput<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = v.any()

export type DeliveryIssues = v.InferOutput<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = v.any()

export type DeliveryReceipts = v.InferOutput<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = v.any()

export type DetectAddress = v.InferOutput<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = v.any()

export type DirectMailCampaign = v.InferOutput<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = v.any()

export type EmailToSMSAllowedAddress = v.InferOutput<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = v.any()

export type EmailToSMSAllowedAddressObject = v.InferOutput<
  typeof EmailToSMSAllowedAddressObjectSchema
>

export const EmailCampaignsSchema = v.any()

export type EmailCampaigns = v.InferOutput<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = v.any()

export type EmailDeliveryReceiptRules = v.InferOutput<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = v.any()

export type ExistingSMSCampaigns = v.InferOutput<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = v.any()

export type ExportContacts = v.InferOutput<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = v.any()

export type ExportPostLetterHistory = v.InferOutput<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = v.any()

export type ExportPostcardHistory = v.InferOutput<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = v.any()

export type FaxDeliveryReceiptRules = v.InferOutput<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = v.any()

export type FaxHistory = v.InferOutput<typeof FaxHistorySchema>

export const ForgotPasswordSchema = v.any()

export type ForgotPassword = v.InferOutput<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = v.any()

export type ForgotUsername = v.InferOutput<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = v.any()

export type GetCountryPricing = v.InferOutput<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = v.any()

export type GetPostLetterHistory = v.InferOutput<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = v.any()

export type GetPostcardHistory = v.InferOutput<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = v.any()

export type GetSMSStatistics = v.InferOutput<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = v.any()

export type GetVoiceStatistics = v.InferOutput<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = v.any()

export type GetAllDedicatedNumbers = v.InferOutput<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = v.any()

export type ImportContacts = v.InferOutput<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = v.any()

export type InboundFaxRules = v.InferOutput<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = v.any()

export type InboundMMS = v.InferOutput<typeof InboundMMSSchema>

export const InboundSMSSchema = v.any()

export type InboundSMS = v.InferOutput<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = v.any()

export type InboundSMSRules = v.InferOutput<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = v.any()

export type MMSHistory = v.InferOutput<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = v.any()

export type MasterTemplateCategories = v.InferOutput<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = v.any()

export type MasterTemplates = v.InferOutput<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = v.any()

export type PostCodeSearch = v.InferOutput<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = v.any()

export type PostReturnAddress = v.InferOutput<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = v.any()

export type ReferralAccounts = v.InferOutput<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = v.any()

export type RemoveDuplicateContacts = v.InferOutput<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = v.any()

export type RemoveOptedOutContacts = v.InferOutput<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = v.any()

export type Reseller = v.InferOutput<typeof ResellerSchema>

export const ResellerAccountSchema = v.any()

export type ResellerAccount = v.InferOutput<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = v.any()

export type ResellerAccounts = v.InferOutput<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = v.any()

export type ResellerSubdomain = v.InferOutput<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = v.any()

export type SDKDownload = v.InferOutput<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = v.any()

export type SMSDeliveryReceiptRules = v.InferOutput<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = v.any()

export type SMSHistory = v.InferOutput<typeof SMSHistorySchema>

export const SearchContactsListsSchema = v.any()

export type SearchContactsLists = v.InferOutput<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = v.any()

export type SearchDedicatedNumbersByCountry = v.InferOutput<
  typeof SearchDedicatedNumbersByCountrySchema
>

export const SendFaxSchema = v.any()

export type SendFax = v.InferOutput<typeof SendFaxSchema>

export const SendPostLetterSchema = v.any()

export type SendPostLetter = v.InferOutput<typeof SendPostLetterSchema>

export const SendPostcardSchema = v.any()

export type SendPostcard = v.InferOutput<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = v.any()

export type SendAVoiceCallTextToSpeech = v.InferOutput<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = v.any()

export type SendAnMMS = v.InferOutput<typeof SendAnMMSSchema>

export const SendAnSMSSchema = v.any()

export type SendAnSMS = v.InferOutput<typeof SendAnSMSSchema>

export const StrippedStringsSchema = v.any()

export type StrippedStrings = v.InferOutput<typeof StrippedStringsSchema>

export const SubaccountSchema = v.any()

export type Subaccount = v.InferOutput<typeof SubaccountSchema>

export const SubaccountCollectionSchema = v.any()

export type SubaccountCollection = v.InferOutput<typeof SubaccountCollectionSchema>

export const TemplatesSchema = v.any()

export type Templates = v.InferOutput<typeof TemplatesSchema>

export const TimezonesSchema = v.any()

export type Timezones = v.InferOutput<typeof TimezonesSchema>

export const TransactionalEmailSchema = v.any()

export type TransactionalEmail = v.InferOutput<typeof TransactionalEmailSchema>

export const TransferContactSchema = v.any()

export type TransferContact = v.InferOutput<typeof TransferContactSchema>

export const URLShorteningSchema = v.any()

export type URLShortening = v.InferOutput<typeof URLShorteningSchema>

export const UploadImageSchema = v.any()

export type UploadImage = v.InferOutput<typeof UploadImageSchema>

export const UploadAFileSchema = v.any()

export type UploadAFile = v.InferOutput<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = v.any()

export type UserEmailTemplates = v.InferOutput<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = v.any()

export type VerifyForgotPassword = v.InferOutput<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = v.any()

export type VoiceDeliveryReceiptRules = v.InferOutput<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = v.any()

export type VoiceHistory = v.InferOutput<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = v.any()

export type VoiceLanguages = v.InferOutput<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description("Your URL if using the push option or 'poll' if using the pull option."),
          ),
        }),
        v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
      ),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
          from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
          list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
          name: v.pipe(v.string(), v.description('The name of the sender.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
          template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
        }),
        v.metadata({
          examples: [
            {
              body: '<p>This is a test</p>',
              from_email_address_id: 2,
              from_name: 'From name',
              list_id: 456,
              name: 'John Doe',
              subject: 'Lorem Ipsum',
              template_id: 31,
            },
          ],
        }),
      ),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Client country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        }),
      ),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          address_city: v.pipe(v.string(), v.description('Your address city.')),
          address_country: v.pipe(
            v.string(),
            v.description('Two-letter country code defined in ISO 3166.'),
          ),
          address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
          address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
          address_name: v.pipe(v.string(), v.description('Your address name.')),
          address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
          address_state: v.pipe(v.string(), v.description('Your address state.')),
        }),
        v.metadata({
          examples: [
            {
              address_city: 'Flynn',
              address_country: 'AU',
              address_line_1: 'Maritime Avenue',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: 6302,
              address_state: 'WA',
            },
          ],
        }),
      ),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action')),
          action_address: v.pipe(v.string(), v.description('Action Address')),
          dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
          enabled: v.pipe(v.number(), v.description('Enable')),
          rule_name: v.pipe(v.string(), v.description('Rule Name')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'email@domain.com',
              dedicated_number: '+61298441484',
              enabled: 1,
              rule_name: 'Rule Name',
            },
          ],
        }),
      ),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          action: v.pipe(v.string(), v.description('Action.')),
          action_address: v.pipe(v.string(), v.description('Action Address.')),
          enabled: v.pipe(v.number(), v.description('Enabled.')),
          match_type: v.pipe(
            v.number(),
            v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
          ),
          rule_name: v.pipe(v.string(), v.description('Rule Name.')),
        }),
        v.metadata({
          examples: [
            {
              action: 'EMAIL_FIXED',
              action_address: 'john@doe.com',
              enabled: 1,
              match_type: 3,
              rule_name: 'My Rule',
            },
          ],
        }),
      ),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.object({
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          from: v.optional(
            v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description('An email address where the reply should be emailed to.'),
            ),
          ),
          list_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              ),
            ),
          ),
          messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
          schedule: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              ),
            ),
          ),
          source: v.optional(
            v.pipe(
              v.string(),
              v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
            ),
          ),
          to: v.pipe(
            v.string(),
            v.description(
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
                },
              ],
            },
          ],
        }),
      ),
    },
  },
}

export const getAccountHandler = defineHandler({})

export const putAccountHandler = defineHandler({
  json: v.pipe(
    v.object({
      account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
      country: v.pipe(v.string(), v.description('Your country.')),
      password: v.pipe(v.string(), v.description('Your password.')),
      private_uploads: v.optional(
        v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
      ),
      setting_sms_hide_business_name: v.optional(
        v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
      ),
      setting_sms_hide_your_number: v.optional(
        v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
      ),
      timezone: v.pipe(v.string(), v.description('Timezone.')),
      user_email: v.pipe(v.string(), v.description('Your email.')),
      user_first_name: v.pipe(v.string(), v.description('Your first name.')),
      user_last_name: v.pipe(v.string(), v.description('Your last name.')),
      user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      username: v.pipe(v.string(), v.description('Your username.')),
    }),
    v.metadata({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'AU',
          password: 'pass',
          private_uploads: 1,
          setting_sms_hide_business_name: 1,
          setting_sms_hide_your_number: 0,
          timezone: 'Australia/Melbourne',
          user_email: 'johndoe@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1002',
          username: 'johndoe',
        },
      ],
    }),
  ),
})

export const postAccountHandler = defineHandler({
  json: v.pipe(
    v.object({
      account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
      country: v.pipe(v.string(), v.description('Your country.')),
      password: v.pipe(v.string(), v.description('Your password.')),
      user_email: v.pipe(v.string(), v.description('Your email.')),
      user_first_name: v.pipe(v.string(), v.description('Your first name.')),
      user_last_name: v.pipe(v.string(), v.description('Your last name.')),
      user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      username: v.pipe(v.string(), v.description('Your username.')),
    }),
    v.metadata({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'US',
          password: 'pass',
          user_email: 'johndoe1@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1001',
          username: 'johndoe1',
        },
      ],
    }),
  ),
})

export const getAccountUsageYearMonthTypeHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    type: v.string(),
  }),
})

export const putAccountVerifySendHandler = defineHandler({
  json: v.pipe(
    v.partial(v.object({ country: v.string(), type: v.string(), user_phone: v.string() })),
    v.metadata({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
  ),
})

export const putAccountVerifyVerifyActivationTokenHandler = defineHandler({
  param: v.object({ activation_token: v.string() }),
})

export const getAutomationsEmailReceiptHandler = defineHandler({})

export const postAutomationsEmailReceiptHandler = defineHandler({
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'URL',
          action_address: 'http://yourdomain.com',
          enabled: 1,
          match_type: 0,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const getAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description('Action.')),
        action_address: v.pipe(v.string(), v.description('Action Address.')),
        enabled: v.pipe(v.number(), v.description('Enabled.')),
        match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
        rule_name: v.pipe(v.string(), v.description('Rule Name.')),
      }),
    ),
    v.metadata({
      examples: [
        {
          action: 'URL',
          action_address: 'http://yourdomain.com',
          enabled: 1,
          match_type: 0,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const deleteAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getAutomationsFaxInboundHandler = defineHandler({})

export const postAutomationsFaxInboundHandler = defineHandler({
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action')),
      action_address: v.pipe(v.string(), v.description('Action Address')),
      dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
      enabled: v.pipe(v.number(), v.description('Enable')),
      rule_name: v.pipe(v.string(), v.description('Rule Name')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'email@domain.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          rule_name: 'Rule Name',
        },
      ],
    }),
  ),
})

export const getAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: v.object({
    inbound_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: v.object({
    inbound_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action')),
      action_address: v.pipe(v.string(), v.description('Action Address')),
      dedicated_number: v.pipe(v.string(), v.description('Decicated Number')),
      enabled: v.pipe(v.number(), v.description('Enable')),
      rule_name: v.pipe(v.string(), v.description('Rule Name')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'email@domain.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          rule_name: 'Rule Name',
        },
      ],
    }),
  ),
})

export const deleteAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: v.object({
    inbound_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getAutomationsFaxReceiptsHandler = defineHandler({})

export const postAutomationsFaxReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 2,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const getAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description('Action.')),
        action_address: v.pipe(v.string(), v.description('Action Address.')),
        enabled: v.pipe(v.number(), v.description('Enabled.')),
        match_type: v.pipe(v.number(), v.description('Match Type. 0=All reports.')),
        rule_name: v.pipe(v.string(), v.description('Rule Name.')),
      }),
    ),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 1,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const deleteAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getAutomationsSmsInboundHandler = defineHandler({})

export const postAutomationsSmsInboundIndexHandler = defineHandler({
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      dedicated_number: v.pipe(v.number(), v.description('Dedicated Number.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      message_search_term: v.pipe(v.string(), v.description('Message Search Term.')),
      message_search_type: v.pipe(
        v.number(),
        v.description(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
      ),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          message_search_term: 'My Search Term',
          message_search_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const getAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: v.object({
    inbound_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: v.object({
    inbound_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      dedicated_number: v.pipe(v.string(), v.description('Dedicated Number')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      message_search_term: v.pipe(v.string(), v.description('Message Search Term.')),
      message_search_type: v.pipe(
        v.number(),
        v.description(
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          dedicated_number: '+61298441484',
          enabled: 1,
          message_search_term: 'My Search Term',
          message_search_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const deleteAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: v.object({
    inbound_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getAutomationsSmsReceiptsHandler = defineHandler({})

export const postAutomationsSmsReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      match_type: v.pipe(
        v.number(),
        v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
      ),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const getAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: v.object({
    receipt_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: v.object({
    receipt_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      match_type: v.pipe(
        v.number(),
        v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
      ),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const deleteAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: v.object({
    receipt_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getAutomationsVoiceReceiptsHandler = defineHandler({})

export const postAutomationsVoiceReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      match_type: v.pipe(
        v.number(),
        v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
      ),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const getAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: v.object({
    receipt_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: v.object({
    receipt_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      action: v.pipe(v.string(), v.description('Action.')),
      action_address: v.pipe(v.string(), v.description('Action Address.')),
      enabled: v.pipe(v.number(), v.description('Enabled.')),
      match_type: v.pipe(
        v.number(),
        v.description('Match Type. 0=All reports, 1=Only failed, 2=Only successful.'),
      ),
      rule_name: v.pipe(v.string(), v.description('Rule Name.')),
    }),
    v.metadata({
      examples: [
        {
          action: 'EMAIL_FIXED',
          action_address: 'john@doe.com',
          enabled: 1,
          match_type: 3,
          rule_name: 'My Rule',
        },
      ],
    }),
  ),
})

export const deleteAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: v.object({
    receipt_rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getContactSuggestionsHandler = defineHandler({})

export const getCountriesHandler = defineHandler({})

export const getDeliveryIssuesHandler = defineHandler({})

export const postDeliveryIssuesHandler = defineHandler({
  json: v.pipe(
    v.object({
      client_comments: v.optional(v.pipe(v.string(), v.description("The user's comments."))),
      description: v.pipe(v.string(), v.description('The description of the message.')),
      email_address: v.pipe(v.string(), v.description("The user's email address.")),
      message_id: v.pipe(v.string(), v.description('The message id of the message.')),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          client_comments: 'test',
          description: 'This is a test',
          email_address: 'john_doe@user.com',
          message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
          type: 'SMS',
        },
      ],
    }),
  ),
})

export const getEmailCampaignsHandler = defineHandler({})

export const postEmailCampaignsPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
      from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
      list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
      name: v.pipe(v.string(), v.description('The name of the sender.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
      template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
    }),
    v.metadata({
      examples: [
        {
          body: '<p>This is a test</p>',
          from_email_address_id: 2,
          from_name: 'From name',
          list_id: 456,
          name: 'John Doe',
          subject: 'Lorem Ipsum',
          template_id: 31,
        },
      ],
    }),
  ),
})

export const postEmailCampaignsSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
      from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
      list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
      name: v.pipe(v.string(), v.description('The name of the sender.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
      template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
    }),
    v.metadata({
      examples: [
        {
          body: '<p>This is a test</p>',
          from_email_address_id: 2,
          from_name: 'From name',
          list_id: 456,
          name: 'John Doe',
          subject: 'Lorem Ipsum',
          template_id: 31,
        },
      ],
    }),
  ),
})

export const getEmailCampaignsCampaignIdHistoryHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: v.object({
    email_campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: v.object({
    email_campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        from_email_address_id: v.pipe(v.number(), v.description('The allowed email address id.')),
        from_name: v.pipe(v.string(), v.description('The name that will appear on the email.')),
        list_id: v.pipe(v.number(), v.description('The list id you want to access.')),
        name: v.pipe(v.string(), v.description('The name of the sender.')),
        schedule: v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
        subject: v.pipe(v.string(), v.description('The subject of the email campaign.')),
        template_id: v.pipe(v.number(), v.description('The template id you want to use.')),
      }),
    ),
    v.metadata({
      examples: [
        {
          body: '<p>This is a test</p>',
          from_email_address_id: 2,
          from_name: 'From name',
          list_id: 456,
          name: 'John Doe',
          subject: 'Lorem Ipsum',
          template_id: 31,
        },
      ],
    }),
  ),
})

export const putEmailCampaignsEmailCampaignIdCancelHandler = defineHandler({
  param: v.object({
    email_campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putEmailAddressVerifyEmailAddressIdSendHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putEmailAddressVerifyEmailAddressIdVerifyActivationTokenHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    activation_token: v.string(),
  }),
})

export const getEmailAddressesHandler = defineHandler({})

export const postEmailAddressesHandler = defineHandler({
  json: v.pipe(
    v.object({
      Body: v.optional(
        v.pipe(v.string(), v.description('{\n    "email_address" : "test222@user.com"\n}')),
      ),
      email_address: v.pipe(v.string(), v.description('Your email.')),
    }),
    v.metadata({ examples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
  ),
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getEmailHistoryHandler = defineHandler({})

export const getEmailHistoryExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getEmailMasterTemplatesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesCategoryIdHandler = defineHandler({
  param: v.object({ category_id: v.string() }),
})

export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesHandler = defineHandler({
  param: v.object({ category_id: v.string() }),
})

export const getEmailMasterTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
})

export const postEmailPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      attachments: v.pipe(
        v.array(v.any()),
        v.description('The attachments of the email. See sample request for more details.'),
      ),
      bcc: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description('The bcc of the email. See sample request for more details.'),
        ),
      ),
      body: v.pipe(v.string(), v.description('The content of the email.')),
      cc: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description('The cc of the email. See sample request for more details.'),
        ),
      ),
      'from.email_address_id': v.pipe(v.number(), v.description("The sender's email address id.")),
      'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
      subject: v.pipe(v.string(), v.description('The subject of the email.')),
      to: v.pipe(
        v.array(v.any()),
        v.description('The recipients of the email. See sample request for more details.'),
      ),
    }),
    v.metadata({
      examples: [
        {
          attachments: [
            {
              content: '<string>',
              content_id: '<string>',
              disposition: '<string>',
              filename: '<string>',
              type: '<string>',
            },
          ],
          bcc: [{ email: '<string>', name: '<string>' }],
          body: '<string>|required',
          cc: [{ email: '<string>', name: '<string>' }],
          from: { email_address_id: '<integer>|required', name: '<string>' },
          schedule: '<integer>',
          subject: '<string>|required',
          to: [{ email: '<string>|required', name: '<string>' }],
        },
      ],
    }),
  ),
})

export const postEmailReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description("Your URL if using the push option or 'poll' if using the pull option."),
      ),
    }),
    v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const postEmailSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      attachments: v.optional(
        v.pipe(v.array(v.any()), v.description('The attachments of the email.')),
      ),
      bcc: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description('The bcc of the email. Follows the same structure as `to`.'),
        ),
      ),
      body: v.pipe(v.string(), v.description('The content of the email.')),
      cc: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description('The cc of the email. Follows the same structure as `to`.'),
        ),
      ),
      'from.email_address_id': v.pipe(v.number(), v.description("The sender's email address ID.")),
      'from.name': v.optional(v.pipe(v.string(), v.description("The sender's name."))),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      to: v.pipe(v.array(v.any()), v.description('The recipients of the email.')),
    }),
    v.metadata({
      examples: [
        {
          attachments: [
            {
              content: 'ZmlsZSBjb250ZW50cw==',
              content_id: 'text',
              disposition: 'attachment',
              filename: 'text.txt',
              type: 'text/plain',
            },
          ],
          bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
          body: 'Lorem ipsum',
          cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
          from: { email_address_id: 1, name: 'Joanne Doe' },
          subject: 'Test subject',
          to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
        },
      ],
    }),
  ),
})

export const getEmailTemplatesHandler = defineHandler({})

export const postEmailTemplatesHandler = defineHandler({
  json: v.pipe(
    v.object({
      template_id_master: v.pipe(
        v.number(),
        v.description('The ID of the master template you want to base on.'),
      ),
      template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
    }),
    v.metadata({ examples: [{ template_id_master: 57, template_name: 'Minions' }] }),
  ),
})

export const postEmailTemplatesImagesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        image: v.pipe(v.string(), v.description('Uploads your selected image file.')),
        url: v.pipe(v.string(), v.description('Uploads the image from the supplied URL.')),
      }),
    ),
    v.metadata({ examples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }] }),
  ),
})

export const getEmailTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putEmailTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({
    body: v.pipe(v.string(), v.description('Your template body.')),
    template_name: v.pipe(v.string(), v.description('The intended name for the new template.')),
  }),
})

export const deleteEmailTemplatesTemplateIdHandler = defineHandler({
  param: v.object({
    template_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getFaxHistoryExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderByHandler = defineHandler({
  param: v.object({
    date_from: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    date_to: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    q: v.string(),
    order_by: v.string(),
  }),
})

export const postFaxPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
      from: v.optional(
        v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
      ),
      from_email: v.optional(
        v.pipe(v.string(), v.description('An email address where the reply should be emailed to.')),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          file_url:
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
          messages: [
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'will@smith.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111111',
            },
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'john@doe.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111122',
            },
          ],
        },
      ],
    }),
  ),
})

export const getFaxReceiptsHandler = defineHandler({})

export const postFaxReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description("Your URL if using the push option or 'poll' if using the pull option."),
      ),
    }),
    v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putFaxReceiptsReadHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        date_before: v.pipe(
          v.number(),
          v.description(
            'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ date_before: 1441958441 }] }),
  ),
})

export const getFaxReceiptsMessageIdHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const postFaxSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
      from: v.optional(
        v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
      ),
      from_email: v.optional(
        v.pipe(v.string(), v.description('An email address where the reply should be emailed to.')),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          file_url:
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
          messages: [
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'will@smith.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111111',
            },
            {
              country: 'AF',
              custom_string: 'custom_string',
              from_email: 'john@doe.com',
              schedule: '1436874701',
              source: 'php',
              to: '+61261111122',
            },
          ],
        },
      ],
    }),
  ),
})

export const putForgotPasswordHandler = defineHandler({
  json: v.pipe(
    v.object({ username: v.pipe(v.string(), v.description('Your username.')) }),
    v.metadata({ examples: [{ username: '0F6pKiiuca' }] }),
  ),
})

export const putForgotPasswordVerifyHandler = defineHandler({
  json: v.pipe(
    v.object({
      activation_token: v.pipe(v.string(), v.description('Your email activation token.')),
      password: v.pipe(v.string(), v.description('Your new password.')),
      subaccount_id: v.pipe(v.number(), v.description('Your subaccount id.')),
    }),
    v.metadata({
      examples: [
        {
          activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
          password: '0F6pKiiuca',
          subaccount_id: 54,
        },
      ],
    }),
  ),
})

export const putForgotUsernameHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        country: v.pipe(
          v.string(),
          v.description(
            'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          ),
        ),
        email: v.pipe(
          v.string(),
          v.description('Your email. This is required if phone_number is not present.'),
        ),
        phone_number: v.pipe(
          v.number(),
          v.description('Your phone number. This is required if email is not present.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
  ),
})

export const getListsHandler = defineHandler({})

export const postListsHandler = defineHandler({
  json: v.pipe(
    v.object({ list_name: v.pipe(v.string(), v.description('Your contact list name.')) }),
    v.metadata({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
  ),
})

export const putListsFromListIdContactsContactIdToListIdHandler = defineHandler({
  param: v.object({
    from_list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    contact_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    to_list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getListsListIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putListsListIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({ list_name: v.pipe(v.string(), v.description('Your new contact list name.')) }),
    ),
    v.metadata({ examples: [{ list_name: 'ListlPJf33ksjP' }] }),
  ),
})

export const deleteListsListIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getListsListIdContactsHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const postListsListIdContactsHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
      address_country: v.optional(
        v.pipe(v.string(), v.description('Contact two-letter country code defined in ISO 3166.')),
      ),
      address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
      address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
      address_postal_code: v.optional(v.pipe(v.string(), v.description('Contact postal code.'))),
      address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
      custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
      custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
      custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
      custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
      email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
      fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
      first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
      last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
      organization_name: v.optional(v.pipe(v.string(), v.description('Your organization name.'))),
      phone_number: v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
    }),
    v.metadata({
      examples: [
        {
          address_city: 'Nevada',
          address_country: 'US',
          address_line_1: 'Block 2',
          address_line_2: 'Cool Bldg.',
          address_postal_code: '36063',
          address_state: 'Las Vegas',
          custom_1: 'Custom 1',
          custom_2: 'Custom 2',
          custom_3: 'Custom 3',
          custom_4: 'Custom 4',
          email: 'ellen@diaz.com',
          fax_number: '+16783270696',
          first_name: 'Ellen',
          last_name: 'Diaz',
          organization_name: 'Awesome Organization',
          phone_number: '+16783270696',
        },
      ],
    }),
  ),
})

export const getListsListIdContactsContactIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    contact_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putListsListIdContactsContactIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    contact_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        address_city: v.pipe(v.string(), v.description('Contact city.')),
        address_country: v.pipe(
          v.string(),
          v.description('Contact two-letter country code defined in ISO 3166.'),
        ),
        address_line_1: v.pipe(v.string(), v.description('Contact address line 1.')),
        address_line_2: v.pipe(v.string(), v.description('Contact address line 2.')),
        address_postal_code: v.pipe(v.string(), v.description('Contact postal code.')),
        address_state: v.pipe(v.string(), v.description('Contact state.')),
        custom_1: v.pipe(v.string(), v.description('Contact custom 1 text.')),
        custom_2: v.pipe(v.string(), v.description('Contact custom 2 text.')),
        custom_3: v.pipe(v.string(), v.description('Contact custom 3 text.')),
        custom_4: v.pipe(v.string(), v.description('Contact custom 4 text.')),
        email: v.pipe(v.string(), v.description('Contact email.')),
        fax_number: v.pipe(v.string(), v.description('Contact fax number.')),
        first_name: v.pipe(v.string(), v.description('Contact firstname.')),
        last_name: v.pipe(v.string(), v.description('Contact lastname.')),
        organization_name: v.pipe(v.string(), v.description('Contact organization name.')),
        phone_number: v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
      }),
    ),
    v.metadata({
      examples: [
        {
          address_city: 'Nevada',
          address_country: 'US',
          address_line_1: 'Block 6',
          address_line_2: 'Cool Bldg.',
          address_postal_code: '36063',
          address_state: 'Las Vegas',
          custom_1: 'Custom S72oJ9Teba',
          custom_2: 'Custom NvrRJrKWeq',
          custom_3: 'Custom 2ws94p1Dop',
          custom_4: 'Custom Ku0AaIS5xb',
          email: 'ellen@diaz.com',
          fax_number: '+16783276356',
          first_name: 'Ellen',
          last_name: 'Diaz',
          organization_name: 'Awesome Organization',
          phone_number: '+16783275492',
        },
      ],
    }),
  ),
})

export const deleteListsListIdContactsContactIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    contact_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getListsListIdExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string(), list_id: v.string() }),
})

export const postListsListIdImportHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      field_order: v.pipe(
        v.array(v.any()),
        v.description('Your field order for your contact import file.'),
      ),
      file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
    }),
    v.metadata({
      examples: [
        {
          field_order: [
            'phone',
            'first_name',
            'last_name',
            'custom1',
            'custom2',
            'custom3',
            'custom4',
            'fax_number',
            'organization_name',
            'email',
            'address_line_1',
            'address_line_2',
            'address_city',
            'address_state',
            'address_postal_code',
            'address_country',
          ],
          file_url: 'http://yourdomain.com/import.csv',
        },
      ],
    }),
  ),
})

export const postListsListIdImportCsvPreviewHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({ file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')) }),
    v.metadata({ examples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }] }),
  ),
})

export const getListsListIdImportFieldsHandler = defineHandler({
  param: v.object({ list_id: v.string() }),
})

export const putListsListIdRemoveDuplicatesHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      fields: v.pipe(
        v.array(v.any()),
        v.description("List of Contact's fields to be used for checking."),
      ),
    }),
    v.metadata({
      examples: [
        { fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'] },
      ],
    }),
  ),
})

export const putListsListIdRemoveOptedOutContactsOptOutListIdHandler = defineHandler({
  param: v.object({
    list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    opt_out_list_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putMmsCancelAllHandler = defineHandler({})

export const getMmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateToHandler = defineHandler({
  param: v.object({
    q: v.string(),
    order_by: v.string(),
    date_from: v.string(),
    date_to: v.string(),
  }),
})

export const postMmsPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your message.')),
      country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
      from_email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
          ),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          media_file: 'http://yourdomain.com/tpLaX6A.gif',
          messages: [
            {
              body: 'This is a test body with special character: 英',
              country: 'AU',
              from: 'test',
              source: 'php',
              subject: 'This is a subject',
              to: '+61437111222',
            },
          ],
        },
      ],
    }),
  ),
})

export const getMmsReceiptsHandler = defineHandler({})

export const putMmsReceiptsReadHandler = defineHandler({})

export const getMmsReceiptsMessageIdHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const postMmsSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your message.')),
      country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The number to send from. Either leave blank or use a ClickSend number only.',
          ),
        ),
      ),
      from_email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
          ),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      media_file: v.pipe(v.string(), v.description('Media file you want to send.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      subject: v.pipe(v.string(), v.description('Subject line. Maximum 20 characters.')),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          media_file: 'http://yourdomain.com/tpLaX6A.gif',
          messages: [
            {
              body: 'This is a test body with special character: 英',
              country: 'AU',
              from: 'test',
              source: 'php',
              subject: 'This is a subject',
              to: '+61437111222',
            },
          ],
        },
      ],
    }),
  ),
})

export const putMmsMessageIdCancelHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const getNumbersHandler = defineHandler({})

export const postNumbersBuyDedicatedNumberHandler = defineHandler({
  param: v.object({ dedicated_number: v.string() }),
})

export const getNumbersSearchCountrySearch1SearchType2Handler = defineHandler({
  param: v.object({
    country: v.string(),
    search: v.string(),
    search_type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getPostDirectMailCampaignsHandler = defineHandler({})

export const postPostDirectMailCampaignsPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      areas: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            'List of location where you want to send your campaign, and the quantity per location.',
          ),
        ),
      ),
      file_urls: v.pipe(
        v.array(v.any()),
        v.description('Campaign file urls. You can submit max 2 file urls.'),
      ),
      name: v.pipe(v.string(), v.description('Campaign name.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      size: v.pipe(v.string(), v.description('Campaign file size. It can be A5 or DL.')),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
    }),
    v.metadata({
      examples: [
        {
          areas: [
            { location_id: 22, quantity: 12 },
            { location_id: 21, quantity: 10 },
            { location_id: 21, quantity: 10 },
          ],
          custom_string: 'Custom String',
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://rest.clicksend.com/files/F3CA1167-381B-47FE-A146-3DF87BE7EEC2.pdf',
          ],
          name: 'My Campaign',
          schedule: 1477384503,
          size: 'A5',
          source: 'My Source',
        },
      ],
    }),
  ),
})

export const postPostDirectMailCampaignsSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      areas: v.optional(
        v.pipe(
          v.array(v.any()),
          v.description(
            'List of location where you want to send your campaign, and the quantity per location.',
          ),
        ),
      ),
      file_urls: v.pipe(
        v.array(v.any()),
        v.description('Campaign file urls. You can submit max 2 file urls.'),
      ),
      name: v.pipe(v.string(), v.description('Campaign name.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      size: v.pipe(v.string(), v.description('Campaign file size. It can be A5 or DL.')),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
    }),
    v.metadata({
      examples: [
        {
          areas: [
            { location_id: 1, quantity: 100 },
            { location_id: 2, quantity: 100 },
            { location_id: 3, quantity: 50 },
          ],
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
          ],
          name: 'My Campaign',
          schedule: 1477032023,
          size: 'A5',
          source: 'wordpress',
        },
      ],
    }),
  ),
})

export const getPostDirectMailLocationsSearchCountryQQueryHandler = defineHandler({
  param: v.object({ country: v.string(), query: v.string() }),
})

export const postPostLettersDetectAddressHandler = defineHandler({
  json: v.union([
    v.pipe(
      v.object({
        content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
      }),
      v.metadata({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
    ),
    v.pipe(
      v.object({
        address: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
      }),
      v.metadata({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
    ),
  ]),
})

export const getPostLettersHistoryHandler = defineHandler({})

export const getPostLettersHistoryExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const postPostLettersPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      colour: v.optional(v.pipe(v.number(), v.description('Is it in colored?'))),
      duplex: v.optional(v.pipe(v.number(), v.description('Is it in duplex?'))),
      file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
      priority_post: v.optional(
        v.pipe(v.number(), v.description('Is it priority? 0 = Not Priority, 1 = Priority.')),
      ),
      recipients: v.optional(v.pipe(v.array(v.any()), v.description('Your recipients.'))),
      template_used: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          colour: 1,
          duplex: 0,
          file_url: 'http://yourdomain.com/file.pdf',
          priority_post: 0,
          recipients: [
            {
              address_city: 'CITY',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: 'Address 2',
              address_name: 'My Home Address',
              address_postal_code: 123456,
              address_state: 'State',
              custom_string: 'Custom kn0ChLhwn6',
              return_address_id: 1,
              schedule: 1449573604,
            },
          ],
          template_used: 1,
        },
      ],
    }),
  ),
})

export const postPostLettersSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      colour: v.optional(
        v.pipe(v.number(), v.description('Is it in colour? 0 = Black and White, 1 = Colour.')),
      ),
      duplex: v.optional(
        v.pipe(v.number(), v.description('Is it in duplex? 0 = Simplex, 1 = Duplex.')),
      ),
      file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
      priority_post: v.optional(
        v.pipe(v.number(), v.description('Is it priority? 0 = Not Priority, 1 = Priority.')),
      ),
      recipients: v.optional(v.pipe(v.array(v.any()), v.description('Your recipients.'))),
      template_used: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          colour: 1,
          duplex: 0,
          file_url: 'http://yourdomain.com/file.pdf',
          priority_post: 0,
          recipients: [
            {
              address_city: 'CITY',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: 'Address 2',
              address_name: 'My Home Address',
              address_postal_code: 123456,
              address_state: 'State',
              custom_string: 'Custom kn0ChLhwn6',
              return_address_id: 1,
              schedule: 1449573604,
            },
          ],
          template_used: 1,
        },
      ],
    }),
  ),
})

export const getPostPostcardsExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getPostPostcardsHistoryHandler = defineHandler({})

export const postPostPostcardsPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      file_urls: v.pipe(
        v.array(v.any()),
        v.description('Postcard file urls. You can submit max 2 file urls.'),
      ),
      recipients: v.pipe(v.array(v.any()), v.description('Your recipients.')),
    }),
    v.metadata({
      examples: [
        {
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
          ],
          recipients: [
            {
              address_city: 'City',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: '123456',
              address_state: 'State',
              custom_string: 'Custom abc123',
              return_address_id: 1,
            },
          ],
        },
      ],
    }),
  ),
})

export const postPostPostcardsSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      file_urls: v.pipe(
        v.array(v.any()),
        v.description('Postcard file urls. You can submit max 2 file urls.'),
      ),
      recipients: v.pipe(v.array(v.any()), v.description('Your recipients.')),
    }),
    v.metadata({
      examples: [
        {
          file_urls: [
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
          ],
          recipients: [
            {
              address_city: 'City',
              address_country: 'AU',
              address_line_1: 'Address 1',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: '123456',
              address_state: 'State',
              custom_string: 'Custom abc123',
              return_address_id: 1,
            },
          ],
        },
      ],
    }),
  ),
})

export const getPostReturnAddressesHandler = defineHandler({})

export const postPostReturnAddressesHandler = defineHandler({
  json: v.pipe(
    v.object({
      address_city: v.pipe(v.string(), v.description('Your address city.')),
      address_country: v.pipe(
        v.string(),
        v.description('Two-letter country code defined in ISO 3166.'),
      ),
      address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
      address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
      address_name: v.pipe(v.string(), v.description('Your address name.')),
      address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
      address_state: v.pipe(v.string(), v.description('Your address state.')),
    }),
    v.metadata({
      examples: [
        {
          address_city: 'Flynn',
          address_country: 'AU',
          address_line_1: 'Maritime Avenue',
          address_line_2: '',
          address_name: 'John Smith',
          address_postal_code: 6302,
          address_state: 'WA',
        },
      ],
    }),
  ),
})

export const getPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: v.object({
    return_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: v.object({
    return_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      address_city: v.pipe(v.string(), v.description('Your address city.')),
      address_country: v.pipe(
        v.string(),
        v.description('Two-letter country code defined in ISO 3166.'),
      ),
      address_line_1: v.pipe(v.string(), v.description('Your address line 1.')),
      address_line_2: v.optional(v.pipe(v.string(), v.description('Your address line 2.'))),
      address_name: v.pipe(v.string(), v.description('Your address name.')),
      address_postal_code: v.pipe(v.number(), v.description('Your address postal code.')),
      address_state: v.pipe(v.string(), v.description('Your address state.')),
    }),
    v.metadata({
      examples: [
        {
          address_city: 'Flynn',
          address_country: 'AU',
          address_line_1: 'Maritime Avenue',
          address_line_2: '',
          address_name: 'John Smith',
          address_postal_code: 6302,
          address_state: 'WA',
        },
      ],
    }),
  ),
})

export const deletePostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: v.object({
    return_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getPricingCountryCurrencyCurrencyHandler = defineHandler({
  param: v.object({ country: v.string(), currency: v.string() }),
})

export const getRechargeCreditCardHandler = defineHandler({})

export const putRechargeCreditCardHandler = defineHandler({
  json: v.pipe(
    v.object({
      bank_name: v.pipe(v.string(), v.description("Your bank's name that issued the credit card.")),
      cvc: v.pipe(v.number(), v.description('Your CVC digits.')),
      expiry_month: v.pipe(v.number(), v.description('Your credit card expiry month.')),
      expiry_year: v.optional(v.pipe(v.number(), v.description('Your credit card expiry year.'))),
      name: v.pipe(v.string(), v.description('Your name.')),
      number: v.optional(v.pipe(v.number(), v.description('Your credit card no.'))),
    }),
    v.metadata({
      examples: [
        {
          bank_name: 'Robotic Banking',
          cvc: '123',
          expiry_month: '05',
          expiry_year: '2016',
          name: 'Roland Robot',
          number: '5520000000000000',
        },
      ],
    }),
  ),
})

export const getRechargePackagesCountryCountryHandler = defineHandler({
  param: v.object({ country: v.string() }),
})

export const putRechargePurchasePackageIdHandler = defineHandler({
  param: v.object({
    package_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getRechargeTransactionsHandler = defineHandler({})

export const getRechargeTransactionsTransactionIdHandler = defineHandler({
  param: v.object({ transaction_id: v.string() }),
})

export const getReferralAccountsHandler = defineHandler({})

export const getResellerHandler = defineHandler({})

export const putResellerHandler = defineHandler({
  json: v.pipe(
    v.object({
      allow_public_signups: v.pipe(v.number(), v.description('Allow public signups.')),
      colour_navigation: v.pipe(v.string(), v.description('Colour navigation.')),
      company_name: v.pipe(v.string(), v.description('Company name.')),
      default_margin: v.pipe(v.number(), v.description('Default margin.')),
      default_margin_numbers: v.pipe(v.number(), v.description('Default margin numbers.')),
      logo_url_dark: v.pipe(v.string(), v.description('Logo URL (dark)')),
      logo_url_light: v.pipe(v.string(), v.description('Logo URL (light)')),
      subdomain: v.pipe(v.string(), v.description('Subdomain.')),
      trial_balance: v.pipe(v.number(), v.description('Trial balance.')),
    }),
    v.metadata({
      examples: [
        {
          allow_public_signups: 1,
          colour_navigation: '#9999FF',
          company_name: 'MyCompany',
          default_margin: 100,
          default_margin_numbers: 150,
          logo_url_dark: 'http://yourdomain.com/dark',
          logo_url_light: 'http://yourdomain.com/light',
          subdomain: 'subdomain',
          trial_balance: 50,
        },
      ],
    }),
  ),
})

export const getResellerAccountsHandler = defineHandler({})

export const postResellerAccountsHandler = defineHandler({
  json: v.pipe(
    v.object({
      account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
      country: v.pipe(v.string(), v.description('Client country.')),
      password: v.pipe(v.string(), v.description('Your password.')),
      user_email: v.pipe(v.string(), v.description('Your email.')),
      user_first_name: v.pipe(v.string(), v.description('Your first name.')),
      user_last_name: v.pipe(v.string(), v.description('Your last name.')),
      user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      username: v.pipe(v.string(), v.description('Your username.')),
    }),
    v.metadata({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'US',
          password: 'pass',
          user_email: 'johndoe2@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1002',
          username: 'johndoe2',
        },
      ],
    }),
  ),
})

export const postResellerAccountsPublicHandler = defineHandler({
  json: v.pipe(
    v.object({
      account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
      country: v.pipe(v.string(), v.description('Client country.')),
      password: v.pipe(v.string(), v.description('Your password.')),
      reseller_user_id: v.pipe(v.number(), v.description('Reseller User ID.')),
      user_email: v.pipe(v.string(), v.description('Your email.')),
      user_first_name: v.pipe(v.string(), v.description('Your first name.')),
      user_last_name: v.pipe(v.string(), v.description('Your last name.')),
      user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      username: v.pipe(v.string(), v.description('Your username.')),
    }),
    v.metadata({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'AU',
          password: 'pass',
          reseller_user_id: 1,
          user_email: 'johnis@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Awesome',
          user_phone: '+61261063270',
          username: 'john_awesome',
        },
      ],
    }),
  ),
})

export const getResellerAccountsClientUserIdHandler = defineHandler({
  param: v.object({
    client_user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putResellerAccountsClientUserIdHandler = defineHandler({
  param: v.object({
    client_user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
      country: v.pipe(v.string(), v.description('Client country.')),
      password: v.pipe(v.string(), v.description('Your password.')),
      user_email: v.pipe(v.string(), v.description('Your email.')),
      user_first_name: v.pipe(v.string(), v.description('Your first name.')),
      user_last_name: v.pipe(v.string(), v.description('Your last name.')),
      user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      username: v.pipe(v.string(), v.description('Your username.')),
    }),
    v.metadata({
      examples: [
        {
          account_name: 'The Awesome Company',
          country: 'US',
          password: 'pass',
          user_email: 'johndoe2@awesome.com',
          user_first_name: 'John',
          user_last_name: 'Doe',
          user_phone: '518-481-1002',
          username: 'johndoe2',
        },
      ],
    }),
  ),
})

export const putResellerTransferCreditHandler = defineHandler({
  json: v.pipe(
    v.object({
      balance: v.pipe(v.number(), v.description('Your amount.')),
      client_user_id: v.pipe(v.string(), v.description('Your client user id.')),
      currency: v.pipe(v.string(), v.description('Your currency.')),
    }),
    v.metadata({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
  ),
})

export const getResellerSubdomainHandler = defineHandler({
  param: v.object({ subdomain: v.string() }),
})

export const getSdkDownloadTypeHandler = defineHandler({ param: v.object({ type: v.string() }) })

export const getSearchContactsListsQQHandler = defineHandler({ param: v.object({ q: v.string() }) })

export const getSmsCampaignsHandler = defineHandler({})

export const postSmsCampaignsPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your campaign message.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
      list_id: v.pipe(v.number(), v.description('Your list id.')),
      name: v.pipe(v.string(), v.description('Your campaign name.')),
    }),
    v.metadata({
      examples: [
        {
          body: '(First Name), this is your new campaign message.',
          from: '+61353787448',
          list_id: 428,
          name: 'My Campaign 1',
        },
      ],
    }),
  ),
})

export const postSmsCampaignsSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your campaign message.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
      list_id: v.pipe(v.number(), v.description('Your list id.')),
      name: v.pipe(v.string(), v.description('Your campaign name.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      url_to_shorten: v.pipe(
        v.string(),
        v.description(
          'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
          from: '+61353787448',
          list_id: 428,
          name: 'My Campaign 1',
          schedule: 1444821615,
          url_to_shorten: 'http://yourdomain.com/',
        },
      ],
    }),
  ),
})

export const getSmsCampaignsCampaignIdLinkExportFilenameFilenameHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    filename: v.string(),
  }),
})

export const getSmsCampaignsCampaignIdLinkStatisticsHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getSmsCampaignsCampaignIdLinkTrackingHandler = defineHandler({
  param: v.object({
    campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: v.object({
    sms_campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: v.object({
    sms_campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your campaign message.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
      list_id: v.pipe(v.number(), v.description('Your list id.')),
      name: v.pipe(v.string(), v.description('Your campaign name.')),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          body: 'his is an awesome message.',
          from: '+61353787447',
          list_id: 428,
          name: 'Awesome campaign.',
          schedule: 1444821615,
        },
      ],
    }),
  ),
})

export const putSmsCampaignsSmsCampaignIdCancelHandler = defineHandler({
  param: v.object({
    sms_campaign_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putSmsCancelAllHandler = defineHandler({})

export const getSmsEmailSmsHandler = defineHandler({})

export const postSmsEmailSmsHandler = defineHandler({
  json: v.pipe(
    v.object({
      email_address: v.pipe(v.string(), v.description('Your email address.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
    }),
    v.metadata({ examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] }),
  ),
})

export const getSmsEmailSmsStrippedStringsHandler = defineHandler({})

export const postSmsEmailSmsStrippedStringsHandler = defineHandler({
  json: v.pipe(
    v.object({
      strip_string: v.pipe(
        v.string(),
        v.description('The string that you want to strip from the body of email.'),
      ),
    }),
    v.metadata({ examples: [{ strip_string: '~~~test~~~' }] }),
  ),
})

export const getSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        strip_string: v.pipe(
          v.string(),
          v.description('The string that you want to strip from the body of email.'),
        ),
      }),
    ),
    v.metadata({ examples: [{ strip_string: '~~~test1~~~' }] }),
  ),
})

export const deleteSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: v.object({
    rule_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.object({
      email_address: v.pipe(v.string(), v.description('Your email address.')),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
    }),
    v.metadata({ examples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }] }),
  ),
})

export const deleteSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: v.object({
    email_address_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getSmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getSmsHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: v.object({ date_from: v.string(), date_to: v.string() }),
})

export const getSmsInboundHandler = defineHandler({})

export const postSmsInboundHandler = defineHandler({
  json: v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description("Your URL if using the push option or 'poll' if using the pull option."),
      ),
    }),
    v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putSmsInboundReadHandler = defineHandler({
  json: v.pipe(
    v.object({
      date_before: v.pipe(
        v.number(),
        v.description(
          'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
        ),
      ),
    }),
    v.metadata({ examples: [{ date_before: 1442398100 }] }),
  ),
})

export const putSmsInboundReadMessageIdHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const getSmsInboundOutboundMessageIdHandler = defineHandler({
  param: v.object({ outbound_message_id: v.string() }),
})

export const postSmsPriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your message.')),
      country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              from: 'sendmobile',
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              from: 'sendlist',
              list_id: 428,
              schedule: 1436876011,
              source: 'php',
            },
          ],
        },
      ],
    }),
  ),
})

export const getSmsReceiptsHandler = defineHandler({})

export const postSmsReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description("Your URL if using the push option or 'poll' if using the pull option."),
      ),
    }),
    v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putSmsReceiptsReadHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        date_before: v.pipe(
          v.number(),
          v.description(
            'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
          ),
        ),
      }),
    ),
    v.metadata({ examples: [{ date_before: 1441958441 }] }),
  ),
})

export const getSmsReceiptsMessageIdHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const postSmsSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your message.')),
      country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
          ),
        ),
      ),
      from_email: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
          ),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
    }),
    v.metadata({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              from: 'sendmobile',
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              from: 'sendlist',
              list_id: 428,
              schedule: 1436876011,
              source: 'php',
            },
          ],
        },
      ],
    }),
  ),
})

export const getSmsTemplatesHandler = defineHandler({})

export const postSmsTemplatesHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your template body.')),
      template_name: v.pipe(v.string(), v.description('Your template name.')),
    }),
    v.metadata({
      examples: [
        {
          body: 'This is a sample content: H7YI68B3yk for this template.',
          template_name: 'Template 501916',
        },
      ],
    }),
  ),
})

export const putSmsTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your template body.')),
      template_name: v.pipe(v.string(), v.description('Your template name.')),
    }),
    v.metadata({
      examples: [
        {
          body: 'This is a sample content: Sc0KNWgSMG for this template.',
          template_name: 'I am updated',
        },
      ],
    }),
  ),
})

export const deleteSmsTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
})

export const putSmsMessageIdCancelHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const getStatisticsSmsHandler = defineHandler({})

export const getStatisticsVoiceHandler = defineHandler({})

export const getSubaccountsHandler = defineHandler({})

export const postSubaccountsHandler = defineHandler({
  json: v.pipe(
    v.object({
      access_billing: v.optional(
        v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
      ),
      access_contacts: v.optional(
        v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
      ),
      access_reporting: v.optional(
        v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
      ),
      access_settings: v.optional(
        v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
      ),
      access_users: v.optional(
        v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
      ),
      api_username: v.pipe(v.string(), v.description('Your new api username.')),
      email: v.pipe(v.string(), v.description('Your new email.')),
      first_name: v.pipe(v.string(), v.description('Your firstname.')),
      last_name: v.pipe(v.string(), v.description('Your lastname.')),
      password: v.pipe(v.string(), v.description('Your new password.')),
      phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      share_campaigns: v.optional(
        v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
      ),
    }),
    v.metadata({
      examples: [
        {
          api_username: 'nameP99',
          email: 'testvrq@gmail.com',
          first_name: 'FirstnameeGPqV',
          last_name: 'LastnamePvjJp',
          password: 'pass',
          phone_number: '941-751-3278',
        },
      ],
    }),
  ),
})

export const getSubaccountsSubaccountIdHandler = defineHandler({
  param: v.object({ subaccount_id: v.string() }),
})

export const putSubaccountsSubaccountIdHandler = defineHandler({
  param: v.object({
    subaccount_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        access_billing: v.pipe(
          v.number(),
          v.description('Your access billing flag value, must be 1 or 0.'),
        ),
        access_contacts: v.pipe(
          v.number(),
          v.description('Your access contacts flag value, must be 1 or 0.'),
        ),
        access_reporting: v.pipe(
          v.number(),
          v.description('Your access reporting flag value, must be 1 or 0.'),
        ),
        access_settings: v.pipe(
          v.number(),
          v.description('Your access settings flag value, must be 1 or 0.'),
        ),
        access_users: v.pipe(
          v.number(),
          v.description('Your access users flag value, must be 1 or 0.'),
        ),
        email: v.pipe(v.string(), v.description('Your new email.')),
        first_name: v.pipe(v.string(), v.description('Your firstname.')),
        last_name: v.pipe(v.string(), v.description('Your lastname.')),
        password: v.pipe(v.string(), v.description('Your new password.')),
        phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        share_campaigns: v.pipe(
          v.number(),
          v.description('Your share campaigns flag value, must be 1 or 0.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          access_billing: 1,
          access_contacts: 1,
          access_email: 1,
          access_fax: 1,
          access_mms: 1,
          access_post: 1,
          access_reporting: 1,
          access_reseller: 1,
          access_settings: 1,
          access_sms: 1,
          access_users: 1,
          access_voice: 1,
          email: 'testfP0.updated@gmail.com',
          first_name: 'FirstnameKvdRZUpdated',
          last_name: 'LastnameHUPYGUpdated',
          notes: null,
          password: 'pass',
          phone_number: '+19417519130',
          share_campaigns: 0,
        },
      ],
    }),
  ),
})

export const deleteSubaccountsSubaccountIdHandler = defineHandler({
  param: v.object({
    subaccount_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const putSubaccountsSubaccountIdRegenApiKeyHandler = defineHandler({
  param: v.object({
    subaccount_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getTimezonesHandler = defineHandler({})

export const postUploadsConvertConvertHandler = defineHandler({
  json: v.union([
    v.pipe(
      v.object({
        content: v.pipe(v.string(), v.description('Your file contents encoded in `base64`.')),
        convert: v.pipe(
          v.string(),
          v.description('Conversion type: `fax`, `mms`, `csv` or `post`'),
        ),
      }),
      v.metadata({
        examples: [
          {
            content:
              'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
          },
        ],
      }),
    ),
    v.object({
      convert: v.pipe(v.string(), v.description('Conversion type: `fax`, `mms`, `csv` or `post`')),
      file: v.pipe(v.string(), v.description('Your file.')),
    }),
  ]),
})

export const putVoiceCancelAllHandler = defineHandler({})

export const getVoiceHistoryExportFilenameFilenameHandler = defineHandler({
  param: v.object({ filename: v.string() }),
})

export const getVoiceHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: v.object({ date_from: v.string(), date_to: v.string() }),
})

export const getVoiceLangHandler = defineHandler({})

export const postVoicePriceHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your message.')),
      country: v.optional(v.pipe(v.string(), v.description('The country of the recipient.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      lang: v.optional(
        v.pipe(
          v.string(),
          v.description('au (string, required) - See section on available languages.'),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
        ),
      ),
      require_input: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
          ),
        ),
      ),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
      voice: v.pipe(v.string(), v.description("Either 'female' or 'male'.")),
    }),
    v.metadata({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              lang: 'en-au',
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
              voice: 'female',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              lang: 'en-au',
              list_id: 428,
              require_input: 1,
              schedule: 1436876011,
              source: 'php',
              voice: 'female',
            },
          ],
        },
      ],
    }),
  ),
})

export const getVoiceReceiptsHandler = defineHandler({})

export const postVoiceReceiptsHandler = defineHandler({
  json: v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description("Your URL if using the push option or 'poll' if using the pull option."),
      ),
    }),
    v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putVoiceReceiptsReadDateBeforeDateBeforeHandler = defineHandler({
  param: v.object({
    date_before: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getVoiceReceiptsMessageIdHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})

export const postVoiceSendHandler = defineHandler({
  json: v.pipe(
    v.object({
      body: v.pipe(v.string(), v.description('Your message.')),
      country: v.optional(v.pipe(v.string(), v.description('The country of the recipient.'))),
      custom_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Your reference. Will be passed back with all replies and delivery reports.',
          ),
        ),
      ),
      lang: v.optional(
        v.pipe(
          v.string(),
          v.description('au (string, required) - See section on available languages.'),
        ),
      ),
      list_id: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
          ),
        ),
      ),
      machine_detection: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
          ),
        ),
      ),
      require_input: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
          ),
        ),
      ),
      schedule: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(v.string(), v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'.")),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      ),
      voice: v.pipe(v.string(), v.description("Either 'female' or 'male'.")),
    }),
    v.metadata({
      examples: [
        {
          messages: [
            {
              body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
              custom_string: 'this is a test',
              lang: 'en-au',
              machine_detection: 1,
              require_input: 1,
              schedule: 1436874701,
              source: 'php',
              to: '+61411111111',
              voice: 'female',
            },
            {
              body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
              custom_string: 'this is a test',
              lang: 'en-au',
              list_id: 428,
              schedule: 1436876011,
              source: 'php',
              voice: 'female',
            },
          ],
        },
      ],
    }),
  ),
})

export const putVoiceMessageIdCancelHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
})
