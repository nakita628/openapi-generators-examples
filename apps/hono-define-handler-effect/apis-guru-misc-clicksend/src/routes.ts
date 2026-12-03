import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceptableImportFieldsSchema = Schema.Unknown

export type AcceptableImportFields = Schema.Schema.Type<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = Schema.Unknown

export type AccountActivation = Schema.Schema.Type<typeof AccountActivationSchema>

export const AccountCollectionSchema = Schema.Unknown

export type AccountCollection = Schema.Schema.Type<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = Schema.Unknown

export type AllowedFromEmailAddresses = Schema.Schema.Type<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = Schema.Unknown

export type BuyDedicatedNumber = Schema.Schema.Type<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = Schema.Unknown

export type CSVImportFilePreview = Schema.Schema.Type<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = Schema.Unknown

export type CalculatePrice = Schema.Schema.Type<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = Schema.Unknown

export type CalculatePriceForSMSCampaign = Schema.Schema.Type<
  typeof CalculatePriceForSMSCampaignSchema
>

export const CalculatePricingSchema = Schema.Unknown

export type CalculatePricing = Schema.Schema.Type<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = Schema.Unknown

export type CancelScheduledMessages = Schema.Schema.Type<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = Schema.Unknown

export type CancelVoiceCalls = Schema.Schema.Type<typeof CancelVoiceCallsSchema>

export const ContactSchema = Schema.Unknown

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const ContactCollectionSchema = Schema.Unknown

export type ContactCollection = Schema.Schema.Type<typeof ContactCollectionSchema>

export const ContactListSchema = Schema.Unknown

export type ContactList = Schema.Schema.Type<typeof ContactListSchema>

export const ContactListCollectionSchema = Schema.Unknown

export type ContactListCollection = Schema.Schema.Type<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = Schema.Unknown

export type ContactSuggestions = Schema.Schema.Type<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = Schema.Unknown

export type CountryCollection = Schema.Schema.Type<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = Schema.Unknown

export type CreateSMSCampaign = Schema.Schema.Type<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = Schema.Unknown

export type CreditCardInfo = Schema.Schema.Type<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = Schema.Unknown

export type DeliveryIssues = Schema.Schema.Type<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = Schema.Unknown

export type DeliveryReceipts = Schema.Schema.Type<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = Schema.Unknown

export type DetectAddress = Schema.Schema.Type<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = Schema.Unknown

export type DirectMailCampaign = Schema.Schema.Type<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = Schema.Unknown

export type EmailToSMSAllowedAddress = Schema.Schema.Type<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = Schema.Unknown

export type EmailToSMSAllowedAddressObject = Schema.Schema.Type<
  typeof EmailToSMSAllowedAddressObjectSchema
>

export const EmailCampaignsSchema = Schema.Unknown

export type EmailCampaigns = Schema.Schema.Type<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = Schema.Unknown

export type EmailDeliveryReceiptRules = Schema.Schema.Type<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = Schema.Unknown

export type ExistingSMSCampaigns = Schema.Schema.Type<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = Schema.Unknown

export type ExportContacts = Schema.Schema.Type<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = Schema.Unknown

export type ExportPostLetterHistory = Schema.Schema.Type<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = Schema.Unknown

export type ExportPostcardHistory = Schema.Schema.Type<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = Schema.Unknown

export type FaxDeliveryReceiptRules = Schema.Schema.Type<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = Schema.Unknown

export type FaxHistory = Schema.Schema.Type<typeof FaxHistorySchema>

export const ForgotPasswordSchema = Schema.Unknown

export type ForgotPassword = Schema.Schema.Type<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = Schema.Unknown

export type ForgotUsername = Schema.Schema.Type<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = Schema.Unknown

export type GetCountryPricing = Schema.Schema.Type<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = Schema.Unknown

export type GetPostLetterHistory = Schema.Schema.Type<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = Schema.Unknown

export type GetPostcardHistory = Schema.Schema.Type<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = Schema.Unknown

export type GetSMSStatistics = Schema.Schema.Type<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = Schema.Unknown

export type GetVoiceStatistics = Schema.Schema.Type<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = Schema.Unknown

export type GetAllDedicatedNumbers = Schema.Schema.Type<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = Schema.Unknown

export type ImportContacts = Schema.Schema.Type<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = Schema.Unknown

export type InboundFaxRules = Schema.Schema.Type<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = Schema.Unknown

export type InboundMMS = Schema.Schema.Type<typeof InboundMMSSchema>

export const InboundSMSSchema = Schema.Unknown

export type InboundSMS = Schema.Schema.Type<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = Schema.Unknown

export type InboundSMSRules = Schema.Schema.Type<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = Schema.Unknown

export type MMSHistory = Schema.Schema.Type<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = Schema.Unknown

export type MasterTemplateCategories = Schema.Schema.Type<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = Schema.Unknown

export type MasterTemplates = Schema.Schema.Type<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = Schema.Unknown

export type PostCodeSearch = Schema.Schema.Type<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = Schema.Unknown

export type PostReturnAddress = Schema.Schema.Type<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = Schema.Unknown

export type ReferralAccounts = Schema.Schema.Type<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = Schema.Unknown

export type RemoveDuplicateContacts = Schema.Schema.Type<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = Schema.Unknown

export type RemoveOptedOutContacts = Schema.Schema.Type<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = Schema.Unknown

export type Reseller = Schema.Schema.Type<typeof ResellerSchema>

export const ResellerAccountSchema = Schema.Unknown

export type ResellerAccount = Schema.Schema.Type<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = Schema.Unknown

export type ResellerAccounts = Schema.Schema.Type<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = Schema.Unknown

export type ResellerSubdomain = Schema.Schema.Type<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = Schema.Unknown

export type SDKDownload = Schema.Schema.Type<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = Schema.Unknown

export type SMSDeliveryReceiptRules = Schema.Schema.Type<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = Schema.Unknown

export type SMSHistory = Schema.Schema.Type<typeof SMSHistorySchema>

export const SearchContactsListsSchema = Schema.Unknown

export type SearchContactsLists = Schema.Schema.Type<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = Schema.Unknown

export type SearchDedicatedNumbersByCountry = Schema.Schema.Type<
  typeof SearchDedicatedNumbersByCountrySchema
>

export const SendFaxSchema = Schema.Unknown

export type SendFax = Schema.Schema.Type<typeof SendFaxSchema>

export const SendPostLetterSchema = Schema.Unknown

export type SendPostLetter = Schema.Schema.Type<typeof SendPostLetterSchema>

export const SendPostcardSchema = Schema.Unknown

export type SendPostcard = Schema.Schema.Type<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = Schema.Unknown

export type SendAVoiceCallTextToSpeech = Schema.Schema.Type<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = Schema.Unknown

export type SendAnMMS = Schema.Schema.Type<typeof SendAnMMSSchema>

export const SendAnSMSSchema = Schema.Unknown

export type SendAnSMS = Schema.Schema.Type<typeof SendAnSMSSchema>

export const StrippedStringsSchema = Schema.Unknown

export type StrippedStrings = Schema.Schema.Type<typeof StrippedStringsSchema>

export const SubaccountSchema = Schema.Unknown

export type Subaccount = Schema.Schema.Type<typeof SubaccountSchema>

export const SubaccountCollectionSchema = Schema.Unknown

export type SubaccountCollection = Schema.Schema.Type<typeof SubaccountCollectionSchema>

export const TemplatesSchema = Schema.Unknown

export type Templates = Schema.Schema.Type<typeof TemplatesSchema>

export const TimezonesSchema = Schema.Unknown

export type Timezones = Schema.Schema.Type<typeof TimezonesSchema>

export const TransactionalEmailSchema = Schema.Unknown

export type TransactionalEmail = Schema.Schema.Type<typeof TransactionalEmailSchema>

export const TransferContactSchema = Schema.Unknown

export type TransferContact = Schema.Schema.Type<typeof TransferContactSchema>

export const URLShorteningSchema = Schema.Unknown

export type URLShortening = Schema.Schema.Type<typeof URLShorteningSchema>

export const UploadImageSchema = Schema.Unknown

export type UploadImage = Schema.Schema.Type<typeof UploadImageSchema>

export const UploadAFileSchema = Schema.Unknown

export type UploadAFile = Schema.Schema.Type<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = Schema.Unknown

export type UserEmailTemplates = Schema.Schema.Type<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = Schema.Unknown

export type VerifyForgotPassword = Schema.Schema.Type<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = Schema.Unknown

export type VoiceDeliveryReceiptRules = Schema.Schema.Type<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = Schema.Unknown

export type VoiceHistory = Schema.Schema.Type<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = Schema.Unknown

export type VoiceLanguages = Schema.Schema.Type<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        url: Schema.String.annotate({
          description: "Your URL if using the push option or 'poll' if using the pull option.",
        }),
      }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        from_email_address_id: Schema.Number.annotate({
          description: 'The allowed email address id.',
        }),
        from_name: Schema.String.annotate({
          description: 'The name that will appear on the email.',
        }),
        list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
        name: Schema.String.annotate({ description: 'The name of the sender.' }),
        schedule: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          }),
        ),
        subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
        template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
        country: Schema.String.annotate({ description: 'Client country.' }),
        password: Schema.String.annotate({ description: 'Your password.' }),
        user_email: Schema.String.annotate({ description: 'Your email.' }),
        user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
        user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
        user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
        username: Schema.String.annotate({ description: 'Your username.' }),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        address_city: Schema.String.annotate({ description: 'Your address city.' }),
        address_country: Schema.String.annotate({
          description: 'Two-letter country code defined in ISO 3166.',
        }),
        address_line_1: Schema.String.annotate({ description: 'Your address line 1.' }),
        address_line_2: Schema.optionalKey(
          Schema.String.annotate({ description: 'Your address line 2.' }),
        ),
        address_name: Schema.String.annotate({ description: 'Your address name.' }),
        address_postal_code: Schema.Number.annotate({ description: 'Your address postal code.' }),
        address_state: Schema.String.annotate({ description: 'Your address state.' }),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        action: Schema.String.annotate({ description: 'Action' }),
        action_address: Schema.String.annotate({ description: 'Action Address' }),
        dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
        enabled: Schema.Number.annotate({ description: 'Enable' }),
        rule_name: Schema.String.annotate({ description: 'Rule Name' }),
      }).annotate({
        jsonSchemaExamples: [
          {
            action: 'EMAIL_FIXED',
            action_address: 'email@domain.com',
            dedicated_number: '+61298441484',
            enabled: 1,
            rule_name: 'Rule Name',
          },
        ],
      }),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        action: Schema.String.annotate({ description: 'Action.' }),
        action_address: Schema.String.annotate({ description: 'Action Address.' }),
        enabled: Schema.Number.annotate({ description: 'Enabled.' }),
        match_type: Schema.Number.annotate({
          description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
        }),
        rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
      }).annotate({
        jsonSchemaExamples: [
          {
            action: 'EMAIL_FIXED',
            action_address: 'john@doe.com',
            enabled: 1,
            match_type: 3,
            rule_name: 'My Rule',
          },
        ],
      }),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
        custom_string: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Your reference. Will be passed back with all replies and delivery reports.',
          }),
        ),
        file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
        from: Schema.optionalKey(
          Schema.String.annotate({ description: 'Your sender id. Must be a valid fax number.' }),
        ),
        from_email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'An email address where the reply should be emailed to.',
          }),
        ),
        list_id: Schema.optionalKey(
          Schema.Number.annotate({
            description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
          }),
        ),
        messages: Schema.Array(Schema.Unknown).annotate({ description: 'Your messages.' }),
        schedule: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          }),
        ),
        source: Schema.optionalKey(
          Schema.String.annotate({
            description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
          }),
        ),
        to: Schema.String.annotate({
          description:
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
        }),
      }).annotate({
        jsonSchemaExamples: [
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
    },
  },
}

export const getAccountHandler = defineHandler({})

export const putAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
      country: Schema.String.annotate({ description: 'Your country.' }),
      password: Schema.String.annotate({ description: 'Your password.' }),
      private_uploads: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
      ),
      setting_sms_hide_business_name: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
      ),
      setting_sms_hide_your_number: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
      ),
      timezone: Schema.String.annotate({ description: 'Timezone.' }),
      user_email: Schema.String.annotate({ description: 'Your email.' }),
      user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
      user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
      user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      username: Schema.String.annotate({ description: 'Your username.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
      country: Schema.String.annotate({ description: 'Your country.' }),
      password: Schema.String.annotate({ description: 'Your password.' }),
      user_email: Schema.String.annotate({ description: 'Your email.' }),
      user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
      user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
      user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      username: Schema.String.annotate({ description: 'Your username.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      month: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      type: Schema.String,
    }),
  ),
})

export const putAccountVerifySendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      user_phone: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }],
    }),
  ),
})

export const putAccountVerifyVerifyActivationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ activation_token: Schema.String })),
})

export const getAutomationsEmailReceiptHandler = defineHandler({})

export const postAutomationsEmailReceiptHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putAutomationsEmailReceiptRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
      action_address: Schema.optionalKey(
        Schema.String.annotate({ description: 'Action Address.' }),
      ),
      enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
      match_type: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
      ),
      rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getAutomationsFaxInboundHandler = defineHandler({})

export const postAutomationsFaxInboundHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action' }),
      action_address: Schema.String.annotate({ description: 'Action Address' }),
      dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
      enabled: Schema.Number.annotate({ description: 'Enable' }),
      rule_name: Schema.String.annotate({ description: 'Rule Name' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putAutomationsFaxInboundInboundRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action' }),
      action_address: Schema.String.annotate({ description: 'Action Address' }),
      dedicated_number: Schema.String.annotate({ description: 'Decicated Number' }),
      enabled: Schema.Number.annotate({ description: 'Enable' }),
      rule_name: Schema.String.annotate({ description: 'Rule Name' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getAutomationsFaxReceiptsHandler = defineHandler({})

export const postAutomationsFaxReceiptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      match_type: Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putAutomationsFaxReceiptsRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.String.annotate({ description: 'Action.' })),
      action_address: Schema.optionalKey(
        Schema.String.annotate({ description: 'Action Address.' }),
      ),
      enabled: Schema.optionalKey(Schema.Number.annotate({ description: 'Enabled.' })),
      match_type: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Match Type. 0=All reports.' }),
      ),
      rule_name: Schema.optionalKey(Schema.String.annotate({ description: 'Rule Name.' })),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getAutomationsSmsInboundHandler = defineHandler({})

export const postAutomationsSmsInboundIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      dedicated_number: Schema.Number.annotate({ description: 'Dedicated Number.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
      message_search_type: Schema.Number.annotate({
        description:
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
      }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putAutomationsSmsInboundInboundRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      dedicated_number: Schema.String.annotate({ description: 'Dedicated Number' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      message_search_term: Schema.String.annotate({ description: 'Message Search Term.' }),
      message_search_type: Schema.Number.annotate({
        description:
          'Message Search Type: 0=Any message, 1=starts with, 2=contains, 3=does not contain.',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      inbound_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getAutomationsSmsReceiptsHandler = defineHandler({})

export const postAutomationsSmsReceiptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      match_type: Schema.Number.annotate({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      receipt_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putAutomationsSmsReceiptsReceiptRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      receipt_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      match_type: Schema.Number.annotate({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      receipt_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getAutomationsVoiceReceiptsHandler = defineHandler({})

export const postAutomationsVoiceReceiptsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      match_type: Schema.Number.annotate({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      receipt_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putAutomationsVoiceReceiptsReceiptRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      receipt_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.String.annotate({ description: 'Action.' }),
      action_address: Schema.String.annotate({ description: 'Action Address.' }),
      enabled: Schema.Number.annotate({ description: 'Enabled.' }),
      match_type: Schema.Number.annotate({
        description: 'Match Type. 0=All reports, 1=Only failed, 2=Only successful.',
      }),
      rule_name: Schema.String.annotate({ description: 'Rule Name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      receipt_rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getContactSuggestionsHandler = defineHandler({})

export const getCountriesHandler = defineHandler({})

export const getDeliveryIssuesHandler = defineHandler({})

export const postDeliveryIssuesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_comments: Schema.optionalKey(
        Schema.String.annotate({ description: "The user's comments." }),
      ),
      description: Schema.String.annotate({ description: 'The description of the message.' }),
      email_address: Schema.String.annotate({ description: "The user's email address." }),
      message_id: Schema.String.annotate({ description: 'The message id of the message.' }),
      type: Schema.String.annotate({
        description:
          'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_email_address_id: Schema.Number.annotate({
        description: 'The allowed email address id.',
      }),
      from_name: Schema.String.annotate({ description: 'The name that will appear on the email.' }),
      list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
      name: Schema.String.annotate({ description: 'The name of the sender.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
      template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_email_address_id: Schema.Number.annotate({
        description: 'The allowed email address id.',
      }),
      from_name: Schema.String.annotate({ description: 'The name that will appear on the email.' }),
      list_id: Schema.Number.annotate({ description: 'The list id you want to access.' }),
      name: Schema.String.annotate({ description: 'The name of the sender.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      subject: Schema.String.annotate({ description: 'The subject of the email campaign.' }),
      template_id: Schema.Number.annotate({ description: 'The template id you want to use.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putEmailCampaignsEmailCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_email_address_id: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The allowed email address id.' }),
      ),
      from_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name that will appear on the email.' }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The list id you want to access.' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the sender.' })),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      subject: Schema.optionalKey(
        Schema.String.annotate({ description: 'The subject of the email campaign.' }),
      ),
      template_id: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The template id you want to use.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putEmailAddressVerifyEmailAddressIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putEmailAddressVerifyEmailAddressIdVerifyActivationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      activation_token: Schema.String,
    }),
  ),
})

export const getEmailAddressesHandler = defineHandler({})

export const postEmailAddressesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Body: Schema.optionalKey(
        Schema.String.annotate({ description: '{\n    "email_address" : "test222@user.com"\n}' }),
      ),
      email_address: Schema.String.annotate({ description: 'Your email.' }),
    }).annotate({ jsonSchemaExamples: [{ Body: '', email_address: 'johndoe1@user.com' }] }),
  ),
})

export const getEmailAddressesEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const deleteEmailAddressesEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getEmailHistoryHandler = defineHandler({})

export const getEmailHistoryExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getEmailMasterTemplatesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesHandler = defineHandler({})

export const getEmailMasterTemplatesCategoriesCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category_id: Schema.String })),
})

export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ category_id: Schema.String })),
})

export const getEmailMasterTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
})

export const postEmailPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachments: Schema.Array(Schema.Unknown).annotate({
        description: 'The attachments of the email. See sample request for more details.',
      }),
      bcc: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The bcc of the email. See sample request for more details.',
        }),
      ),
      body: Schema.String.annotate({ description: 'The content of the email.' }),
      cc: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The cc of the email. See sample request for more details.',
        }),
      ),
      'from.email_address_id': Schema.Number.annotate({
        description: "The sender's email address id.",
      }),
      'from.name': Schema.optionalKey(
        Schema.String.annotate({ description: "The sender's name." }),
      ),
      subject: Schema.String.annotate({ description: 'The subject of the email.' }),
      to: Schema.Array(Schema.Unknown).annotate({
        description: 'The recipients of the email. See sample request for more details.',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const postEmailSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachments: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'The attachments of the email.' }),
      ),
      bcc: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The bcc of the email. Follows the same structure as `to`.',
        }),
      ),
      body: Schema.String.annotate({ description: 'The content of the email.' }),
      cc: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description: 'The cc of the email. Follows the same structure as `to`.',
        }),
      ),
      'from.email_address_id': Schema.Number.annotate({
        description: "The sender's email address ID.",
      }),
      'from.name': Schema.optionalKey(
        Schema.String.annotate({ description: "The sender's name." }),
      ),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      to: Schema.Array(Schema.Unknown).annotate({ description: 'The recipients of the email.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id_master: Schema.Number.annotate({
        description: 'The ID of the master template you want to base on.',
      }),
      template_name: Schema.String.annotate({
        description: 'The intended name for the new template.',
      }),
    }).annotate({ jsonSchemaExamples: [{ template_id_master: 57, template_name: 'Minions' }] }),
  ),
})

export const postEmailTemplatesImagesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      image: Schema.optionalKey(
        Schema.String.annotate({ description: 'Uploads your selected image file.' }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'Uploads the image from the supplied URL.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }],
    }),
  ),
})

export const getEmailTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putEmailTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your template body.' }),
      template_name: Schema.String.annotate({
        description: 'The intended name for the new template.',
      }),
    }),
  ),
})

export const deleteEmailTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getFaxHistoryExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderByHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_from: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      date_to: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      q: Schema.String,
      order_by: Schema.String,
    }),
  ),
})

export const postFaxPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your sender id. Must be a valid fax number.' }),
      ),
      from_email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An email address where the reply should be emailed to.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      messages: Schema.Array(Schema.Unknown).annotate({ description: 'Your messages.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putFaxReceiptsReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_before: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ date_before: 1441958441 }] }),
  ),
})

export const getFaxReceiptsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const postFaxSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your sender id. Must be a valid fax number.' }),
      ),
      from_email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An email address where the reply should be emailed to.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      messages: Schema.Array(Schema.Unknown).annotate({ description: 'Your messages.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ description: 'Your username.' }) }).annotate(
      { jsonSchemaExamples: [{ username: '0F6pKiiuca' }] },
    ),
  ),
})

export const putForgotPasswordVerifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      activation_token: Schema.String.annotate({ description: 'Your email activation token.' }),
      password: Schema.String.annotate({ description: 'Your new password.' }),
      subaccount_id: Schema.Number.annotate({ description: 'Your subaccount id.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
        }),
      ),
      email: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your email. This is required if phone_number is not present.',
        }),
      ),
      phone_number: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Your phone number. This is required if email is not present.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ country: 'US', phone_number: '3108147982' }] }),
  ),
})

export const getListsHandler = defineHandler({})

export const postListsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_name: Schema.String.annotate({ description: 'Your contact list name.' }),
    }).annotate({ jsonSchemaExamples: [{ list_name: 'ListCT3QrVL4od' }] }),
  ),
})

export const putListsFromListIdContactsContactIdToListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      from_list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      contact_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      to_list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your new contact list name.' }),
      ),
    }).annotate({ jsonSchemaExamples: [{ list_name: 'ListlPJf33ksjP' }] }),
  ),
})

export const deleteListsListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getListsListIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const postListsListIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address_city: Schema.optionalKey(Schema.String.annotate({ description: 'Contact city.' })),
      address_country: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact two-letter country code defined in ISO 3166.',
        }),
      ),
      address_line_1: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact address line 1.' }),
      ),
      address_line_2: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact address line 2.' }),
      ),
      address_postal_code: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact postal code.' }),
      ),
      address_state: Schema.optionalKey(Schema.String.annotate({ description: 'Contact state.' })),
      custom_1: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 1 text.' }),
      ),
      custom_2: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 2 text.' }),
      ),
      custom_3: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 3 text.' }),
      ),
      custom_4: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 4 text.' }),
      ),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email.' })),
      fax_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact fax number.' }),
      ),
      first_name: Schema.optionalKey(Schema.String.annotate({ description: 'Contact firstname.' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Contact lastname.' })),
      organization_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your organization name.' }),
      ),
      phone_number: Schema.String.annotate({
        description: 'Contact phone number in E.164 format.',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      contact_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putListsListIdContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      contact_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address_city: Schema.optionalKey(Schema.String.annotate({ description: 'Contact city.' })),
      address_country: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact two-letter country code defined in ISO 3166.',
        }),
      ),
      address_line_1: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact address line 1.' }),
      ),
      address_line_2: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact address line 2.' }),
      ),
      address_postal_code: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact postal code.' }),
      ),
      address_state: Schema.optionalKey(Schema.String.annotate({ description: 'Contact state.' })),
      custom_1: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 1 text.' }),
      ),
      custom_2: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 2 text.' }),
      ),
      custom_3: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 3 text.' }),
      ),
      custom_4: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact custom 4 text.' }),
      ),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email.' })),
      fax_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact fax number.' }),
      ),
      first_name: Schema.optionalKey(Schema.String.annotate({ description: 'Contact firstname.' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Contact lastname.' })),
      organization_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact organization name.' }),
      ),
      phone_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Contact phone number in E.164 format.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      contact_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getListsListIdExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ filename: Schema.String, list_id: Schema.String }),
  ),
})

export const postListsListIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      field_order: Schema.Array(Schema.Unknown).annotate({
        description: 'Your field order for your contact import file.',
      }),
      file_url: Schema.String.annotate({ description: 'Path to your CSV import file.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_url: Schema.String.annotate({ description: 'Path to your CSV import file.' }),
    }).annotate({
      jsonSchemaExamples: [{ file_url: 'http://yourdomain.com/5485EA6144/79E8/import.csv' }],
    }),
  ),
})

export const getListsListIdImportFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String })),
})

export const putListsListIdRemoveDuplicatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Array(Schema.Unknown).annotate({
        description: "List of Contact's fields to be used for checking.",
      }),
    }).annotate({
      jsonSchemaExamples: [
        { fields: ['phone_number', 'first_name', 'last_name', 'fax_number', 'address_country'] },
      ],
    }),
  ),
})

export const putListsListIdRemoveOptedOutContactsOptOutListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      opt_out_list_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putMmsCancelAllHandler = defineHandler({})

export const getMmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      order_by: Schema.String,
      date_from: Schema.String,
      date_to: Schema.String,
    }),
  ),
})

export const postMmsPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your message.' }),
      country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      from_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      media_file: Schema.String.annotate({ description: 'Media file you want to send.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      subject: Schema.String.annotate({ description: 'Subject line. Maximum 20 characters.' }),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const postMmsSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your message.' }),
      country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The number to send from. Either leave blank or use a ClickSend number only.',
        }),
      ),
      from_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      media_file: Schema.String.annotate({ description: 'Media file you want to send.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      subject: Schema.String.annotate({ description: 'Subject line. Maximum 20 characters.' }),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const getNumbersHandler = defineHandler({})

export const postNumbersBuyDedicatedNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dedicated_number: Schema.String })),
})

export const getNumbersSearchCountrySearch1SearchType2Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      search: Schema.String,
      search_type: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getPostDirectMailCampaignsHandler = defineHandler({})

export const postPostDirectMailCampaignsPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      areas: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'List of location where you want to send your campaign, and the quantity per location.',
        }),
      ),
      file_urls: Schema.Array(Schema.Unknown).annotate({
        description: 'Campaign file urls. You can submit max 2 file urls.',
      }),
      name: Schema.String.annotate({ description: 'Campaign name.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      size: Schema.String.annotate({ description: 'Campaign file size. It can be A5 or DL.' }),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      areas: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          description:
            'List of location where you want to send your campaign, and the quantity per location.',
        }),
      ),
      file_urls: Schema.Array(Schema.Unknown).annotate({
        description: 'Campaign file urls. You can submit max 2 file urls.',
      }),
      name: Schema.String.annotate({ description: 'Campaign name.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      size: Schema.String.annotate({ description: 'Campaign file size. It can be A5 or DL.' }),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, query: Schema.String })),
})

export const postPostLettersDetectAddressHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        content: Schema.String.annotate({ description: 'Your file contents encoded in `base64`.' }),
      }).annotate({ jsonSchemaExamples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
      Schema.Struct({
        address: Schema.String.annotate({ description: 'Your file contents encoded in `base64`.' }),
      }).annotate({
        jsonSchemaExamples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }],
      }),
    ]),
  ),
})

export const getPostLettersHistoryHandler = defineHandler({})

export const getPostLettersHistoryExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const postPostLettersPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      colour: Schema.optionalKey(Schema.Number.annotate({ description: 'Is it in colored?' })),
      duplex: Schema.optionalKey(Schema.Number.annotate({ description: 'Is it in duplex?' })),
      file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
      priority_post: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' }),
      ),
      recipients: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
      ),
      template_used: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      colour: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Is it in colour? 0 = Black and White, 1 = Colour.',
        }),
      ),
      duplex: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' }),
      ),
      file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
      priority_post: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' }),
      ),
      recipients: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
      ),
      template_used: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getPostPostcardsHistoryHandler = defineHandler({})

export const postPostPostcardsPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_urls: Schema.Array(Schema.Unknown).annotate({
        description: 'Postcard file urls. You can submit max 2 file urls.',
      }),
      recipients: Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      file_urls: Schema.Array(Schema.Unknown).annotate({
        description: 'Postcard file urls. You can submit max 2 file urls.',
      }),
      recipients: Schema.Array(Schema.Unknown).annotate({ description: 'Your recipients.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address_city: Schema.String.annotate({ description: 'Your address city.' }),
      address_country: Schema.String.annotate({
        description: 'Two-letter country code defined in ISO 3166.',
      }),
      address_line_1: Schema.String.annotate({ description: 'Your address line 1.' }),
      address_line_2: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your address line 2.' }),
      ),
      address_name: Schema.String.annotate({ description: 'Your address name.' }),
      address_postal_code: Schema.Number.annotate({ description: 'Your address postal code.' }),
      address_state: Schema.String.annotate({ description: 'Your address state.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putPostReturnAddressesReturnAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address_city: Schema.String.annotate({ description: 'Your address city.' }),
      address_country: Schema.String.annotate({
        description: 'Two-letter country code defined in ISO 3166.',
      }),
      address_line_1: Schema.String.annotate({ description: 'Your address line 1.' }),
      address_line_2: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your address line 2.' }),
      ),
      address_name: Schema.String.annotate({ description: 'Your address name.' }),
      address_postal_code: Schema.Number.annotate({ description: 'Your address postal code.' }),
      address_state: Schema.String.annotate({ description: 'Your address state.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getPricingCountryCurrencyCurrencyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, currency: Schema.String }),
  ),
})

export const getRechargeCreditCardHandler = defineHandler({})

export const putRechargeCreditCardHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      bank_name: Schema.String.annotate({
        description: "Your bank's name that issued the credit card.",
      }),
      cvc: Schema.Number.annotate({ description: 'Your CVC digits.' }),
      expiry_month: Schema.Number.annotate({ description: 'Your credit card expiry month.' }),
      expiry_year: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your credit card expiry year.' }),
      ),
      name: Schema.String.annotate({ description: 'Your name.' }),
      number: Schema.optionalKey(Schema.Number.annotate({ description: 'Your credit card no.' })),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
})

export const putRechargePurchasePackageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      package_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getRechargeTransactionsHandler = defineHandler({})

export const getRechargeTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })),
})

export const getReferralAccountsHandler = defineHandler({})

export const getResellerHandler = defineHandler({})

export const putResellerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      allow_public_signups: Schema.Number.annotate({ description: 'Allow public signups.' }),
      colour_navigation: Schema.String.annotate({ description: 'Colour navigation.' }),
      company_name: Schema.String.annotate({ description: 'Company name.' }),
      default_margin: Schema.Number.annotate({ description: 'Default margin.' }),
      default_margin_numbers: Schema.Number.annotate({ description: 'Default margin numbers.' }),
      logo_url_dark: Schema.String.annotate({ description: 'Logo URL (dark)' }),
      logo_url_light: Schema.String.annotate({ description: 'Logo URL (light)' }),
      subdomain: Schema.String.annotate({ description: 'Subdomain.' }),
      trial_balance: Schema.Number.annotate({ description: 'Trial balance.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
      country: Schema.String.annotate({ description: 'Client country.' }),
      password: Schema.String.annotate({ description: 'Your password.' }),
      user_email: Schema.String.annotate({ description: 'Your email.' }),
      user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
      user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
      user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      username: Schema.String.annotate({ description: 'Your username.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
      country: Schema.String.annotate({ description: 'Client country.' }),
      password: Schema.String.annotate({ description: 'Your password.' }),
      reseller_user_id: Schema.Number.annotate({ description: 'Reseller User ID.' }),
      user_email: Schema.String.annotate({ description: 'Your email.' }),
      user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
      user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
      user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      username: Schema.String.annotate({ description: 'Your username.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putResellerAccountsClientUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_user_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
      country: Schema.String.annotate({ description: 'Client country.' }),
      password: Schema.String.annotate({ description: 'Your password.' }),
      user_email: Schema.String.annotate({ description: 'Your email.' }),
      user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
      user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
      user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      username: Schema.String.annotate({ description: 'Your username.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      balance: Schema.Number.annotate({ description: 'Your amount.' }),
      client_user_id: Schema.String.annotate({ description: 'Your client user id.' }),
      currency: Schema.String.annotate({ description: 'Your currency.' }),
    }).annotate({ jsonSchemaExamples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
  ),
})

export const getResellerSubdomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subdomain: Schema.String })),
})

export const getSdkDownloadTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
})

export const getSearchContactsListsQQHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String })),
})

export const getSmsCampaignsHandler = defineHandler({})

export const postSmsCampaignsPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your campaign message.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: Schema.Number.annotate({ description: 'Your list id.' }),
      name: Schema.String.annotate({ description: 'Your campaign name.' }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your campaign message.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: Schema.Number.annotate({ description: 'Your list id.' }),
      name: Schema.String.annotate({ description: 'Your campaign name.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      url_to_shorten: Schema.String.annotate({
        description:
          'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      filename: Schema.String,
    }),
  ),
})

export const getSmsCampaignsCampaignIdLinkStatisticsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getSmsCampaignsCampaignIdLinkTrackingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sms_campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putSmsCampaignsSmsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sms_campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your campaign message.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: Schema.Number.annotate({ description: 'Your list id.' }),
      name: Schema.String.annotate({ description: 'Your campaign name.' }),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sms_campaign_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putSmsCancelAllHandler = defineHandler({})

export const getSmsEmailSmsHandler = defineHandler({})

export const postSmsEmailSmsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address: Schema.String.annotate({ description: 'Your email address.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }],
    }),
  ),
})

export const getSmsEmailSmsStrippedStringsHandler = defineHandler({})

export const postSmsEmailSmsStrippedStringsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      strip_string: Schema.String.annotate({
        description: 'The string that you want to strip from the body of email.',
      }),
    }).annotate({ jsonSchemaExamples: [{ strip_string: '~~~test~~~' }] }),
  ),
})

export const getSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      strip_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The string that you want to strip from the body of email.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ strip_string: '~~~test1~~~' }] }),
  ),
})

export const deleteSmsEmailSmsStrippedStringsRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rule_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address: Schema.String.annotate({ description: 'Your email address.' }),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }],
    }),
  ),
})

export const deleteSmsEmailSmsEmailAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      email_address_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getSmsHistoryExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getSmsHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ date_from: Schema.String, date_to: Schema.String }),
  ),
})

export const getSmsInboundHandler = defineHandler({})

export const postSmsInboundHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putSmsInboundReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_before: Schema.Number.annotate({
        description:
          'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
      }),
    }).annotate({ jsonSchemaExamples: [{ date_before: 1442398100 }] }),
  ),
})

export const putSmsInboundReadMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const getSmsInboundOutboundMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ outbound_message_id: Schema.String })),
})

export const postSmsPriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your message.' }),
      country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putSmsReceiptsReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_before: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ date_before: 1441958441 }] }),
  ),
})

export const getSmsReceiptsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const postSmsSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your message.' }),
      country: Schema.optionalKey(Schema.String.annotate({ description: 'Recipient country.' })),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      from: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
        }),
      ),
      from_email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your template body.' }),
      template_name: Schema.String.annotate({ description: 'Your template name.' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          body: 'This is a sample content: H7YI68B3yk for this template.',
          template_name: 'Template 501916',
        },
      ],
    }),
  ),
})

export const putSmsTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your template body.' }),
      template_name: Schema.String.annotate({ description: 'Your template name.' }),
    }).annotate({
      jsonSchemaExamples: [
        {
          body: 'This is a sample content: Sc0KNWgSMG for this template.',
          template_name: 'I am updated',
        },
      ],
    }),
  ),
})

export const deleteSmsTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })),
})

export const putSmsMessageIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const getStatisticsSmsHandler = defineHandler({})

export const getStatisticsVoiceHandler = defineHandler({})

export const getSubaccountsHandler = defineHandler({})

export const postSubaccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_billing: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access billing flag value, must be 1 or 0.' }),
      ),
      access_contacts: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access contacts flag value, must be 1 or 0.' }),
      ),
      access_reporting: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Your access reporting flag value, must be 1 or 0.',
        }),
      ),
      access_settings: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access settings flag value, must be 1 or 0.' }),
      ),
      access_users: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access users flag value, must be 1 or 0.' }),
      ),
      api_username: Schema.String.annotate({ description: 'Your new api username.' }),
      email: Schema.String.annotate({ description: 'Your new email.' }),
      first_name: Schema.String.annotate({ description: 'Your firstname.' }),
      last_name: Schema.String.annotate({ description: 'Your lastname.' }),
      password: Schema.String.annotate({ description: 'Your new password.' }),
      phone_number: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      share_campaigns: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your share campaigns flag value, must be 1 or 0.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ subaccount_id: Schema.String })),
})

export const putSubaccountsSubaccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subaccount_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_billing: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access billing flag value, must be 1 or 0.' }),
      ),
      access_contacts: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access contacts flag value, must be 1 or 0.' }),
      ),
      access_reporting: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Your access reporting flag value, must be 1 or 0.',
        }),
      ),
      access_settings: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access settings flag value, must be 1 or 0.' }),
      ),
      access_users: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your access users flag value, must be 1 or 0.' }),
      ),
      email: Schema.optionalKey(Schema.String.annotate({ description: 'Your new email.' })),
      first_name: Schema.optionalKey(Schema.String.annotate({ description: 'Your firstname.' })),
      last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Your lastname.' })),
      password: Schema.optionalKey(Schema.String.annotate({ description: 'Your new password.' })),
      phone_number: Schema.optionalKey(
        Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
      ),
      share_campaigns: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Your share campaigns flag value, must be 1 or 0.' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subaccount_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const putSubaccountsSubaccountIdRegenApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      subaccount_id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getTimezonesHandler = defineHandler({})

export const postUploadsConvertConvertHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        content: Schema.String.annotate({ description: 'Your file contents encoded in `base64`.' }),
        convert: Schema.String.annotate({
          description: 'Conversion type: `fax`, `mms`, `csv` or `post`',
        }),
      }).annotate({
        jsonSchemaExamples: [
          {
            content:
              'PGh0bWw+PGhlYWQ+PHN0eWxlIHR5cGU9InRleHQvY3NzIj5ib2R5IHsgZm9udC1mYW1pbHk6J0FyaWFsJzsgfTwvc3R5bGU+PHRpdGxlPkhpPC90aXRsZT48L2hlYWQ+PGJvZHk+PGgxPkhlbGxvIHRoZXJlPC9oMT48aDI+SG93IGFyZSB5b3UgdG9kYXk/PC9oMj48L2JvZHk+PC9odG1sPg==',
          },
        ],
      }),
      Schema.Struct({
        convert: Schema.String.annotate({
          description: 'Conversion type: `fax`, `mms`, `csv` or `post`',
        }),
        file: Schema.String.annotate({ description: 'Your file.' }),
      }),
    ]),
  ),
})

export const putVoiceCancelAllHandler = defineHandler({})

export const getVoiceHistoryExportFilenameFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getVoiceHistoryDateFromDateFromDateToDateToHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ date_from: Schema.String, date_to: Schema.String }),
  ),
})

export const getVoiceLangHandler = defineHandler({})

export const postVoicePriceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your message.' }),
      country: Schema.optionalKey(
        Schema.String.annotate({ description: 'The country of the recipient.' }),
      ),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      lang: Schema.optionalKey(
        Schema.String.annotate({
          description: 'au (string, required) - See section on available languages.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
        }),
      ),
      require_input: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
      voice: Schema.String.annotate({ description: "Either 'female' or 'male'." }),
    }).annotate({
      jsonSchemaExamples: [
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.annotate({
        description: "Your URL if using the push option or 'poll' if using the pull option.",
      }),
    }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
  ),
})

export const putVoiceReceiptsReadDateBeforeDateBeforeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_before: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
})

export const getVoiceReceiptsMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})

export const postVoiceSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.String.annotate({ description: 'Your message.' }),
      country: Schema.optionalKey(
        Schema.String.annotate({ description: 'The country of the recipient.' }),
      ),
      custom_string: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your reference. Will be passed back with all replies and delivery reports.',
        }),
      ),
      lang: Schema.optionalKey(
        Schema.String.annotate({
          description: 'au (string, required) - See section on available languages.',
        }),
      ),
      list_id: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
        }),
      ),
      machine_detection: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
        }),
      ),
      require_input: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
        }),
      ),
      schedule: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
        }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: "Your method of sending e.g. 'wordpress', 'php', 'c#'.",
        }),
      ),
      to: Schema.String.annotate({
        description:
          'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      }),
      voice: Schema.String.annotate({ description: "Either 'female' or 'male'." }),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
})
