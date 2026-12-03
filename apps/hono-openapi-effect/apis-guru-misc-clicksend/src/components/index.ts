import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AcceptableImportFieldsSchema = Schema.Unknown.annotate({
  identifier: 'Acceptable_Import_Fields',
})

export type AcceptableImportFields = Schema.Schema.Type<typeof AcceptableImportFieldsSchema>

export const AccountActivationSchema = Schema.Unknown.annotate({ identifier: 'Account_Activation' })

export type AccountActivation = Schema.Schema.Type<typeof AccountActivationSchema>

export const AccountCollectionSchema = Schema.Unknown.annotate({ identifier: 'Account_Collection' })

export type AccountCollection = Schema.Schema.Type<typeof AccountCollectionSchema>

export const AllowedFromEmailAddressesSchema = Schema.Unknown.annotate({
  identifier: 'Allowed_From_Email_Addresses',
})

export type AllowedFromEmailAddresses = Schema.Schema.Type<typeof AllowedFromEmailAddressesSchema>

export const BuyDedicatedNumberSchema = Schema.Unknown.annotate({
  identifier: 'Buy_dedicated_number',
})

export type BuyDedicatedNumber = Schema.Schema.Type<typeof BuyDedicatedNumberSchema>

export const CSVImportFilePreviewSchema = Schema.Unknown.annotate({
  identifier: 'CSV_Import_File_Preview',
})

export type CSVImportFilePreview = Schema.Schema.Type<typeof CSVImportFilePreviewSchema>

export const CalculatePriceSchema = Schema.Unknown.annotate({ identifier: 'Calculate_Price' })

export type CalculatePrice = Schema.Schema.Type<typeof CalculatePriceSchema>

export const CalculatePriceForSMSCampaignSchema = Schema.Unknown.annotate({
  identifier: 'Calculate_Price_for_SMS_Campaign',
})

export type CalculatePriceForSMSCampaign = Schema.Schema.Type<
  typeof CalculatePriceForSMSCampaignSchema
>

export const CalculatePricingSchema = Schema.Unknown.annotate({ identifier: 'Calculate_Pricing' })

export type CalculatePricing = Schema.Schema.Type<typeof CalculatePricingSchema>

export const CancelScheduledMessagesSchema = Schema.Unknown.annotate({
  identifier: 'Cancel_Scheduled_Messages',
})

export type CancelScheduledMessages = Schema.Schema.Type<typeof CancelScheduledMessagesSchema>

export const CancelVoiceCallsSchema = Schema.Unknown.annotate({ identifier: 'Cancel_Voice_Calls' })

export type CancelVoiceCalls = Schema.Schema.Type<typeof CancelVoiceCallsSchema>

export const ContactSchema = Schema.Unknown.annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const ContactCollectionSchema = Schema.Unknown.annotate({ identifier: 'Contact_Collection' })

export type ContactCollection = Schema.Schema.Type<typeof ContactCollectionSchema>

export const ContactListSchema = Schema.Unknown.annotate({ identifier: 'Contact_List' })

export type ContactList = Schema.Schema.Type<typeof ContactListSchema>

export const ContactListCollectionSchema = Schema.Unknown.annotate({
  identifier: 'Contact_List_Collection',
})

export type ContactListCollection = Schema.Schema.Type<typeof ContactListCollectionSchema>

export const ContactSuggestionsSchema = Schema.Unknown.annotate({
  identifier: 'Contact_Suggestions',
})

export type ContactSuggestions = Schema.Schema.Type<typeof ContactSuggestionsSchema>

export const CountryCollectionSchema = Schema.Unknown.annotate({ identifier: 'Country_Collection' })

export type CountryCollection = Schema.Schema.Type<typeof CountryCollectionSchema>

export const CreateSMSCampaignSchema = Schema.Unknown.annotate({
  identifier: 'Create_SMS_Campaign',
})

export type CreateSMSCampaign = Schema.Schema.Type<typeof CreateSMSCampaignSchema>

export const CreditCardInfoSchema = Schema.Unknown.annotate({ identifier: 'Credit_Card_Info' })

export type CreditCardInfo = Schema.Schema.Type<typeof CreditCardInfoSchema>

export const DeliveryIssuesSchema = Schema.Unknown.annotate({ identifier: 'Delivery_Issues' })

export type DeliveryIssues = Schema.Schema.Type<typeof DeliveryIssuesSchema>

export const DeliveryReceiptsSchema = Schema.Unknown.annotate({ identifier: 'Delivery_Receipts' })

export type DeliveryReceipts = Schema.Schema.Type<typeof DeliveryReceiptsSchema>

export const DetectAddressSchema = Schema.Unknown.annotate({ identifier: 'Detect_Address' })

export type DetectAddress = Schema.Schema.Type<typeof DetectAddressSchema>

export const DirectMailCampaignSchema = Schema.Unknown.annotate({
  identifier: 'Direct_Mail_Campaign',
})

export type DirectMailCampaign = Schema.Schema.Type<typeof DirectMailCampaignSchema>

export const EmailToSMSAllowedAddressSchema = Schema.Unknown.annotate({
  identifier: 'Email-to-SMS_Allowed_Address',
})

export type EmailToSMSAllowedAddress = Schema.Schema.Type<typeof EmailToSMSAllowedAddressSchema>

export const EmailToSMSAllowedAddressObjectSchema = Schema.Unknown.annotate({
  identifier: 'Email-to-SMS_Allowed_Address_-_Object',
})

export type EmailToSMSAllowedAddressObject = Schema.Schema.Type<
  typeof EmailToSMSAllowedAddressObjectSchema
>

export const EmailCampaignsSchema = Schema.Unknown.annotate({ identifier: 'Email_Campaigns' })

export type EmailCampaigns = Schema.Schema.Type<typeof EmailCampaignsSchema>

export const EmailDeliveryReceiptRulesSchema = Schema.Unknown.annotate({
  identifier: 'Email_Delivery_Receipt_Rules',
})

export type EmailDeliveryReceiptRules = Schema.Schema.Type<typeof EmailDeliveryReceiptRulesSchema>

export const ExistingSMSCampaignsSchema = Schema.Unknown.annotate({
  identifier: 'Existing_SMS_Campaigns',
})

export type ExistingSMSCampaigns = Schema.Schema.Type<typeof ExistingSMSCampaignsSchema>

export const ExportContactsSchema = Schema.Unknown.annotate({ identifier: 'Export_Contacts' })

export type ExportContacts = Schema.Schema.Type<typeof ExportContactsSchema>

export const ExportPostLetterHistorySchema = Schema.Unknown.annotate({
  identifier: 'Export_Post_Letter_History',
})

export type ExportPostLetterHistory = Schema.Schema.Type<typeof ExportPostLetterHistorySchema>

export const ExportPostcardHistorySchema = Schema.Unknown.annotate({
  identifier: 'Export_Postcard_History',
})

export type ExportPostcardHistory = Schema.Schema.Type<typeof ExportPostcardHistorySchema>

export const FaxDeliveryReceiptRulesSchema = Schema.Unknown.annotate({
  identifier: 'Fax_Delivery_Receipt_Rules',
})

export type FaxDeliveryReceiptRules = Schema.Schema.Type<typeof FaxDeliveryReceiptRulesSchema>

export const FaxHistorySchema = Schema.Unknown.annotate({ identifier: 'Fax_History' })

export type FaxHistory = Schema.Schema.Type<typeof FaxHistorySchema>

export const ForgotPasswordSchema = Schema.Unknown.annotate({ identifier: 'Forgot_Password' })

export type ForgotPassword = Schema.Schema.Type<typeof ForgotPasswordSchema>

export const ForgotUsernameSchema = Schema.Unknown.annotate({ identifier: 'Forgot_Username' })

export type ForgotUsername = Schema.Schema.Type<typeof ForgotUsernameSchema>

export const GetCountryPricingSchema = Schema.Unknown.annotate({
  identifier: 'Get_Country_Pricing',
})

export type GetCountryPricing = Schema.Schema.Type<typeof GetCountryPricingSchema>

export const GetPostLetterHistorySchema = Schema.Unknown.annotate({
  identifier: 'Get_Post_Letter_History',
})

export type GetPostLetterHistory = Schema.Schema.Type<typeof GetPostLetterHistorySchema>

export const GetPostcardHistorySchema = Schema.Unknown.annotate({
  identifier: 'Get_Postcard_History',
})

export type GetPostcardHistory = Schema.Schema.Type<typeof GetPostcardHistorySchema>

export const GetSMSStatisticsSchema = Schema.Unknown.annotate({ identifier: 'Get_SMS_Statistics' })

export type GetSMSStatistics = Schema.Schema.Type<typeof GetSMSStatisticsSchema>

export const GetVoiceStatisticsSchema = Schema.Unknown.annotate({
  identifier: 'Get_Voice_Statistics',
})

export type GetVoiceStatistics = Schema.Schema.Type<typeof GetVoiceStatisticsSchema>

export const GetAllDedicatedNumbersSchema = Schema.Unknown.annotate({
  identifier: 'Get_all_Dedicated_Numbers',
})

export type GetAllDedicatedNumbers = Schema.Schema.Type<typeof GetAllDedicatedNumbersSchema>

export const ImportContactsSchema = Schema.Unknown.annotate({ identifier: 'Import_Contacts' })

export type ImportContacts = Schema.Schema.Type<typeof ImportContactsSchema>

export const InboundFaxRulesSchema = Schema.Unknown.annotate({ identifier: 'Inbound_Fax_Rules' })

export type InboundFaxRules = Schema.Schema.Type<typeof InboundFaxRulesSchema>

export const InboundMMSSchema = Schema.Unknown.annotate({ identifier: 'Inbound_MMS' })

export type InboundMMS = Schema.Schema.Type<typeof InboundMMSSchema>

export const InboundSMSSchema = Schema.Unknown.annotate({ identifier: 'Inbound_SMS' })

export type InboundSMS = Schema.Schema.Type<typeof InboundSMSSchema>

export const InboundSMSRulesSchema = Schema.Unknown.annotate({ identifier: 'Inbound_SMS_Rules' })

export type InboundSMSRules = Schema.Schema.Type<typeof InboundSMSRulesSchema>

export const MMSHistorySchema = Schema.Unknown.annotate({ identifier: 'MMS_History' })

export type MMSHistory = Schema.Schema.Type<typeof MMSHistorySchema>

export const MasterTemplateCategoriesSchema = Schema.Unknown.annotate({
  identifier: 'Master_Template_Categories',
})

export type MasterTemplateCategories = Schema.Schema.Type<typeof MasterTemplateCategoriesSchema>

export const MasterTemplatesSchema = Schema.Unknown.annotate({ identifier: 'Master_Templates' })

export type MasterTemplates = Schema.Schema.Type<typeof MasterTemplatesSchema>

export const PostCodeSearchSchema = Schema.Unknown.annotate({ identifier: 'Post_Code_Search' })

export type PostCodeSearch = Schema.Schema.Type<typeof PostCodeSearchSchema>

export const PostReturnAddressSchema = Schema.Unknown.annotate({
  identifier: 'Post_Return_Address',
})

export type PostReturnAddress = Schema.Schema.Type<typeof PostReturnAddressSchema>

export const ReferralAccountsSchema = Schema.Unknown.annotate({ identifier: 'Referral_Accounts' })

export type ReferralAccounts = Schema.Schema.Type<typeof ReferralAccountsSchema>

export const RemoveDuplicateContactsSchema = Schema.Unknown.annotate({
  identifier: 'Remove_Duplicate_Contacts',
})

export type RemoveDuplicateContacts = Schema.Schema.Type<typeof RemoveDuplicateContactsSchema>

export const RemoveOptedOutContactsSchema = Schema.Unknown.annotate({
  identifier: 'Remove_Opted_Out_Contacts',
})

export type RemoveOptedOutContacts = Schema.Schema.Type<typeof RemoveOptedOutContactsSchema>

export const ResellerSchema = Schema.Unknown.annotate({ identifier: 'Reseller' })

export type Reseller = Schema.Schema.Type<typeof ResellerSchema>

export const ResellerAccountSchema = Schema.Unknown.annotate({ identifier: 'Reseller_Account' })

export type ResellerAccount = Schema.Schema.Type<typeof ResellerAccountSchema>

export const ResellerAccountsSchema = Schema.Unknown.annotate({ identifier: 'Reseller_Accounts' })

export type ResellerAccounts = Schema.Schema.Type<typeof ResellerAccountsSchema>

export const ResellerSubdomainSchema = Schema.Unknown.annotate({ identifier: 'Reseller_Subdomain' })

export type ResellerSubdomain = Schema.Schema.Type<typeof ResellerSubdomainSchema>

export const SDKDownloadSchema = Schema.Unknown.annotate({ identifier: 'SDK_Download' })

export type SDKDownload = Schema.Schema.Type<typeof SDKDownloadSchema>

export const SMSDeliveryReceiptRulesSchema = Schema.Unknown.annotate({
  identifier: 'SMS_Delivery_Receipt_Rules',
})

export type SMSDeliveryReceiptRules = Schema.Schema.Type<typeof SMSDeliveryReceiptRulesSchema>

export const SMSHistorySchema = Schema.Unknown.annotate({ identifier: 'SMS_History' })

export type SMSHistory = Schema.Schema.Type<typeof SMSHistorySchema>

export const SearchContactsListsSchema = Schema.Unknown.annotate({
  identifier: 'Search_Contacts-Lists',
})

export type SearchContactsLists = Schema.Schema.Type<typeof SearchContactsListsSchema>

export const SearchDedicatedNumbersByCountrySchema = Schema.Unknown.annotate({
  identifier: 'Search_Dedicated_Numbers_by_Country',
})

export type SearchDedicatedNumbersByCountry = Schema.Schema.Type<
  typeof SearchDedicatedNumbersByCountrySchema
>

export const SendFaxSchema = Schema.Unknown.annotate({ identifier: 'Send_Fax' })

export type SendFax = Schema.Schema.Type<typeof SendFaxSchema>

export const SendPostLetterSchema = Schema.Unknown.annotate({ identifier: 'Send_Post_Letter' })

export type SendPostLetter = Schema.Schema.Type<typeof SendPostLetterSchema>

export const SendPostcardSchema = Schema.Unknown.annotate({ identifier: 'Send_Postcard' })

export type SendPostcard = Schema.Schema.Type<typeof SendPostcardSchema>

export const SendAVoiceCallTextToSpeechSchema = Schema.Unknown.annotate({
  identifier: 'Send_a_Voice_Call_-_Text-to-speech',
})

export type SendAVoiceCallTextToSpeech = Schema.Schema.Type<typeof SendAVoiceCallTextToSpeechSchema>

export const SendAnMMSSchema = Schema.Unknown.annotate({ identifier: 'Send_an_MMS' })

export type SendAnMMS = Schema.Schema.Type<typeof SendAnMMSSchema>

export const SendAnSMSSchema = Schema.Unknown.annotate({ identifier: 'Send_an_SMS' })

export type SendAnSMS = Schema.Schema.Type<typeof SendAnSMSSchema>

export const StrippedStringsSchema = Schema.Unknown.annotate({ identifier: 'Stripped_Strings' })

export type StrippedStrings = Schema.Schema.Type<typeof StrippedStringsSchema>

export const SubaccountSchema = Schema.Unknown.annotate({ identifier: 'Subaccount' })

export type Subaccount = Schema.Schema.Type<typeof SubaccountSchema>

export const SubaccountCollectionSchema = Schema.Unknown.annotate({
  identifier: 'Subaccount_Collection',
})

export type SubaccountCollection = Schema.Schema.Type<typeof SubaccountCollectionSchema>

export const TemplatesSchema = Schema.Unknown.annotate({ identifier: 'Templates' })

export type Templates = Schema.Schema.Type<typeof TemplatesSchema>

export const TimezonesSchema = Schema.Unknown.annotate({ identifier: 'Timezones' })

export type Timezones = Schema.Schema.Type<typeof TimezonesSchema>

export const TransactionalEmailSchema = Schema.Unknown.annotate({
  identifier: 'Transactional_Email',
})

export type TransactionalEmail = Schema.Schema.Type<typeof TransactionalEmailSchema>

export const TransferContactSchema = Schema.Unknown.annotate({ identifier: 'Transfer_Contact' })

export type TransferContact = Schema.Schema.Type<typeof TransferContactSchema>

export const URLShorteningSchema = Schema.Unknown.annotate({ identifier: 'URL_Shortening' })

export type URLShortening = Schema.Schema.Type<typeof URLShorteningSchema>

export const UploadImageSchema = Schema.Unknown.annotate({ identifier: 'Upload_Image' })

export type UploadImage = Schema.Schema.Type<typeof UploadImageSchema>

export const UploadAFileSchema = Schema.Unknown.annotate({ identifier: 'Upload_a_File' })

export type UploadAFile = Schema.Schema.Type<typeof UploadAFileSchema>

export const UserEmailTemplatesSchema = Schema.Unknown.annotate({
  identifier: 'User_Email_Templates',
})

export type UserEmailTemplates = Schema.Schema.Type<typeof UserEmailTemplatesSchema>

export const VerifyForgotPasswordSchema = Schema.Unknown.annotate({
  identifier: 'Verify_Forgot_Password',
})

export type VerifyForgotPassword = Schema.Schema.Type<typeof VerifyForgotPasswordSchema>

export const VoiceDeliveryReceiptRulesSchema = Schema.Unknown.annotate({
  identifier: 'Voice_Delivery_Receipt_Rules',
})

export type VoiceDeliveryReceiptRules = Schema.Schema.Type<typeof VoiceDeliveryReceiptRulesSchema>

export const VoiceHistorySchema = Schema.Unknown.annotate({ identifier: 'Voice_History' })

export type VoiceHistory = Schema.Schema.Type<typeof VoiceHistorySchema>

export const VoiceLanguagesSchema = Schema.Unknown.annotate({ identifier: 'Voice_Languages' })

export type VoiceLanguages = Schema.Schema.Type<typeof VoiceLanguagesSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }

export const AddATestDeliveryReceiptBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            url: Schema.String.annotate({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
          }).annotate({ jsonSchemaExamples: [{ url: 'http://yourdomain.com' }] }),
        ),
      ),
    },
  },
}
export const CreateEmailCampaignBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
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
            template_id: Schema.Number.annotate({
              description: 'The template id you want to use.',
            }),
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
      ),
    },
  },
}
export const CreateResellerAccountBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
            country: Schema.String.annotate({ description: 'Client country.' }),
            password: Schema.String.annotate({ description: 'Your password.' }),
            user_email: Schema.String.annotate({ description: 'Your email.' }),
            user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
            user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
            user_phone: Schema.String.annotate({
              description: 'Your phone number in E.164 format.',
            }),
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
      ),
    },
  },
}
export const CreateAPostReturnAddressBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
            address_postal_code: Schema.Number.annotate({
              description: 'Your address postal code.',
            }),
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
      ),
    },
  },
}
export const CreateANewRuleBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
      ),
    },
  },
}
export const CreateANewRuleBody2RequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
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
      ),
    },
  },
}
export const SendFaxBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            country: Schema.optionalKey(
              Schema.String.annotate({ description: 'Recipient country.' }),
            ),
            custom_string: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            file_url: Schema.String.annotate({ description: 'Your URL to your PDF file.' }),
            from: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Your sender id. Must be a valid fax number.',
              }),
            ),
            from_email: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An email address where the reply should be emailed to.',
              }),
            ),
            list_id: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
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
      ),
    },
  },
}
