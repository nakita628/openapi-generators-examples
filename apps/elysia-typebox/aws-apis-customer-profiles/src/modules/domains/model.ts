import { t, type UnwrapSchema } from 'elysia'
import {
  AdditionalSearchKeySchema,
  AppflowIntegrationSchema,
  AttributeSourceIdMapSchema,
  AutoMergingSchema,
  ConflictResolvingModelSchema,
  ExportingConfigSchema,
  FlowDescriptionSchema,
  FlowNameSchema,
  JobScheduleSchema,
  KmsArnSchema,
  MatchingAttributesListSchema,
  ObjectTypeFieldSchema,
  ObjectTypeKeyListSchema,
  SourceFlowConfigSchema,
  TagValueSchema,
  TasksSchema,
  TriggerConfigSchema,
  NameSchema,
  OptionalBooleanSchema,
  RequestValueListSchema,
  String0To255Schema,
  String1To255Schema,
  TypeNameSchema,
  UuidSchema,
} from '../../components/schemas'

export const DomainsModel = {
  AddProfileKeyParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  AddProfileKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddProfileKeyBody: t.Object({
    ProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The unique identifier of a customer profile.',
    }),
    KeyName: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 64,
      description:
        'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
    }),
    Values: t.Array(String1To255Schema, { description: 'A list of key values.' }),
  }),
  GetDomainParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  GetDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  UpdateDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateDomainBody: t.Object({
    DefaultExpirationDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1098,
        description: 'The default number of days until the data within the domain expires.',
      }),
    ),
    DefaultEncryptionKey: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
      }),
    ),
    DeadLetterQueueUrl: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
      }),
    ),
    Matching: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
          JobSchedule: t.Optional(t.Intersect([JobScheduleSchema, t.Unknown()])),
          AutoMerging: t.Optional(t.Intersect([AutoMergingSchema, t.Unknown()])),
          ExportingConfig: t.Optional(t.Intersect([ExportingConfigSchema, t.Unknown()])),
        },
        { description: 'The flag that enables the matching process of duplicate profiles.' },
      ),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
    ),
  }),
  CreateDomainParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  CreateDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDomainBody: t.Object({
    DefaultExpirationDays: t.Integer({
      minimum: 1,
      maximum: 1098,
      description: 'The default number of days until the data within the domain expires.',
    }),
    DefaultEncryptionKey: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
      }),
    ),
    DeadLetterQueueUrl: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
      }),
    ),
    Matching: t.Optional(
      t.Object(
        {
          Enabled: t.Optional(t.Intersect([OptionalBooleanSchema, t.Unknown()])),
          JobSchedule: t.Optional(t.Intersect([JobScheduleSchema, t.Unknown()])),
          AutoMerging: t.Optional(t.Intersect([AutoMergingSchema, t.Unknown()])),
          ExportingConfig: t.Optional(t.Intersect([ExportingConfigSchema, t.Unknown()])),
        },
        { description: 'The flag that enables the matching process of duplicate profiles.' },
      ),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
    ),
  }),
  DeleteDomainParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  DeleteDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationWorkflowParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  CreateIntegrationWorkflowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntegrationWorkflowBody: t.Object({
    WorkflowType: t.Literal('APPFLOW_INTEGRATION', {
      description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
    }),
    IntegrationConfig: t.Object(
      { AppflowIntegration: t.Optional(t.Intersect([AppflowIntegrationSchema, t.Unknown()])) },
      { description: 'Configuration data for integration workflow.' },
    ),
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the profile object type.',
    }),
    RoleArn: t.String({
      pattern: 'arn:aws:iam:.*:[0-9]+:.*',
      maxLength: 512,
      description:
        'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
    ),
  }),
  UpdateProfileParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  UpdateProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateProfileBody: t.Object({
    ProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The unique identifier of a customer profile.',
    }),
    AdditionalInformation: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Any additional information relevant to the customer’s profile.',
      }),
    ),
    AccountNumber: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'A unique account number that you have given to the customer.',
      }),
    ),
    PartyType: t.Optional(
      t.UnionEnum(['INDIVIDUAL', 'BUSINESS', 'OTHER'], {
        description: 'The type of profile used to describe the customer.',
        deprecated: true,
        default: undefined,
      }),
    ),
    BusinessName: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'The name of the customer’s business.',
      }),
    ),
    FirstName: t.Optional(
      t.String({ minLength: 0, maxLength: 255, description: 'The customer’s first name.' }),
    ),
    MiddleName: t.Optional(
      t.String({ minLength: 0, maxLength: 255, description: 'The customer’s middle name.' }),
    ),
    LastName: t.Optional(
      t.String({ minLength: 0, maxLength: 255, description: 'The customer’s last name.' }),
    ),
    BirthDate: t.Optional(
      t.String({ minLength: 0, maxLength: 255, description: 'The customer’s birth date. ' }),
    ),
    Gender: t.Optional(
      t.UnionEnum(['MALE', 'FEMALE', 'UNSPECIFIED'], {
        description: 'The gender with which the customer identifies. ',
        deprecated: true,
        default: undefined,
      }),
    ),
    PhoneNumber: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
      }),
    ),
    MobilePhoneNumber: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'The customer’s mobile phone number.',
      }),
    ),
    HomePhoneNumber: t.Optional(
      t.String({ minLength: 0, maxLength: 255, description: 'The customer’s home phone number.' }),
    ),
    BusinessPhoneNumber: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'The customer’s business phone number.',
      }),
    ),
    EmailAddress: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The customer’s email address, which has not been specified as a personal or business address. ',
      }),
    ),
    PersonalEmailAddress: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'The customer’s personal email address.',
      }),
    ),
    BusinessEmailAddress: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'The customer’s business email address.',
      }),
    ),
    Address: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
        },
        { description: 'Updates associated with the address properties of a customer profile.' },
      ),
    ),
    ShippingAddress: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
        },
        { description: 'Updates associated with the address properties of a customer profile.' },
      ),
    ),
    MailingAddress: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
        },
        { description: 'Updates associated with the address properties of a customer profile.' },
      ),
    ),
    BillingAddress: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String0To255Schema, t.Unknown()])),
        },
        { description: 'Updates associated with the address properties of a customer profile.' },
      ),
    ),
    Attributes: t.Optional(
      t.Record(t.String(), String0To255Schema, {
        description: 'A key value pair of attributes of a customer profile.',
      }),
    ),
    PartyTypeString: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'An alternative to <code>PartyType</code> which accepts any string as input.',
      }),
    ),
    GenderString: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description: 'An alternative to <code>Gender</code> which accepts any string as input.',
      }),
    ),
  }),
  CreateProfileParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  CreateProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateProfileBody: t.Object({
    AccountNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'A unique account number that you have given to the customer.',
      }),
    ),
    AdditionalInformation: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 1000,
        description: 'Any additional information relevant to the customer’s profile.',
      }),
    ),
    PartyType: t.Optional(
      t.UnionEnum(['INDIVIDUAL', 'BUSINESS', 'OTHER'], {
        description: 'The type of profile used to describe the customer.',
        deprecated: true,
        default: undefined,
      }),
    ),
    BusinessName: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The name of the customer’s business.',
      }),
    ),
    FirstName: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The customer’s first name.' }),
    ),
    MiddleName: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The customer’s middle name.' }),
    ),
    LastName: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The customer’s last name.' }),
    ),
    BirthDate: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The customer’s birth date. ' }),
    ),
    Gender: t.Optional(
      t.UnionEnum(['MALE', 'FEMALE', 'UNSPECIFIED'], {
        description: 'The gender with which the customer identifies. ',
        deprecated: true,
        default: undefined,
      }),
    ),
    PhoneNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
      }),
    ),
    MobilePhoneNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The customer’s mobile phone number.',
      }),
    ),
    HomePhoneNumber: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The customer’s home phone number.' }),
    ),
    BusinessPhoneNumber: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The customer’s business phone number.',
      }),
    ),
    EmailAddress: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The customer’s email address, which has not been specified as a personal or business address. ',
      }),
    ),
    PersonalEmailAddress: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The customer’s personal email address.',
      }),
    ),
    BusinessEmailAddress: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The customer’s business email address.',
      }),
    ),
    Address: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
        },
        {
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        },
      ),
    ),
    ShippingAddress: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
        },
        {
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        },
      ),
    ),
    MailingAddress: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
        },
        {
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        },
      ),
    ),
    BillingAddress: t.Optional(
      t.Object(
        {
          Address1: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address2: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address3: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Address4: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          City: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          County: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          State: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Province: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          Country: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
          PostalCode: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
        },
        {
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        },
      ),
    ),
    Attributes: t.Optional(
      t.Record(t.String(), String1To255Schema, {
        description: 'A key value pair of attributes of a customer profile.',
      }),
    ),
    PartyTypeString: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'An alternative to <code>PartyType</code> which accepts any string as input.',
      }),
    ),
    GenderString: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'An alternative to <code>Gender</code> which accepts any string as input.',
      }),
    ),
  }),
  DeleteIntegrationParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  DeleteIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteIntegrationBody: t.Object({
    Uri: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The URI of the S3 bucket or any other type of data source.',
    }),
  }),
  DeleteProfileParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  DeleteProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteProfileBody: t.Object({
    ProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The unique identifier of a customer profile.',
    }),
  }),
  DeleteProfileKeyParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  DeleteProfileKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteProfileKeyBody: t.Object({
    ProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The unique identifier of a customer profile.',
    }),
    KeyName: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 64,
      description: 'A searchable identifier of a customer profile.',
    }),
    Values: t.Array(String1To255Schema, { description: 'A list of key values.' }),
  }),
  DeleteProfileObjectParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  DeleteProfileObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteProfileObjectBody: t.Object({
    ProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The unique identifier of a customer profile.',
    }),
    ProfileObjectUniqueKey: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The unique identifier of the profile object generated by the service.',
    }),
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the profile object type.',
    }),
  }),
  GetProfileObjectTypeParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
    }),
  }),
  GetProfileObjectTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutProfileObjectTypeParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
    }),
  }),
  PutProfileObjectTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutProfileObjectTypeBody: t.Object({
    Description: t.String({
      minLength: 1,
      maxLength: 1000,
      description: 'Description of the profile object type.',
    }),
    TemplateId: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9_-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
      }),
    ),
    ExpirationDays: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1098,
        description: 'The number of days until the data in the object expires.',
      }),
    ),
    EncryptionKey: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 255,
        description:
          'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
      }),
    ),
    AllowProfileCreation: t.Optional(
      t.Boolean({
        description:
          'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
      }),
    ),
    SourceLastUpdatedTimestampFormat: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
      }),
    ),
    Fields: t.Optional(
      t.Record(t.String(), ObjectTypeFieldSchema, {
        description: 'A map of the name and ObjectType field.',
      }),
    ),
    Keys: t.Optional(
      t.Record(t.String(), ObjectTypeKeyListSchema, {
        description: 'A list of unique keys that can be used to map data to the profile.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
    ),
  }),
  DeleteProfileObjectTypeParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
    }),
  }),
  DeleteProfileObjectTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWorkflowParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    WorkflowId: t.String({ pattern: '[a-f0-9]{32}' }),
  }),
  GetWorkflowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWorkflowParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    WorkflowId: t.String({ minLength: 1, maxLength: 255 }),
  }),
  DeleteWorkflowHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAutoMergingPreviewParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  GetAutoMergingPreviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetAutoMergingPreviewBody: t.Object({
    Consolidation: t.Object(
      {
        MatchingAttributesList: t.Optional(
          t.Intersect([MatchingAttributesListSchema, t.Unknown()]),
        ),
      },
      { description: 'The matching criteria to be used during the auto-merging process. ' },
    ),
    ConflictResolution: t.Object(
      {
        ConflictResolvingModel: t.Optional(
          t.Intersect([ConflictResolvingModelSchema, t.Unknown()]),
        ),
        SourceName: t.Optional(t.Intersect([String1To255Schema, t.Unknown()])),
      },
      {
        description:
          'How the auto-merging process should resolve conflicts between different profiles.',
      },
    ),
    MinAllowedConfidenceScoreForMerging: t.Optional(
      t.Number({
        format: 'double',
        minimum: 0,
        maximum: 1,
        description:
          'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
      }),
    ),
  }),
  GetIdentityResolutionJobParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    JobId: t.String({ pattern: '[a-f0-9]{32}' }),
  }),
  GetIdentityResolutionJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIntegrationsParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  ListIntegrationsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    'include-hidden': t.Optional(t.Boolean()),
  }),
  ListIntegrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntegrationParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  PutIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntegrationBody: t.Object({
    Uri: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 255,
        description: 'The URI of the S3 bucket or any other type of data source.',
      }),
    ),
    ObjectTypeName: t.Optional(
      t.String({
        pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the profile object type.',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
    ),
    FlowDefinition: t.Optional(
      t.Object(
        {
          Description: t.Optional(t.Intersect([FlowDescriptionSchema, t.Unknown()])),
          FlowName: t.Optional(t.Intersect([FlowNameSchema, t.Unknown()])),
          KmsArn: t.Optional(t.Intersect([KmsArnSchema, t.Unknown()])),
          SourceFlowConfig: t.Optional(t.Intersect([SourceFlowConfigSchema, t.Unknown()])),
          Tasks: t.Optional(t.Intersect([TasksSchema, t.Unknown()])),
          TriggerConfig: t.Optional(t.Intersect([TriggerConfigSchema, t.Unknown()])),
        },
        {
          description:
            'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
        },
      ),
    ),
    ObjectTypeNames: t.Optional(
      t.Record(t.String(), TypeNameSchema, {
        description:
          'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
      }),
    ),
  }),
  GetIntegrationParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  GetIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetIntegrationBody: t.Object({
    Uri: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The URI of the S3 bucket or any other type of data source.',
    }),
  }),
  GetMatchesParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  GetMatchesQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  GetMatchesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWorkflowStepsParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
    WorkflowId: t.String({ pattern: '[a-f0-9]{32}' }),
  }),
  GetWorkflowStepsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  GetWorkflowStepsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDomainsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListDomainsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListIdentityResolutionJobsParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  ListIdentityResolutionJobsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListIdentityResolutionJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListProfileObjectTypesParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  ListProfileObjectTypesQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListProfileObjectTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutProfileObjectParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  PutProfileObjectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutProfileObjectBody: t.Object({
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the profile object type.',
    }),
    Object: t.String({
      minLength: 1,
      maxLength: 256000,
      description: 'A string that is serialized from a JSON object.',
    }),
  }),
  ListProfileObjectsParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  ListProfileObjectsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListProfileObjectsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListProfileObjectsBody: t.Object({
    ObjectTypeName: t.String({
      pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the profile object type.',
    }),
    ProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The unique identifier of a customer profile.',
    }),
    ObjectFilter: t.Optional(
      t.Object(
        {
          KeyName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
          Values: t.Optional(t.Intersect([RequestValueListSchema, t.Unknown()])),
        },
        {
          description:
            'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        },
      ),
    ),
  }),
  ListWorkflowsParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  ListWorkflowsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListWorkflowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListWorkflowsBody: t.Object({
    WorkflowType: t.Optional(
      t.Literal('APPFLOW_INTEGRATION', {
        description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(
        ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED', 'SPLIT', 'RETRY', 'CANCELLED'],
        { description: 'Status of workflow execution.', default: undefined },
      ),
    ),
    QueryStartDate: t.Optional(
      t.Date({ description: 'Retrieve workflows started after timestamp.' }),
    ),
    QueryEndDate: t.Optional(t.Date({ description: 'Retrieve workflows ended after timestamp.' })),
  }),
  MergeProfilesParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  MergeProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  MergeProfilesBody: t.Object({
    MainProfileId: t.String({
      pattern: '[a-f0-9]{32}',
      description: 'The identifier of the profile to be taken.',
    }),
    ProfileIdsToBeMerged: t.Array(UuidSchema, {
      minItems: 1,
      maxItems: 20,
      description: 'The identifier of the profile to be merged into MainProfileId.',
    }),
    FieldSourceProfileIds: t.Optional(
      t.Object(
        {
          AccountNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          AdditionalInformation: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          PartyType: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          BusinessName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          FirstName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          MiddleName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          LastName: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          BirthDate: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          Gender: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          PhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          MobilePhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          HomePhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          BusinessPhoneNumber: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          EmailAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          PersonalEmailAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          BusinessEmailAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          Address: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          ShippingAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          MailingAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          BillingAddress: t.Optional(t.Intersect([UuidSchema, t.Unknown()])),
          Attributes: t.Optional(t.Intersect([AttributeSourceIdMapSchema, t.Unknown()])),
        },
        { description: 'A duplicate customer profile that is to be merged into a main profile. ' },
      ),
    ),
  }),
  SearchProfilesParams: t.Object({
    DomainName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
  }),
  SearchProfilesQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  SearchProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchProfilesBody: t.Object({
    KeyName: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 64,
      description:
        'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
    }),
    Values: t.Array(String1To255Schema, { description: 'A list of key values.' }),
    AdditionalSearchKeys: t.Optional(
      t.Array(AdditionalSearchKeySchema, {
        minItems: 1,
        maxItems: 4,
        description:
          'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
      }),
    ),
    LogicalOperator: t.Optional(
      t.UnionEnum(['AND', 'OR'], {
        description:
          '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        default: undefined,
      }),
    ),
  }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
