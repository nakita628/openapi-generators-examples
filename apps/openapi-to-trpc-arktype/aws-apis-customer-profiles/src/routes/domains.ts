import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddProfileKeyResponseSchema,
  AdditionalSearchKeySchema,
  AppflowIntegrationSchema,
  AttributeSourceIdMapSchema,
  AutoMergingSchema,
  ConflictResolvingModelSchema,
  CreateDomainResponseSchema,
  CreateIntegrationWorkflowResponseSchema,
  CreateProfileResponseSchema,
  DeleteDomainResponseSchema,
  DeleteIntegrationResponseSchema,
  DeleteProfileKeyResponseSchema,
  DeleteProfileObjectResponseSchema,
  DeleteProfileObjectTypeResponseSchema,
  DeleteProfileResponseSchema,
  DeleteWorkflowResponseSchema,
  ExportingConfigSchema,
  FlowDescriptionSchema,
  FlowNameSchema,
  GetAutoMergingPreviewResponseSchema,
  GetDomainResponseSchema,
  GetIdentityResolutionJobResponseSchema,
  GetIntegrationResponseSchema,
  GetMatchesResponseSchema,
  GetProfileObjectTypeResponseSchema,
  GetWorkflowResponseSchema,
  GetWorkflowStepsResponseSchema,
  JobScheduleSchema,
  KmsArnSchema,
  ListDomainsResponseSchema,
  ListIdentityResolutionJobsResponseSchema,
  ListIntegrationsResponseSchema,
  ListProfileObjectTypesResponseSchema,
  ListProfileObjectsResponseSchema,
  ListWorkflowsResponseSchema,
  MatchingAttributesListSchema,
  MergeProfilesResponseSchema,
  NameSchema,
  ObjectTypeFieldSchema,
  ObjectTypeKeyListSchema,
  OptionalBooleanSchema,
  PutIntegrationResponseSchema,
  PutProfileObjectResponseSchema,
  PutProfileObjectTypeResponseSchema,
  RequestValueListSchema,
  SearchProfilesResponseSchema,
  SourceFlowConfigSchema,
  String0To255Schema,
  String1To255Schema,
  TagValueSchema,
  TasksSchema,
  TriggerConfigSchema,
  TypeNameSchema,
  UpdateDomainResponseSchema,
  UpdateProfileResponseSchema,
  UuidSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  postDomainsDomainNameProfilesKeys: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The unique identifier of a customer profile.'),
        KeyName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
          ),
        Values: type(String1To255Schema).array().describe('A list of key values.'),
      }),
    )
    .output(AddProfileKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetDomainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'DefaultExpirationDays?': type('number.integer >= 1 & number.integer <= 1098').describe(
          'The default number of days until the data within the domain expires.',
        ),
        'DefaultEncryptionKey?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
          ),
        'DeadLetterQueueUrl?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
          ),
        'Matching?': type({
          'Enabled?': type(OptionalBooleanSchema).and(
            type('unknown').describe(
              'The flag that enables the matching process of duplicate profiles.',
            ),
          ),
          'JobSchedule?': type(JobScheduleSchema).and(
            type('unknown').describe(
              'The day and time when do you want to start the Identity Resolution Job every week.',
            ),
          ),
          'AutoMerging?': type(AutoMergingSchema).and(
            type('unknown').describe('Configuration information about the auto-merging process.'),
          ),
          'ExportingConfig?': type(ExportingConfigSchema).and(
            type('unknown').describe(
              'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
            ),
          ),
        }).describe('The flag that enables the matching process of duplicate profiles.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource.',
        ),
      }),
    )
    .output(UpdateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        DefaultExpirationDays: type('number.integer >= 1 & number.integer <= 1098').describe(
          'The default number of days until the data within the domain expires.',
        ),
        'DefaultEncryptionKey?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
          ),
        'DeadLetterQueueUrl?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
          ),
        'Matching?': type({
          'Enabled?': type(OptionalBooleanSchema).and(
            type('unknown').describe(
              'The flag that enables the matching process of duplicate profiles.',
            ),
          ),
          'JobSchedule?': type(JobScheduleSchema).and(
            type('unknown').describe(
              'The day and time when do you want to start the Identity Resolution Job every week.',
            ),
          ),
          'AutoMerging?': type(AutoMergingSchema).and(
            type('unknown').describe('Configuration information about the auto-merging process.'),
          ),
          'ExportingConfig?': type(ExportingConfigSchema).and(
            type('unknown').describe(
              'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
            ),
          ),
        }).describe('The flag that enables the matching process of duplicate profiles.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource.',
        ),
      }),
    )
    .output(CreateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameWorkflowsIntegrations: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        WorkflowType: type("'APPFLOW_INTEGRATION'").describe(
          'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        ),
        IntegrationConfig: type({
          'AppflowIntegration?': type(AppflowIntegrationSchema).and(
            type('unknown').describe(
              'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
            ),
          ),
        }).describe('Configuration data for integration workflow.'),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the profile object type.'),
        RoleArn: type('string')
          .and(/arn:aws:iam:.*:[0-9]+:.*/)
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
          ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource.',
        ),
      }),
    )
    .output(CreateIntegrationWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameProfiles: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The unique identifier of a customer profile.'),
        'AdditionalInformation?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Any additional information relevant to the customer’s profile.'),
        'AccountNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A unique account number that you have given to the customer.'),
        'PartyType?': type("'INDIVIDUAL' | 'BUSINESS' | 'OTHER'").describe(
          'The type of profile used to describe the customer.',
        ),
        'BusinessName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the customer’s business.'),
        'FirstName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s first name.'),
        'MiddleName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s middle name.'),
        'LastName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s last name.'),
        'BirthDate?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s birth date. '),
        'Gender?': type("'MALE' | 'FEMALE' | 'UNSPECIFIED'").describe(
          'The gender with which the customer identifies. ',
        ),
        'PhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
          ),
        'MobilePhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s mobile phone number.'),
        'HomePhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s home phone number.'),
        'BusinessPhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s business phone number.'),
        'EmailAddress?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The customer’s email address, which has not been specified as a personal or business address. ',
          ),
        'PersonalEmailAddress?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s personal email address.'),
        'BusinessEmailAddress?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s business email address.'),
        'Address?': type({
          'Address1?': type(String0To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String0To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String0To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String0To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String0To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String0To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String0To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String0To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String0To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String0To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe('Updates associated with the address properties of a customer profile.'),
        'ShippingAddress?': type({
          'Address1?': type(String0To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String0To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String0To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String0To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String0To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String0To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String0To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String0To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String0To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String0To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe('Updates associated with the address properties of a customer profile.'),
        'MailingAddress?': type({
          'Address1?': type(String0To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String0To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String0To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String0To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String0To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String0To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String0To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String0To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String0To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String0To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe('Updates associated with the address properties of a customer profile.'),
        'BillingAddress?': type({
          'Address1?': type(String0To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String0To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String0To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String0To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String0To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String0To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String0To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String0To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String0To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String0To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe('Updates associated with the address properties of a customer profile.'),
        'Attributes?': type({ '[string]': String0To255Schema }).describe(
          'A key value pair of attributes of a customer profile.',
        ),
        'PartyTypeString?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('An alternative to <code>PartyType</code> which accepts any string as input.'),
        'GenderString?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('An alternative to <code>Gender</code> which accepts any string as input.'),
      }),
    )
    .output(UpdateProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfiles: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'AccountNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('A unique account number that you have given to the customer.'),
        'AdditionalInformation?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Any additional information relevant to the customer’s profile.'),
        'PartyType?': type("'INDIVIDUAL' | 'BUSINESS' | 'OTHER'").describe(
          'The type of profile used to describe the customer.',
        ),
        'BusinessName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the customer’s business.'),
        'FirstName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s first name.'),
        'MiddleName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s middle name.'),
        'LastName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s last name.'),
        'BirthDate?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s birth date. '),
        'Gender?': type("'MALE' | 'FEMALE' | 'UNSPECIFIED'").describe(
          'The gender with which the customer identifies. ',
        ),
        'PhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
          ),
        'MobilePhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s mobile phone number.'),
        'HomePhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s home phone number.'),
        'BusinessPhoneNumber?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s business phone number.'),
        'EmailAddress?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The customer’s email address, which has not been specified as a personal or business address. ',
          ),
        'PersonalEmailAddress?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s personal email address.'),
        'BusinessEmailAddress?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The customer’s business email address.'),
        'Address?': type({
          'Address1?': type(String1To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String1To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String1To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String1To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String1To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String1To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String1To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String1To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String1To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String1To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
        'ShippingAddress?': type({
          'Address1?': type(String1To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String1To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String1To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String1To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String1To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String1To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String1To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String1To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String1To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String1To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
        'MailingAddress?': type({
          'Address1?': type(String1To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String1To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String1To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String1To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String1To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String1To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String1To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String1To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String1To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String1To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
        'BillingAddress?': type({
          'Address1?': type(String1To255Schema).and(
            type('unknown').describe('The first line of a customer address.'),
          ),
          'Address2?': type(String1To255Schema).and(
            type('unknown').describe('The second line of a customer address.'),
          ),
          'Address3?': type(String1To255Schema).and(
            type('unknown').describe('The third line of a customer address.'),
          ),
          'Address4?': type(String1To255Schema).and(
            type('unknown').describe('The fourth line of a customer address.'),
          ),
          'City?': type(String1To255Schema).and(
            type('unknown').describe('The city in which a customer lives.'),
          ),
          'County?': type(String1To255Schema).and(
            type('unknown').describe('The county in which a customer lives.'),
          ),
          'State?': type(String1To255Schema).and(
            type('unknown').describe('The state in which a customer lives.'),
          ),
          'Province?': type(String1To255Schema).and(
            type('unknown').describe('The province in which a customer lives.'),
          ),
          'Country?': type(String1To255Schema).and(
            type('unknown').describe('The country in which a customer lives.'),
          ),
          'PostalCode?': type(String1To255Schema).and(
            type('unknown').describe('The postal code of a customer address.'),
          ),
        }).describe(
          'A generic address associated with the customer that is not mailing, shipping, or billing.',
        ),
        'Attributes?': type({ '[string]': String1To255Schema }).describe(
          'A key value pair of attributes of a customer profile.',
        ),
        'PartyTypeString?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('An alternative to <code>PartyType</code> which accepts any string as input.'),
        'GenderString?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('An alternative to <code>Gender</code> which accepts any string as input.'),
      }),
    )
    .output(CreateProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameIntegrationsDelete: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Uri: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The URI of the S3 bucket or any other type of data source.'),
      }),
    )
    .output(DeleteIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesDelete: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The unique identifier of a customer profile.'),
      }),
    )
    .output(DeleteProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesKeysDelete: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The unique identifier of a customer profile.'),
        KeyName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A searchable identifier of a customer profile.'),
        Values: type(String1To255Schema).array().describe('A list of key values.'),
      }),
    )
    .output(DeleteProfileKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesObjectsDelete: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The unique identifier of a customer profile.'),
        ProfileObjectUniqueKey: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The unique identifier of the profile object generated by the service.'),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the profile object type.'),
      }),
    )
    .output(DeleteProfileObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameObjectTypesObjectTypeName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(GetProfileObjectTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameObjectTypesObjectTypeName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Description of the profile object type.'),
        'TemplateId?': type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
          ),
        'ExpirationDays?': type('number.integer >= 1 & number.integer <= 1098').describe(
          'The number of days until the data in the object expires.',
        ),
        'EncryptionKey?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
          ),
        'AllowProfileCreation?': type('boolean').describe(
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        ),
        'SourceLastUpdatedTimestampFormat?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
          ),
        'Fields?': type({ '[string]': ObjectTypeFieldSchema }).describe(
          'A map of the name and ObjectType field.',
        ),
        'Keys?': type({ '[string]': ObjectTypeKeyListSchema }).describe(
          'A list of unique keys that can be used to map data to the profile.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource.',
        ),
      }),
    )
    .output(PutProfileObjectTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainNameObjectTypesObjectTypeName: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteProfileObjectTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameWorkflowsWorkflowId: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        WorkflowId: type('string').and(/[a-f0-9]{32}/),
      }),
    )
    .output(GetWorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainNameWorkflowsWorkflowId: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        WorkflowId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(DeleteWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameIdentityResolutionJobsAutoMergingPreview: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Consolidation: type({
          'MatchingAttributesList?': type(MatchingAttributesListSchema).and(
            type('unknown').describe('A list of matching criteria.'),
          ),
        }).describe('The matching criteria to be used during the auto-merging process. '),
        ConflictResolution: type({
          'ConflictResolvingModel?': type(ConflictResolvingModelSchema).and(
            type('unknown').describe(
              '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
            ),
          ),
          'SourceName?': type(String1To255Schema).and(
            type('unknown').describe(
              'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
            ),
          ),
        }).describe(
          'How the auto-merging process should resolve conflicts between different profiles.',
        ),
        'MinAllowedConfidenceScoreForMerging?': type('number >= 0 & number <= 1').describe(
          'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
        ),
      }),
    )
    .output(GetAutoMergingPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameIdentityResolutionJobsJobId: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        JobId: type('string').and(/[a-f0-9]{32}/),
      }),
    )
    .output(GetIdentityResolutionJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameIntegrations: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'include-hidden?': 'boolean',
      }),
    )
    .output(ListIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameIntegrations: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'Uri?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The URI of the S3 bucket or any other type of data source.'),
        'ObjectTypeName?': type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the profile object type.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource.',
        ),
        'FlowDefinition?': type({
          'Description?': type(FlowDescriptionSchema).and(
            type('unknown').describe('A description of the flow you want to create.'),
          ),
          'FlowName?': type(FlowNameSchema).and(
            type('unknown').describe(
              'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
            ),
          ),
          'KmsArn?': type(KmsArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
            ),
          ),
          'SourceFlowConfig?': type(SourceFlowConfigSchema).and(
            type('unknown').describe(
              'The configuration that controls how Customer Profiles retrieves data from the source.',
            ),
          ),
          'Tasks?': type(TasksSchema).and(
            type('unknown').describe(
              'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
            ),
          ),
          'TriggerConfig?': type(TriggerConfigSchema).and(
            type('unknown').describe(
              'The trigger settings that determine how and when the flow runs.',
            ),
          ),
        }).describe(
          'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
        ),
        'ObjectTypeNames?': type({ '[string]': TypeNameSchema }).describe(
          'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        ),
      }),
    )
    .output(PutIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameIntegrations: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Uri: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The URI of the S3 bucket or any other type of data source.'),
      }),
    )
    .output(GetIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameMatches: t.procedure
    .input(
      type({
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(GetMatchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameWorkflowsWorkflowIdSteps: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        WorkflowId: type('string').and(/[a-f0-9]{32}/),
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(GetWorkflowStepsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomains: t.procedure
    .input(
      type({
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListDomainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameIdentityResolutionJobs: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListIdentityResolutionJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameObjectTypes: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListProfileObjectTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameProfilesObjects: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the profile object type.'),
        Object: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 256000 || ctx.mustBe('at most 256000 characters'),
          )
          .describe('A string that is serialized from a JSON object.'),
      }),
    )
    .output(PutProfileObjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesObjects: t.procedure
    .input(
      type({
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        ObjectTypeName: type('string')
          .and(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the profile object type.'),
        ProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The unique identifier of a customer profile.'),
        'ObjectFilter?': type({
          'KeyName?': type(NameSchema).and(
            type('unknown').describe(
              'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
            ),
          ),
          'Values?': type(RequestValueListSchema).and(
            type('unknown').describe('A list of key values.'),
          ),
        }).describe(
          'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        ),
      }),
    )
    .output(ListProfileObjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameWorkflows: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        'WorkflowType?': type("'APPFLOW_INTEGRATION'").describe(
          'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        ),
        'Status?': type(
          "'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'FAILED' | 'SPLIT' | 'RETRY' | 'CANCELLED'",
        ).describe('Status of workflow execution.'),
        'QueryStartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Retrieve workflows started after timestamp.'),
        'QueryEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Retrieve workflows ended after timestamp.'),
      }),
    )
    .output(ListWorkflowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesObjectsMerge: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        MainProfileId: type('string')
          .and(/[a-f0-9]{32}/)
          .describe('The identifier of the profile to be taken.'),
        ProfileIdsToBeMerged: type(type(UuidSchema).array())
          .and(type('1 <= unknown[] <= 20'))
          .describe('The identifier of the profile to be merged into MainProfileId.'),
        'FieldSourceProfileIds?': type({
          'AccountNumber?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the account number field to be merged. ',
            ),
          ),
          'AdditionalInformation?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the additional information field to be merged.',
            ),
          ),
          'PartyType?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the party type field to be merged.'),
          ),
          'BusinessName?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the business name field to be merged.',
            ),
          ),
          'FirstName?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the first name field to be merged.'),
          ),
          'MiddleName?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the middle name field to be merged.'),
          ),
          'LastName?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the last name field to be merged.'),
          ),
          'BirthDate?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the birthdate field to be merged.'),
          ),
          'Gender?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the gender field to be merged.'),
          ),
          'PhoneNumber?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the phone number field to be merged.',
            ),
          ),
          'MobilePhoneNumber?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the mobile phone number field to be merged.',
            ),
          ),
          'HomePhoneNumber?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the home phone number field to be merged.',
            ),
          ),
          'BusinessPhoneNumber?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the business phone number field to be merged.',
            ),
          ),
          'EmailAddress?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the email address field to be merged.',
            ),
          ),
          'PersonalEmailAddress?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the personal email address field to be merged.',
            ),
          ),
          'BusinessEmailAddress?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the party type field to be merged.'),
          ),
          'Address?': type(UuidSchema).and(
            type('unknown').describe('A unique identifier for the party type field to be merged.'),
          ),
          'ShippingAddress?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the shipping address field to be merged.',
            ),
          ),
          'MailingAddress?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the mailing address field to be merged.',
            ),
          ),
          'BillingAddress?': type(UuidSchema).and(
            type('unknown').describe(
              'A unique identifier for the billing type field to be merged.',
            ),
          ),
          'Attributes?': type(AttributeSourceIdMapSchema).and(
            type('unknown').describe('A unique identifier for the attributes field to be merged.'),
          ),
        }).describe('A duplicate customer profile that is to be merged into a main profile. '),
      }),
    )
    .output(MergeProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesSearch: t.procedure
    .input(
      type({
        'next-token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 100',
        DomainName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        KeyName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
          ),
        Values: type(String1To255Schema).array().describe('A list of key values.'),
        'AdditionalSearchKeys?': type(type(AdditionalSearchKeySchema).array())
          .and(type('1 <= unknown[] <= 4'))
          .describe(
            'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
          ),
        'LogicalOperator?': type("'AND' | 'OR'").describe(
          '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        ),
      }),
    )
    .output(SearchProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
