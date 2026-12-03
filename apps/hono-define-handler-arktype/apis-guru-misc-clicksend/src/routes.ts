import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptableImportFieldsSchema = type('unknown')

export type AcceptableImportFields = typeof AcceptableImportFieldsSchema.infer

export const AccountActivationSchema = type('unknown')

export type AccountActivation = typeof AccountActivationSchema.infer

export const AccountCollectionSchema = type('unknown')

export type AccountCollection = typeof AccountCollectionSchema.infer

export const AllowedFromEmailAddressesSchema = type('unknown')

export type AllowedFromEmailAddresses = typeof AllowedFromEmailAddressesSchema.infer

export const BuyDedicatedNumberSchema = type('unknown')

export type BuyDedicatedNumber = typeof BuyDedicatedNumberSchema.infer

export const CSVImportFilePreviewSchema = type('unknown')

export type CSVImportFilePreview = typeof CSVImportFilePreviewSchema.infer

export const CalculatePriceSchema = type('unknown')

export type CalculatePrice = typeof CalculatePriceSchema.infer

export const CalculatePriceForSMSCampaignSchema = type('unknown')

export type CalculatePriceForSMSCampaign = typeof CalculatePriceForSMSCampaignSchema.infer

export const CalculatePricingSchema = type('unknown')

export type CalculatePricing = typeof CalculatePricingSchema.infer

export const CancelScheduledMessagesSchema = type('unknown')

export type CancelScheduledMessages = typeof CancelScheduledMessagesSchema.infer

export const CancelVoiceCallsSchema = type('unknown')

export type CancelVoiceCalls = typeof CancelVoiceCallsSchema.infer

export const ContactSchema = type('unknown')

export type Contact = typeof ContactSchema.infer

export const ContactCollectionSchema = type('unknown')

export type ContactCollection = typeof ContactCollectionSchema.infer

export const ContactListSchema = type('unknown')

export type ContactList = typeof ContactListSchema.infer

export const ContactListCollectionSchema = type('unknown')

export type ContactListCollection = typeof ContactListCollectionSchema.infer

export const ContactSuggestionsSchema = type('unknown')

export type ContactSuggestions = typeof ContactSuggestionsSchema.infer

export const CountryCollectionSchema = type('unknown')

export type CountryCollection = typeof CountryCollectionSchema.infer

export const CreateSMSCampaignSchema = type('unknown')

export type CreateSMSCampaign = typeof CreateSMSCampaignSchema.infer

export const CreditCardInfoSchema = type('unknown')

export type CreditCardInfo = typeof CreditCardInfoSchema.infer

export const DeliveryIssuesSchema = type('unknown')

export type DeliveryIssues = typeof DeliveryIssuesSchema.infer

export const DeliveryReceiptsSchema = type('unknown')

export type DeliveryReceipts = typeof DeliveryReceiptsSchema.infer

export const DetectAddressSchema = type('unknown')

export type DetectAddress = typeof DetectAddressSchema.infer

export const DirectMailCampaignSchema = type('unknown')

export type DirectMailCampaign = typeof DirectMailCampaignSchema.infer

export const EmailToSMSAllowedAddressSchema = type('unknown')

export type EmailToSMSAllowedAddress = typeof EmailToSMSAllowedAddressSchema.infer

export const EmailToSMSAllowedAddressObjectSchema = type('unknown')

export type EmailToSMSAllowedAddressObject = typeof EmailToSMSAllowedAddressObjectSchema.infer

export const EmailCampaignsSchema = type('unknown')

export type EmailCampaigns = typeof EmailCampaignsSchema.infer

export const EmailDeliveryReceiptRulesSchema = type('unknown')

export type EmailDeliveryReceiptRules = typeof EmailDeliveryReceiptRulesSchema.infer

export const ExistingSMSCampaignsSchema = type('unknown')

export type ExistingSMSCampaigns = typeof ExistingSMSCampaignsSchema.infer

export const ExportContactsSchema = type('unknown')

export type ExportContacts = typeof ExportContactsSchema.infer

export const ExportPostLetterHistorySchema = type('unknown')

export type ExportPostLetterHistory = typeof ExportPostLetterHistorySchema.infer

export const ExportPostcardHistorySchema = type('unknown')

export type ExportPostcardHistory = typeof ExportPostcardHistorySchema.infer

export const FaxDeliveryReceiptRulesSchema = type('unknown')

export type FaxDeliveryReceiptRules = typeof FaxDeliveryReceiptRulesSchema.infer

export const FaxHistorySchema = type('unknown')

export type FaxHistory = typeof FaxHistorySchema.infer

export const ForgotPasswordSchema = type('unknown')

export type ForgotPassword = typeof ForgotPasswordSchema.infer

export const ForgotUsernameSchema = type('unknown')

export type ForgotUsername = typeof ForgotUsernameSchema.infer

export const GetCountryPricingSchema = type('unknown')

export type GetCountryPricing = typeof GetCountryPricingSchema.infer

export const GetPostLetterHistorySchema = type('unknown')

export type GetPostLetterHistory = typeof GetPostLetterHistorySchema.infer

export const GetPostcardHistorySchema = type('unknown')

export type GetPostcardHistory = typeof GetPostcardHistorySchema.infer

export const GetSMSStatisticsSchema = type('unknown')

export type GetSMSStatistics = typeof GetSMSStatisticsSchema.infer

export const GetVoiceStatisticsSchema = type('unknown')

export type GetVoiceStatistics = typeof GetVoiceStatisticsSchema.infer

export const GetAllDedicatedNumbersSchema = type('unknown')

export type GetAllDedicatedNumbers = typeof GetAllDedicatedNumbersSchema.infer

export const ImportContactsSchema = type('unknown')

export type ImportContacts = typeof ImportContactsSchema.infer

export const InboundFaxRulesSchema = type('unknown')

export type InboundFaxRules = typeof InboundFaxRulesSchema.infer

export const InboundMMSSchema = type('unknown')

export type InboundMMS = typeof InboundMMSSchema.infer

export const InboundSMSSchema = type('unknown')

export type InboundSMS = typeof InboundSMSSchema.infer

export const InboundSMSRulesSchema = type('unknown')

export type InboundSMSRules = typeof InboundSMSRulesSchema.infer

export const MMSHistorySchema = type('unknown')

export type MMSHistory = typeof MMSHistorySchema.infer

export const MasterTemplateCategoriesSchema = type('unknown')

export type MasterTemplateCategories = typeof MasterTemplateCategoriesSchema.infer

export const MasterTemplatesSchema = type('unknown')

export type MasterTemplates = typeof MasterTemplatesSchema.infer

export const PostCodeSearchSchema = type('unknown')

export type PostCodeSearch = typeof PostCodeSearchSchema.infer

export const PostReturnAddressSchema = type('unknown')

export type PostReturnAddress = typeof PostReturnAddressSchema.infer

export const ReferralAccountsSchema = type('unknown')

export type ReferralAccounts = typeof ReferralAccountsSchema.infer

export const RemoveDuplicateContactsSchema = type('unknown')

export type RemoveDuplicateContacts = typeof RemoveDuplicateContactsSchema.infer

export const RemoveOptedOutContactsSchema = type('unknown')

export type RemoveOptedOutContacts = typeof RemoveOptedOutContactsSchema.infer

export const ResellerSchema = type('unknown')

export type Reseller = typeof ResellerSchema.infer

export const ResellerAccountSchema = type('unknown')

export type ResellerAccount = typeof ResellerAccountSchema.infer

export const ResellerAccountsSchema = type('unknown')

export type ResellerAccounts = typeof ResellerAccountsSchema.infer

export const ResellerSubdomainSchema = type('unknown')

export type ResellerSubdomain = typeof ResellerSubdomainSchema.infer

export const SDKDownloadSchema = type('unknown')

export type SDKDownload = typeof SDKDownloadSchema.infer

export const SMSDeliveryReceiptRulesSchema = type('unknown')

export type SMSDeliveryReceiptRules = typeof SMSDeliveryReceiptRulesSchema.infer

export const SMSHistorySchema = type('unknown')

export type SMSHistory = typeof SMSHistorySchema.infer

export const SearchContactsListsSchema = type('unknown')

export type SearchContactsLists = typeof SearchContactsListsSchema.infer

export const SearchDedicatedNumbersByCountrySchema = type('unknown')

export type SearchDedicatedNumbersByCountry = typeof SearchDedicatedNumbersByCountrySchema.infer

export const SendFaxSchema = type('unknown')

export type SendFax = typeof SendFaxSchema.infer

export const SendPostLetterSchema = type('unknown')

export type SendPostLetter = typeof SendPostLetterSchema.infer

export const SendPostcardSchema = type('unknown')

export type SendPostcard = typeof SendPostcardSchema.infer

export const SendAVoiceCallTextToSpeechSchema = type('unknown')

export type SendAVoiceCallTextToSpeech = typeof SendAVoiceCallTextToSpeechSchema.infer

export const SendAnMMSSchema = type('unknown')

export type SendAnMMS = typeof SendAnMMSSchema.infer

export const SendAnSMSSchema = type('unknown')

export type SendAnSMS = typeof SendAnSMSSchema.infer

export const StrippedStringsSchema = type('unknown')

export type StrippedStrings = typeof StrippedStringsSchema.infer

export const SubaccountSchema = type('unknown')

export type Subaccount = typeof SubaccountSchema.infer

export const SubaccountCollectionSchema = type('unknown')

export type SubaccountCollection = typeof SubaccountCollectionSchema.infer

export const TemplatesSchema = type('unknown')

export type Templates = typeof TemplatesSchema.infer

export const TimezonesSchema = type('unknown')

export type Timezones = typeof TimezonesSchema.infer

export const TransactionalEmailSchema = type('unknown')

export type TransactionalEmail = typeof TransactionalEmailSchema.infer

export const TransferContactSchema = type('unknown')

export type TransferContact = typeof TransferContactSchema.infer

export const URLShorteningSchema = type('unknown')

export type URLShortening = typeof URLShorteningSchema.infer

export const UploadImageSchema = type('unknown')

export type UploadImage = typeof UploadImageSchema.infer

export const UploadAFileSchema = type('unknown')

export type UploadAFile = typeof UploadAFileSchema.infer

export const UserEmailTemplatesSchema = type('unknown')

export type UserEmailTemplates = typeof UserEmailTemplatesSchema.infer

export const VerifyForgotPasswordSchema = type('unknown')

export type VerifyForgotPassword = typeof VerifyForgotPasswordSchema.infer

export const VoiceDeliveryReceiptRulesSchema = type('unknown')

export type VoiceDeliveryReceiptRules = typeof VoiceDeliveryReceiptRulesSchema.infer

export const VoiceHistorySchema = type('unknown')

export type VoiceHistory = typeof VoiceHistorySchema.infer

export const VoiceLanguagesSchema = type('unknown')

export type VoiceLanguages = typeof VoiceLanguagesSchema.infer

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        url: type('string').describe(
          "Your URL if using the push option or 'poll' if using the pull option.",
        ),
      }),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        from_email_address_id: type('number').describe('The allowed email address id.'),
        from_name: type('string').describe('The name that will appear on the email.'),
        list_id: type('number').describe('The list id you want to access.'),
        name: type('string').describe('The name of the sender.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        subject: type('string').describe('The subject of the email campaign.'),
        template_id: type('number').describe('The template id you want to use.'),
      }),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        address_city: type('string').describe('Your address city.'),
        address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
        address_line_1: type('string').describe('Your address line 1.'),
        'address_line_2?': type('string').describe('Your address line 2.'),
        address_name: type('string').describe('Your address name.'),
        address_postal_code: type('number').describe('Your address postal code.'),
        address_state: type('string').describe('Your address state.'),
      }),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        action: type('string').describe('Action'),
        action_address: type('string').describe('Action Address'),
        dedicated_number: type('string').describe('Decicated Number'),
        enabled: type('number').describe('Enable'),
        rule_name: type('string').describe('Rule Name'),
      }),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: type({
        action: type('string').describe('Action.'),
        action_address: type('string').describe('Action Address.'),
        enabled: type('number').describe('Enabled.'),
        match_type: type('number').describe(
          'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        ),
        rule_name: type('string').describe('Rule Name.'),
      }),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'country?': type('string').describe('Recipient country.'),
        'custom_string?': type('string').describe(
          'Your reference. Will be passed back with all replies and delivery reports.',
        ),
        file_url: type('string').describe('Your URL to your PDF file.'),
        'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
        'from_email?': type('string').describe(
          'An email address where the reply should be emailed to.',
        ),
        'list_id?': type('number').describe(
          "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        ),
        messages: type('unknown[]').describe('Your messages.'),
        'schedule?': type('number').describe(
          'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        ),
        'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
        to: type('string').describe(
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        ),
      }),
    },
  },
}

export const getAccountHandler = defineHandler({})

export const putAccountHandler = defineHandler({
  json: {
    '~standard': type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Your country.'),
      password: type('string').describe('Your password.'),
      'private_uploads?': type('number').describe('Set the private uploads flag. 0 or 1 only.'),
      'setting_sms_hide_business_name?': type('number').describe(
        'Set the private uploads flag. 0 or 1 only.',
      ),
      'setting_sms_hide_your_number?': type('number').describe(
        'Set the private uploads flag. 0 or 1 only.',
      ),
      timezone: type('string').describe('Timezone.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    })['~standard'],
  },
})

export const postAccountHandler = defineHandler({
  json: {
    '~standard': type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Your country.'),
      password: type('string').describe('Your password.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    })['~standard'],
  },
})

export const getAccountUsageYearMonthTypeHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      type: 'string',
    })['~standard'],
  },
})

export const putAccountVerifySendHandler = defineHandler({
  json: {
    '~standard': type({ 'country?': 'string', 'type?': 'string', 'user_phone?': 'string' })[
      '~standard'
    ],
  },
})

export const putAccountVerifyVerifyActivationTokenHandler = defineHandler({
  param: { '~standard': type({ activation_token: 'string' })['~standard'] },
})

export const getAutomationsEmailReceiptHandler = defineHandler({})

export const postAutomationsEmailReceiptHandler = defineHandler({
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe('Match Type. 0=All reports.'),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const getAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'action?': type('string').describe('Action.'),
      'action_address?': type('string').describe('Action Address.'),
      'enabled?': type('number').describe('Enabled.'),
      'match_type?': type('number').describe('Match Type. 0=All reports.'),
      'rule_name?': type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const deleteAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getAutomationsFaxInboundHandler = defineHandler({})

export const postAutomationsFaxInboundHandler = defineHandler({
  json: {
    '~standard': type({
      action: type('string').describe('Action'),
      action_address: type('string').describe('Action Address'),
      dedicated_number: type('string').describe('Decicated Number'),
      enabled: type('number').describe('Enable'),
      rule_name: type('string').describe('Rule Name'),
    })['~standard'],
  },
})

export const getAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      action: type('string').describe('Action'),
      action_address: type('string').describe('Action Address'),
      dedicated_number: type('string').describe('Decicated Number'),
      enabled: type('number').describe('Enable'),
      rule_name: type('string').describe('Rule Name'),
    })['~standard'],
  },
})

export const deleteAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getAutomationsFaxReceiptsHandler = defineHandler({})

export const postAutomationsFaxReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe('Match Type. 0=All reports.'),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const getAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'action?': type('string').describe('Action.'),
      'action_address?': type('string').describe('Action Address.'),
      'enabled?': type('number').describe('Enabled.'),
      'match_type?': type('number').describe('Match Type. 0=All reports.'),
      'rule_name?': type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const deleteAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getAutomationsSmsInboundHandler = defineHandler({})

export const postAutomationsSmsInboundIndexHandler = defineHandler({
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      dedicated_number: type('number').describe('Dedicated Number.'),
      enabled: type('number').describe('Enabled.'),
      message_search_term: type('string').describe('Message Search Term.'),
      message_search_type: type('number').describe(
        'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
      ),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const getAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      dedicated_number: type('string').describe('Dedicated Number'),
      enabled: type('number').describe('Enabled.'),
      message_search_term: type('string').describe('Message Search Term.'),
      message_search_type: type('number').describe(
        'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
      ),
    })['~standard'],
  },
})

export const deleteAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      inbound_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getAutomationsSmsReceiptsHandler = defineHandler({})

export const postAutomationsSmsReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe(
        'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      ),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const getAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe(
        'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      ),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const deleteAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getAutomationsVoiceReceiptsHandler = defineHandler({})

export const postAutomationsVoiceReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe(
        'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      ),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const getAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      action: type('string').describe('Action.'),
      action_address: type('string').describe('Action Address.'),
      enabled: type('number').describe('Enabled.'),
      match_type: type('number').describe(
        'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      ),
      rule_name: type('string').describe('Rule Name.'),
    })['~standard'],
  },
})

export const deleteAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      receipt_rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getContactSuggestionsHandler = defineHandler({})

export const getCountriesHandler = defineHandler({})

export const getDeliveryIssuesHandler = defineHandler({})

export const postDeliveryIssuesHandler = defineHandler({
  json: {
    '~standard': type({
      'client_comments?': type('string').describe("The user's comments."),
      description: type('string').describe('The description of the message.'),
      email_address: type('string').describe("The user's email address."),
      message_id: type('string').describe('The message id of the message.'),
      type: type('string').describe(
        'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
      ),
    })['~standard'],
  },
})

export const getEmailCampaignsHandler = defineHandler({})

export const postEmailCampaignsPriceHandler = defineHandler({
  json: {
    '~standard': type({
      from_email_address_id: type('number').describe('The allowed email address id.'),
      from_name: type('string').describe('The name that will appear on the email.'),
      list_id: type('number').describe('The list id you want to access.'),
      name: type('string').describe('The name of the sender.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      subject: type('string').describe('The subject of the email campaign.'),
      template_id: type('number').describe('The template id you want to use.'),
    })['~standard'],
  },
})

export const postEmailCampaignsSendHandler = defineHandler({
  json: {
    '~standard': type({
      from_email_address_id: type('number').describe('The allowed email address id.'),
      from_name: type('string').describe('The name that will appear on the email.'),
      list_id: type('number').describe('The list id you want to access.'),
      name: type('string').describe('The name of the sender.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      subject: type('string').describe('The subject of the email campaign.'),
      template_id: type('number').describe('The template id you want to use.'),
    })['~standard'],
  },
})

export const getEmailCampaignsCampaignIdHistoryHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'from_email_address_id?': type('number').describe('The allowed email address id.'),
      'from_name?': type('string').describe('The name that will appear on the email.'),
      'list_id?': type('number').describe('The list id you want to access.'),
      'name?': type('string').describe('The name of the sender.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'subject?': type('string').describe('The subject of the email campaign.'),
      'template_id?': type('number').describe('The template id you want to use.'),
    })['~standard'],
  },
})

export const putEmailCampaignsEmailCampaignIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      email_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putEmailAddressVerifyEmailAddressIdSendHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putEmailAddressVerifyEmailAddressIdVerifyActivationTokenHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      activation_token: 'string',
    })['~standard'],
  },
})

export const getEmailAddressesHandler = defineHandler({})

export const postEmailAddressesHandler = defineHandler({
  json: {
    '~standard': type({
      'Body?': type('string').describe('{\n    "email_address" : "test222@user.com"\n}'),
      email_address: type('string').describe('Your email.'),
    })['~standard'],
  },
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getEmailHistoryHandler = defineHandler({})

export const getEmailHistoryExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getEmailMasterTemplatesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesCategoryIdHandler = defineHandler({
  param: { '~standard': type({ category_id: 'string' })['~standard'] },
})

export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesHandler = defineHandler({
  param: { '~standard': type({ category_id: 'string' })['~standard'] },
})

export const getEmailMasterTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
})

export const postEmailPriceHandler = defineHandler({
  json: {
    '~standard': type({
      attachments: type('unknown[]').describe(
        'The attachments of the email. See sample request for more details.',
      ),
      'bcc?': type('unknown[]').describe(
        'The bcc of the email. See sample request for more details.',
      ),
      body: type('string').describe('The content of the email.'),
      'cc?': type('unknown[]').describe(
        'The cc of the email. See sample request for more details.',
      ),
      'from.email_address_id': type('number').describe("The sender's email address id."),
      'from.name?': type('string').describe("The sender's name."),
      subject: type('string').describe('The subject of the email.'),
      to: type('unknown[]').describe(
        'The recipients of the email. See sample request for more details.',
      ),
    })['~standard'],
  },
})

export const postEmailReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    })['~standard'],
  },
})

export const postEmailSendHandler = defineHandler({
  json: {
    '~standard': type({
      'attachments?': type('unknown[]').describe('The attachments of the email.'),
      'bcc?': type('unknown[]').describe(
        'The bcc of the email. Follows the same structure as `to`.',
      ),
      body: type('string').describe('The content of the email.'),
      'cc?': type('unknown[]').describe('The cc of the email. Follows the same structure as `to`.'),
      'from.email_address_id': type('number').describe("The sender's email address ID."),
      'from.name?': type('string').describe("The sender's name."),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      to: type('unknown[]').describe('The recipients of the email.'),
    })['~standard'],
  },
})

export const getEmailTemplatesHandler = defineHandler({})

export const postEmailTemplatesHandler = defineHandler({
  json: {
    '~standard': type({
      template_id_master: type('number').describe(
        'The ID of the master template you want to base on.',
      ),
      template_name: type('string').describe('The intended name for the new template.'),
    })['~standard'],
  },
})

export const postEmailTemplatesImagesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'image?': type('string').describe('Uploads your selected image file.'),
      'url?': type('string').describe('Uploads the image from the supplied URL.'),
    })['~standard'],
  },
})

export const getEmailTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      template_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putEmailTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      template_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe('Your template body.'),
      template_name: type('string').describe('The intended name for the new template.'),
    })['~standard'],
  },
})

export const deleteEmailTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      template_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getFaxHistoryExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderByHandler = defineHandler({
  param: {
    '~standard': type({
      date_from: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      date_to: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      q: 'string',
      order_by: 'string',
    })['~standard'],
  },
})

export const postFaxPriceHandler = defineHandler({
  json: {
    '~standard': type({
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      messages: type('unknown[]').describe('Your messages.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    })['~standard'],
  },
})

export const getFaxReceiptsHandler = defineHandler({})

export const postFaxReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    })['~standard'],
  },
})

export const putFaxReceiptsReadHandler = defineHandler({
  json: {
    '~standard': type({
      'date_before?': type('number').describe(
        'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
      ),
    })['~standard'],
  },
})

export const getFaxReceiptsMessageIdHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const postFaxSendHandler = defineHandler({
  json: {
    '~standard': type({
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'from?': type('string').describe('Your sender id. Must be a valid fax number.'),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      messages: type('unknown[]').describe('Your messages.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    })['~standard'],
  },
})

export const putForgotPasswordHandler = defineHandler({
  json: { '~standard': type({ username: type('string').describe('Your username.') })['~standard'] },
})

export const putForgotPasswordVerifyHandler = defineHandler({
  json: {
    '~standard': type({
      activation_token: type('string').describe('Your email activation token.'),
      password: type('string').describe('Your new password.'),
      subaccount_id: type('number').describe('Your subaccount id.'),
    })['~standard'],
  },
})

export const putForgotUsernameHandler = defineHandler({
  json: {
    '~standard': type({
      'country?': type('string').describe(
        'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
      ),
      'email?': type('string').describe(
        'Your email. This is required if phone_number is not present.',
      ),
      'phone_number?': type('number').describe(
        'Your phone number. This is required if email is not present.',
      ),
    })['~standard'],
  },
})

export const getListsHandler = defineHandler({})

export const postListsHandler = defineHandler({
  json: {
    '~standard': type({ list_name: type('string').describe('Your contact list name.') })[
      '~standard'
    ],
  },
})

export const putListsFromListIdContactsContactIdToListIdHandler = defineHandler({
  param: {
    '~standard': type({
      from_list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      to_list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ 'list_name?': type('string').describe('Your new contact list name.') })[
      '~standard'
    ],
  },
})

export const deleteListsListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getListsListIdContactsHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const postListsListIdContactsHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'address_city?': type('string').describe('Contact city.'),
      'address_country?': type('string').describe(
        'Contact two-letter country code defined in ISO 3166.',
      ),
      'address_line_1?': type('string').describe('Contact address line 1.'),
      'address_line_2?': type('string').describe('Contact address line 2.'),
      'address_postal_code?': type('string').describe('Contact postal code.'),
      'address_state?': type('string').describe('Contact state.'),
      'custom_1?': type('string').describe('Contact custom 1 text.'),
      'custom_2?': type('string').describe('Contact custom 2 text.'),
      'custom_3?': type('string').describe('Contact custom 3 text.'),
      'custom_4?': type('string').describe('Contact custom 4 text.'),
      'email?': type('string').describe('Contact email.'),
      'fax_number?': type('string').describe('Contact fax number.'),
      'first_name?': type('string').describe('Contact firstname.'),
      'last_name?': type('string').describe('Contact lastname.'),
      'organization_name?': type('string').describe('Your organization name.'),
      phone_number: type('string').describe('Contact phone number in E.164 format.'),
    })['~standard'],
  },
})

export const getListsListIdContactsContactIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putListsListIdContactsContactIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'address_city?': type('string').describe('Contact city.'),
      'address_country?': type('string').describe(
        'Contact two-letter country code defined in ISO 3166.',
      ),
      'address_line_1?': type('string').describe('Contact address line 1.'),
      'address_line_2?': type('string').describe('Contact address line 2.'),
      'address_postal_code?': type('string').describe('Contact postal code.'),
      'address_state?': type('string').describe('Contact state.'),
      'custom_1?': type('string').describe('Contact custom 1 text.'),
      'custom_2?': type('string').describe('Contact custom 2 text.'),
      'custom_3?': type('string').describe('Contact custom 3 text.'),
      'custom_4?': type('string').describe('Contact custom 4 text.'),
      'email?': type('string').describe('Contact email.'),
      'fax_number?': type('string').describe('Contact fax number.'),
      'first_name?': type('string').describe('Contact firstname.'),
      'last_name?': type('string').describe('Contact lastname.'),
      'organization_name?': type('string').describe('Contact organization name.'),
      'phone_number?': type('string').describe('Contact phone number in E.164 format.'),
    })['~standard'],
  },
})

export const deleteListsListIdContactsContactIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getListsListIdExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string', list_id: 'string' })['~standard'] },
})

export const postListsListIdImportHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      field_order: type('unknown[]').describe('Your field order for your contact import file.'),
      file_url: type('string').describe('Path to your CSV import file.'),
    })['~standard'],
  },
})

export const postListsListIdImportCsvPreviewHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({ file_url: type('string').describe('Path to your CSV import file.') })[
      '~standard'
    ],
  },
})

export const getListsListIdImportFieldsHandler = defineHandler({
  param: { '~standard': type({ list_id: 'string' })['~standard'] },
})

export const putListsListIdRemoveDuplicatesHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      fields: type('unknown[]').describe("List of Contact's fields to be used for checking."),
    })['~standard'],
  },
})

export const putListsListIdRemoveOptedOutContactsOptOutListIdHandler = defineHandler({
  param: {
    '~standard': type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      opt_out_list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putMmsCancelAllHandler = defineHandler({})

export const getMmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateToHandler = defineHandler({
  param: {
    '~standard': type({ q: 'string', order_by: 'string', date_from: 'string', date_to: 'string' })[
      '~standard'
    ],
  },
})

export const postMmsPriceHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      media_file: type('string').describe('Media file you want to send.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      subject: type('string').describe('Subject line. Maximum 20 characters.'),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    })['~standard'],
  },
})

export const getMmsReceiptsHandler = defineHandler({})

export const putMmsReceiptsReadHandler = defineHandler({})

export const getMmsReceiptsMessageIdHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const postMmsSendHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'from?': type('string').describe(
        'The number to send from. Either leave blank or use a ClickSend number only.',
      ),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      media_file: type('string').describe('Media file you want to send.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      subject: type('string').describe('Subject line. Maximum 20 characters.'),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    })['~standard'],
  },
})

export const putMmsMessageIdCancelHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const getNumbersHandler = defineHandler({})

export const postNumbersBuyDedicatedNumberHandler = defineHandler({
  param: { '~standard': type({ dedicated_number: 'string' })['~standard'] },
})

export const getNumbersSearchCountrySearch1SearchType2Handler = defineHandler({
  param: {
    '~standard': type({
      country: 'string',
      search: 'string',
      search_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getPostDirectMailCampaignsHandler = defineHandler({})

export const postPostDirectMailCampaignsPriceHandler = defineHandler({
  json: {
    '~standard': type({
      'areas?': type('unknown[]').describe(
        'List of location where you want to send your campaign, and the quantity per location.',
      ),
      file_urls: type('unknown[]').describe('Campaign file urls. You can submit max 2 file urls.'),
      name: type('string').describe('Campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      size: type('string').describe('Campaign file size. It can be A5 or DL.'),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
    })['~standard'],
  },
})

export const postPostDirectMailCampaignsSendHandler = defineHandler({
  json: {
    '~standard': type({
      'areas?': type('unknown[]').describe(
        'List of location where you want to send your campaign, and the quantity per location.',
      ),
      file_urls: type('unknown[]').describe('Campaign file urls. You can submit max 2 file urls.'),
      name: type('string').describe('Campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      size: type('string').describe('Campaign file size. It can be A5 or DL.'),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
    })['~standard'],
  },
})

export const getPostDirectMailLocationsSearchCountryQQueryHandler = defineHandler({
  param: { '~standard': type({ country: 'string', query: 'string' })['~standard'] },
})

export const postPostLettersDetectAddressHandler = defineHandler({
  json: {
    '~standard': type(
      type({ content: type('string').describe('Your file contents encoded in `base64`.') }),
    ).or(type({ address: type('string').describe('Your file contents encoded in `base64`.') }))[
      '~standard'
    ],
  },
})

export const getPostLettersHistoryHandler = defineHandler({})

export const getPostLettersHistoryExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const postPostLettersPriceHandler = defineHandler({
  json: {
    '~standard': type({
      'colour?': type('number').describe('Is it in colored?'),
      'duplex?': type('number').describe('Is it in duplex?'),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'priority_post?': type('number').describe('Is it priority? 0 = Not Priority, 1 = Priority.'),
      'recipients?': type('unknown[]').describe('Your recipients.'),
      'template_used?': type('number').describe(
        'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
      ),
    })['~standard'],
  },
})

export const postPostLettersSendHandler = defineHandler({
  json: {
    '~standard': type({
      'colour?': type('number').describe('Is it in colour? 0 = Black and White, 1 = Colour.'),
      'duplex?': type('number').describe('Is it in duplex? 0 = Simplex, 1 = Duplex.'),
      file_url: type('string').describe('Your URL to your PDF file.'),
      'priority_post?': type('number').describe('Is it priority? 0 = Not Priority, 1 = Priority.'),
      'recipients?': type('unknown[]').describe('Your recipients.'),
      'template_used?': type('number').describe(
        'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
      ),
    })['~standard'],
  },
})

export const getPostPostcardsExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getPostPostcardsHistoryHandler = defineHandler({})

export const postPostPostcardsPriceHandler = defineHandler({
  json: {
    '~standard': type({
      file_urls: type('unknown[]').describe('Postcard file urls. You can submit max 2 file urls.'),
      recipients: type('unknown[]').describe('Your recipients.'),
    })['~standard'],
  },
})

export const postPostPostcardsSendHandler = defineHandler({
  json: {
    '~standard': type({
      file_urls: type('unknown[]').describe('Postcard file urls. You can submit max 2 file urls.'),
      recipients: type('unknown[]').describe('Your recipients.'),
    })['~standard'],
  },
})

export const getPostReturnAddressesHandler = defineHandler({})

export const postPostReturnAddressesHandler = defineHandler({
  json: {
    '~standard': type({
      address_city: type('string').describe('Your address city.'),
      address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
      address_line_1: type('string').describe('Your address line 1.'),
      'address_line_2?': type('string').describe('Your address line 2.'),
      address_name: type('string').describe('Your address name.'),
      address_postal_code: type('number').describe('Your address postal code.'),
      address_state: type('string').describe('Your address state.'),
    })['~standard'],
  },
})

export const getPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      return_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      return_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      address_city: type('string').describe('Your address city.'),
      address_country: type('string').describe('Two-letter country code defined in ISO 3166.'),
      address_line_1: type('string').describe('Your address line 1.'),
      'address_line_2?': type('string').describe('Your address line 2.'),
      address_name: type('string').describe('Your address name.'),
      address_postal_code: type('number').describe('Your address postal code.'),
      address_state: type('string').describe('Your address state.'),
    })['~standard'],
  },
})

export const deletePostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      return_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getPricingCountryCurrencyCurrencyHandler = defineHandler({
  param: { '~standard': type({ country: 'string', currency: 'string' })['~standard'] },
})

export const getRechargeCreditCardHandler = defineHandler({})

export const putRechargeCreditCardHandler = defineHandler({
  json: {
    '~standard': type({
      bank_name: type('string').describe("Your bank's name that issued the credit card."),
      cvc: type('number').describe('Your CVC digits.'),
      expiry_month: type('number').describe('Your credit card expiry month.'),
      'expiry_year?': type('number').describe('Your credit card expiry year.'),
      name: type('string').describe('Your name.'),
      'number?': type('number').describe('Your credit card no.'),
    })['~standard'],
  },
})

export const getRechargePackagesCountryCountryHandler = defineHandler({
  param: { '~standard': type({ country: 'string' })['~standard'] },
})

export const putRechargePurchasePackageIdHandler = defineHandler({
  param: {
    '~standard': type({
      package_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getRechargeTransactionsHandler = defineHandler({})

export const getRechargeTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string' })['~standard'] },
})

export const getReferralAccountsHandler = defineHandler({})

export const getResellerHandler = defineHandler({})

export const putResellerHandler = defineHandler({
  json: {
    '~standard': type({
      allow_public_signups: type('number').describe('Allow public signups.'),
      colour_navigation: type('string').describe('Colour navigation.'),
      company_name: type('string').describe('Company name.'),
      default_margin: type('number').describe('Default margin.'),
      default_margin_numbers: type('number').describe('Default margin numbers.'),
      logo_url_dark: type('string').describe('Logo URL (dark)'),
      logo_url_light: type('string').describe('Logo URL (light)'),
      subdomain: type('string').describe('Subdomain.'),
      trial_balance: type('number').describe('Trial balance.'),
    })['~standard'],
  },
})

export const getResellerAccountsHandler = defineHandler({})

export const postResellerAccountsHandler = defineHandler({
  json: {
    '~standard': type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Client country.'),
      password: type('string').describe('Your password.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    })['~standard'],
  },
})

export const postResellerAccountsPublicHandler = defineHandler({
  json: {
    '~standard': type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Client country.'),
      password: type('string').describe('Your password.'),
      reseller_user_id: type('number').describe('Reseller User ID.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    })['~standard'],
  },
})

export const getResellerAccountsClientUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      client_user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putResellerAccountsClientUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      client_user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Client country.'),
      password: type('string').describe('Your password.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    })['~standard'],
  },
})

export const putResellerTransferCreditHandler = defineHandler({
  json: {
    '~standard': type({
      balance: type('number').describe('Your amount.'),
      client_user_id: type('string').describe('Your client user id.'),
      currency: type('string').describe('Your currency.'),
    })['~standard'],
  },
})

export const getResellerSubdomainHandler = defineHandler({
  param: { '~standard': type({ subdomain: 'string' })['~standard'] },
})

export const getSdkDownloadTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
})

export const getSearchContactsListsQQHandler = defineHandler({
  param: { '~standard': type({ q: 'string' })['~standard'] },
})

export const getSmsCampaignsHandler = defineHandler({})

export const postSmsCampaignsPriceHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your campaign message.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      list_id: type('number').describe('Your list id.'),
      name: type('string').describe('Your campaign name.'),
    })['~standard'],
  },
})

export const postSmsCampaignsSendHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your campaign message.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      list_id: type('number').describe('Your list id.'),
      name: type('string').describe('Your campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      url_to_shorten: type('string').describe(
        'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
      ),
    })['~standard'],
  },
})

export const getSmsCampaignsCampaignIdLinkExportFilenameFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      filename: 'string',
    })['~standard'],
  },
})

export const getSmsCampaignsCampaignIdLinkStatisticsHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getSmsCampaignsCampaignIdLinkTrackingHandler = defineHandler({
  param: {
    '~standard': type({
      campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      sms_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: {
    '~standard': type({
      sms_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      body: type('string').describe('Your campaign message.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      list_id: type('number').describe('Your list id.'),
      name: type('string').describe('Your campaign name.'),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
    })['~standard'],
  },
})

export const putSmsCampaignsSmsCampaignIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      sms_campaign_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putSmsCancelAllHandler = defineHandler({})

export const getSmsEmailSmsHandler = defineHandler({})

export const postSmsEmailSmsHandler = defineHandler({
  json: {
    '~standard': type({
      email_address: type('string').describe('Your email address.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
    })['~standard'],
  },
})

export const getSmsEmailSmsStrippedStringsHandler = defineHandler({})

export const postSmsEmailSmsStrippedStringsHandler = defineHandler({
  json: {
    '~standard': type({
      strip_string: type('string').describe(
        'The string that you want to strip from the body of email.',
      ),
    })['~standard'],
  },
})

export const getSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'strip_string?': type('string').describe(
        'The string that you want to strip from the body of email.',
      ),
    })['~standard'],
  },
})

export const deleteSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: {
    '~standard': type({
      rule_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      email_address: type('string').describe('Your email address.'),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
    })['~standard'],
  },
})

export const deleteSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: {
    '~standard': type({
      email_address_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getSmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getSmsHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: { '~standard': type({ date_from: 'string', date_to: 'string' })['~standard'] },
})

export const getSmsInboundHandler = defineHandler({})

export const postSmsInboundHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    })['~standard'],
  },
})

export const putSmsInboundReadHandler = defineHandler({
  json: {
    '~standard': type({
      date_before: type('number').describe(
        'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
      ),
    })['~standard'],
  },
})

export const putSmsInboundReadMessageIdHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const getSmsInboundOutboundMessageIdHandler = defineHandler({
  param: { '~standard': type({ outbound_message_id: 'string' })['~standard'] },
})

export const postSmsPriceHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    })['~standard'],
  },
})

export const getSmsReceiptsHandler = defineHandler({})

export const postSmsReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    })['~standard'],
  },
})

export const putSmsReceiptsReadHandler = defineHandler({
  json: {
    '~standard': type({
      'date_before?': type('number').describe(
        'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
      ),
    })['~standard'],
  },
})

export const getSmsReceiptsMessageIdHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const postSmsSendHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('Recipient country.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'from?': type('string').describe(
        'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
      ),
      'from_email?': type('string').describe(
        'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
    })['~standard'],
  },
})

export const getSmsTemplatesHandler = defineHandler({})

export const postSmsTemplatesHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your template body.'),
      template_name: type('string').describe('Your template name.'),
    })['~standard'],
  },
})

export const putSmsTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      body: type('string').describe('Your template body.'),
      template_name: type('string').describe('Your template name.'),
    })['~standard'],
  },
})

export const deleteSmsTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ template_id: 'string' })['~standard'] },
})

export const putSmsMessageIdCancelHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const getStatisticsSmsHandler = defineHandler({})

export const getStatisticsVoiceHandler = defineHandler({})

export const getSubaccountsHandler = defineHandler({})

export const postSubaccountsHandler = defineHandler({
  json: {
    '~standard': type({
      'access_billing?': type('number').describe('Your access billing flag value, must be 1 or 0.'),
      'access_contacts?': type('number').describe(
        'Your access contacts flag value, must be 1 or 0.',
      ),
      'access_reporting?': type('number').describe(
        'Your access reporting flag value, must be 1 or 0.',
      ),
      'access_settings?': type('number').describe(
        'Your access settings flag value, must be 1 or 0.',
      ),
      'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
      api_username: type('string').describe('Your new api username.'),
      email: type('string').describe('Your new email.'),
      first_name: type('string').describe('Your firstname.'),
      last_name: type('string').describe('Your lastname.'),
      password: type('string').describe('Your new password.'),
      phone_number: type('string').describe('Your phone number in E.164 format.'),
      'share_campaigns?': type('number').describe(
        'Your share campaigns flag value, must be 1 or 0.',
      ),
    })['~standard'],
  },
})

export const getSubaccountsSubaccountIdHandler = defineHandler({
  param: { '~standard': type({ subaccount_id: 'string' })['~standard'] },
})

export const putSubaccountsSubaccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      subaccount_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'access_billing?': type('number').describe('Your access billing flag value, must be 1 or 0.'),
      'access_contacts?': type('number').describe(
        'Your access contacts flag value, must be 1 or 0.',
      ),
      'access_reporting?': type('number').describe(
        'Your access reporting flag value, must be 1 or 0.',
      ),
      'access_settings?': type('number').describe(
        'Your access settings flag value, must be 1 or 0.',
      ),
      'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
      'email?': type('string').describe('Your new email.'),
      'first_name?': type('string').describe('Your firstname.'),
      'last_name?': type('string').describe('Your lastname.'),
      'password?': type('string').describe('Your new password.'),
      'phone_number?': type('string').describe('Your phone number in E.164 format.'),
      'share_campaigns?': type('number').describe(
        'Your share campaigns flag value, must be 1 or 0.',
      ),
    })['~standard'],
  },
})

export const deleteSubaccountsSubaccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      subaccount_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const putSubaccountsSubaccountIdRegenApiKeyHandler = defineHandler({
  param: {
    '~standard': type({
      subaccount_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getTimezonesHandler = defineHandler({})

export const postUploadsConvertConvertHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        content: type('string').describe('Your file contents encoded in `base64`.'),
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
      }),
    ).or(
      type({
        convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
        file: type('string').describe('Your file.'),
      }),
    )['~standard'],
  },
})

export const putVoiceCancelAllHandler = defineHandler({})

export const getVoiceHistoryExportFilenameFilenameHandler = defineHandler({
  param: { '~standard': type({ filename: 'string' })['~standard'] },
})

export const getVoiceHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: { '~standard': type({ date_from: 'string', date_to: 'string' })['~standard'] },
})

export const getVoiceLangHandler = defineHandler({})

export const postVoicePriceHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('The country of the recipient.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'lang?': type('string').describe(
        'au (string, required) - See section on available languages.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      'require_input?': type('number').describe(
        'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
      ),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
      voice: type('string').describe("Either 'female' or 'male'."),
    })['~standard'],
  },
})

export const getVoiceReceiptsHandler = defineHandler({})

export const postVoiceReceiptsHandler = defineHandler({
  json: {
    '~standard': type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    })['~standard'],
  },
})

export const putVoiceReceiptsReadDateBeforeDateBeforeHandler = defineHandler({
  param: {
    '~standard': type({
      date_before: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getVoiceReceiptsMessageIdHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})

export const postVoiceSendHandler = defineHandler({
  json: {
    '~standard': type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('The country of the recipient.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'lang?': type('string').describe(
        'au (string, required) - See section on available languages.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
      ),
      'machine_detection?': type('number').describe(
        'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
      ),
      'require_input?': type('number').describe(
        'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
      ),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
      voice: type('string').describe("Either 'female' or 'male'."),
    })['~standard'],
  },
})

export const putVoiceMessageIdCancelHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
})
