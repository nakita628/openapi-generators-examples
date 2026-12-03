import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  String1To255Schema,
  OptionalBooleanSchema,
  JobScheduleSchema,
  AutoMergingSchema,
  ExportingConfigSchema,
  TagValueSchema,
  AppflowIntegrationSchema,
  MatchingAttributesListSchema,
  ConflictResolvingModelSchema,
  NameSchema,
  RequestValueListSchema,
  UuidSchema,
  AttributeSourceIdMapSchema,
  FlowDescriptionSchema,
  FlowNameSchema,
  KmsArnSchema,
  SourceFlowConfigSchema,
  TasksSchema,
  TriggerConfigSchema,
  TypeNameSchema,
  ObjectTypeFieldSchema,
  ObjectTypeKeyListSchema,
  AdditionalSearchKeySchema,
  String0To255Schema,
} from '../components'

export const domainsHandler = new Hono()
  .post(
    '/domains/:DomainName/profiles/keys',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The unique identifier of a customer profile.',
        }),
        KeyName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
        }),
        Values: Type.Array(String1To255Schema, { description: 'A list of key values.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DefaultExpirationDays: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1098,
            description: 'The default number of days until the data within the domain expires.',
          }),
        ),
        DefaultEncryptionKey: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
          }),
        ),
        DeadLetterQueueUrl: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
          }),
        ),
        Matching: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  OptionalBooleanSchema,
                  Type.Any({
                    description:
                      'The flag that enables the matching process of duplicate profiles.',
                  }),
                ]),
              ),
              JobSchedule: Type.Optional(
                Type.Intersect([
                  JobScheduleSchema,
                  Type.Any({
                    description:
                      'The day and time when do you want to start the Identity Resolution Job every week.',
                  }),
                ]),
              ),
              AutoMerging: Type.Optional(
                Type.Intersect([
                  AutoMergingSchema,
                  Type.Any({
                    description: 'Configuration information about the auto-merging process.',
                  }),
                ]),
              ),
              ExportingConfig: Type.Optional(
                Type.Intersect([
                  ExportingConfigSchema,
                  Type.Any({
                    description:
                      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                  }),
                ]),
              ),
            },
            { description: 'The flag that enables the matching process of duplicate profiles.' },
          ),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DefaultExpirationDays: Type.Integer({
          minimum: 1,
          maximum: 1098,
          description: 'The default number of days until the data within the domain expires.',
        }),
        DefaultEncryptionKey: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
          }),
        ),
        DeadLetterQueueUrl: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
          }),
        ),
        Matching: Type.Optional(
          Type.Object(
            {
              Enabled: Type.Optional(
                Type.Intersect([
                  OptionalBooleanSchema,
                  Type.Any({
                    description:
                      'The flag that enables the matching process of duplicate profiles.',
                  }),
                ]),
              ),
              JobSchedule: Type.Optional(
                Type.Intersect([
                  JobScheduleSchema,
                  Type.Any({
                    description:
                      'The day and time when do you want to start the Identity Resolution Job every week.',
                  }),
                ]),
              ),
              AutoMerging: Type.Optional(
                Type.Intersect([
                  AutoMergingSchema,
                  Type.Any({
                    description: 'Configuration information about the auto-merging process.',
                  }),
                ]),
              ),
              ExportingConfig: Type.Optional(
                Type.Intersect([
                  ExportingConfigSchema,
                  Type.Any({
                    description:
                      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                  }),
                ]),
              ),
            },
            { description: 'The flag that enables the matching process of duplicate profiles.' },
          ),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:DomainName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/workflows/integrations',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        WorkflowType: Type.Literal('APPFLOW_INTEGRATION', {
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
        IntegrationConfig: Type.Object(
          {
            AppflowIntegration: Type.Optional(
              Type.Intersect([
                AppflowIntegrationSchema,
                Type.Any({
                  description:
                    'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
                }),
              ]),
            ),
          },
          { description: 'Configuration data for integration workflow.' },
        ),
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the profile object type.',
        }),
        RoleArn: Type.String({
          pattern: 'arn:aws:iam:.*:[0-9]+:.*',
          maxLength: 512,
          description:
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
        }),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/profiles',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The unique identifier of a customer profile.',
        }),
        AdditionalInformation: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 1000,
            description: 'Any additional information relevant to the customer’s profile.',
          }),
        ),
        AccountNumber: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'A unique account number that you have given to the customer.',
          }),
        ),
        PartyType: Type.Optional(
          Type.Union(
            [Type.Literal('INDIVIDUAL'), Type.Literal('BUSINESS'), Type.Literal('OTHER')],
            { description: 'The type of profile used to describe the customer.', deprecated: true },
          ),
        ),
        BusinessName: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'The name of the customer’s business.',
          }),
        ),
        FirstName: Type.Optional(
          Type.String({ minLength: 0, maxLength: 255, description: 'The customer’s first name.' }),
        ),
        MiddleName: Type.Optional(
          Type.String({ minLength: 0, maxLength: 255, description: 'The customer’s middle name.' }),
        ),
        LastName: Type.Optional(
          Type.String({ minLength: 0, maxLength: 255, description: 'The customer’s last name.' }),
        ),
        BirthDate: Type.Optional(
          Type.String({ minLength: 0, maxLength: 255, description: 'The customer’s birth date. ' }),
        ),
        Gender: Type.Optional(
          Type.Union([Type.Literal('MALE'), Type.Literal('FEMALE'), Type.Literal('UNSPECIFIED')], {
            description: 'The gender with which the customer identifies. ',
            deprecated: true,
          }),
        ),
        PhoneNumber: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
          }),
        ),
        MobilePhoneNumber: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'The customer’s mobile phone number.',
          }),
        ),
        HomePhoneNumber: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'The customer’s home phone number.',
          }),
        ),
        BusinessPhoneNumber: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'The customer’s business phone number.',
          }),
        ),
        EmailAddress: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The customer’s email address, which has not been specified as a personal or business address. ',
          }),
        ),
        PersonalEmailAddress: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'The customer’s personal email address.',
          }),
        ),
        BusinessEmailAddress: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'The customer’s business email address.',
          }),
        ),
        Address: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description: 'Updates associated with the address properties of a customer profile.',
            },
          ),
        ),
        ShippingAddress: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description: 'Updates associated with the address properties of a customer profile.',
            },
          ),
        ),
        MailingAddress: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description: 'Updates associated with the address properties of a customer profile.',
            },
          ),
        ),
        BillingAddress: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String0To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description: 'Updates associated with the address properties of a customer profile.',
            },
          ),
        ),
        Attributes: Type.Optional(
          Type.Record(Type.String(), String0To255Schema, {
            description: 'A key value pair of attributes of a customer profile.',
          }),
        ),
        PartyTypeString: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'An alternative to <code>PartyType</code> which accepts any string as input.',
          }),
        ),
        GenderString: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description: 'An alternative to <code>Gender</code> which accepts any string as input.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AccountNumber: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'A unique account number that you have given to the customer.',
          }),
        ),
        AdditionalInformation: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1000,
            description: 'Any additional information relevant to the customer’s profile.',
          }),
        ),
        PartyType: Type.Optional(
          Type.Union(
            [Type.Literal('INDIVIDUAL'), Type.Literal('BUSINESS'), Type.Literal('OTHER')],
            { description: 'The type of profile used to describe the customer.', deprecated: true },
          ),
        ),
        BusinessName: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The name of the customer’s business.',
          }),
        ),
        FirstName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'The customer’s first name.' }),
        ),
        MiddleName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'The customer’s middle name.' }),
        ),
        LastName: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'The customer’s last name.' }),
        ),
        BirthDate: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'The customer’s birth date. ' }),
        ),
        Gender: Type.Optional(
          Type.Union([Type.Literal('MALE'), Type.Literal('FEMALE'), Type.Literal('UNSPECIFIED')], {
            description: 'The gender with which the customer identifies. ',
            deprecated: true,
          }),
        ),
        PhoneNumber: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
          }),
        ),
        MobilePhoneNumber: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The customer’s mobile phone number.',
          }),
        ),
        HomePhoneNumber: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The customer’s home phone number.',
          }),
        ),
        BusinessPhoneNumber: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The customer’s business phone number.',
          }),
        ),
        EmailAddress: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'The customer’s email address, which has not been specified as a personal or business address. ',
          }),
        ),
        PersonalEmailAddress: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The customer’s personal email address.',
          }),
        ),
        BusinessEmailAddress: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The customer’s business email address.',
          }),
        ),
        Address: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description:
                'A generic address associated with the customer that is not mailing, shipping, or billing.',
            },
          ),
        ),
        ShippingAddress: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description:
                'A generic address associated with the customer that is not mailing, shipping, or billing.',
            },
          ),
        ),
        MailingAddress: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description:
                'A generic address associated with the customer that is not mailing, shipping, or billing.',
            },
          ),
        ),
        BillingAddress: Type.Optional(
          Type.Object(
            {
              Address1: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The first line of a customer address.' }),
                ]),
              ),
              Address2: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The second line of a customer address.' }),
                ]),
              ),
              Address3: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The third line of a customer address.' }),
                ]),
              ),
              Address4: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The fourth line of a customer address.' }),
                ]),
              ),
              City: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The city in which a customer lives.' }),
                ]),
              ),
              County: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The county in which a customer lives.' }),
                ]),
              ),
              State: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The state in which a customer lives.' }),
                ]),
              ),
              Province: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The province in which a customer lives.' }),
                ]),
              ),
              Country: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The country in which a customer lives.' }),
                ]),
              ),
              PostalCode: Type.Optional(
                Type.Intersect([
                  String1To255Schema,
                  Type.Any({ description: 'The postal code of a customer address.' }),
                ]),
              ),
            },
            {
              description:
                'A generic address associated with the customer that is not mailing, shipping, or billing.',
            },
          ),
        ),
        Attributes: Type.Optional(
          Type.Record(Type.String(), String1To255Schema, {
            description: 'A key value pair of attributes of a customer profile.',
          }),
        ),
        PartyTypeString: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'An alternative to <code>PartyType</code> which accepts any string as input.',
          }),
        ),
        GenderString: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'An alternative to <code>Gender</code> which accepts any string as input.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/integrations/delete',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Uri: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The URI of the S3 bucket or any other type of data source.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/delete',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The unique identifier of a customer profile.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/keys/delete',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The unique identifier of a customer profile.',
        }),
        KeyName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 64,
          description: 'A searchable identifier of a customer profile.',
        }),
        Values: Type.Array(String1To255Schema, { description: 'A list of key values.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/objects/delete',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The unique identifier of a customer profile.',
        }),
        ProfileObjectUniqueKey: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The unique identifier of the profile object generated by the service.',
        }),
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the profile object type.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.String({
          minLength: 1,
          maxLength: 1000,
          description: 'Description of the profile object type.',
        }),
        TemplateId: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9_-]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
          }),
        ),
        ExpirationDays: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1098,
            description: 'The number of days until the data in the object expires.',
          }),
        ),
        EncryptionKey: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 255,
            description:
              'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
          }),
        ),
        AllowProfileCreation: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
          }),
        ),
        SourceLastUpdatedTimestampFormat: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description:
              'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
          }),
        ),
        Fields: Type.Optional(
          Type.Record(Type.String(), ObjectTypeFieldSchema, {
            description: 'A map of the name and ObjectType field.',
          }),
        ),
        Keys: Type.Optional(
          Type.Record(Type.String(), ObjectTypeKeyListSchema, {
            description: 'A list of unique keys that can be used to map data to the profile.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/workflows/:WorkflowId',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        WorkflowId: Type.String({ pattern: '[a-f0-9]{32}' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:DomainName/workflows/:WorkflowId',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        WorkflowId: Type.String({ minLength: 1, maxLength: 255 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/identity-resolution-jobs/auto-merging-preview',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Consolidation: Type.Object(
          {
            MatchingAttributesList: Type.Optional(
              Type.Intersect([
                MatchingAttributesListSchema,
                Type.Any({ description: 'A list of matching criteria.' }),
              ]),
            ),
          },
          { description: 'The matching criteria to be used during the auto-merging process. ' },
        ),
        ConflictResolution: Type.Object(
          {
            ConflictResolvingModel: Type.Optional(
              Type.Intersect([
                ConflictResolvingModelSchema,
                Type.Any({
                  description:
                    '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
                }),
              ]),
            ),
            SourceName: Type.Optional(
              Type.Intersect([
                String1To255Schema,
                Type.Any({
                  description:
                    'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
                }),
              ]),
            ),
          },
          {
            description:
              'How the auto-merging process should resolve conflicts between different profiles.',
          },
        ),
        MinAllowedConfidenceScoreForMerging: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/identity-resolution-jobs/:JobId',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        JobId: Type.String({ pattern: '[a-f0-9]{32}' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/integrations',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'include-hidden': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/integrations',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Uri: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 255,
            description: 'The URI of the S3 bucket or any other type of data source.',
          }),
        ),
        ObjectTypeName: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
            minLength: 1,
            maxLength: 255,
            description: 'The name of the profile object type.',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
        ),
        FlowDefinition: Type.Optional(
          Type.Object(
            {
              Description: Type.Optional(
                Type.Intersect([
                  FlowDescriptionSchema,
                  Type.Any({ description: 'A description of the flow you want to create.' }),
                ]),
              ),
              FlowName: Type.Optional(
                Type.Intersect([
                  FlowNameSchema,
                  Type.Any({
                    description:
                      'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
                  }),
                ]),
              ),
              KmsArn: Type.Optional(
                Type.Intersect([
                  KmsArnSchema,
                  Type.Any({
                    description:
                      'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
                  }),
                ]),
              ),
              SourceFlowConfig: Type.Optional(
                Type.Intersect([
                  SourceFlowConfigSchema,
                  Type.Any({
                    description:
                      'The configuration that controls how Customer Profiles retrieves data from the source.',
                  }),
                ]),
              ),
              Tasks: Type.Optional(
                Type.Intersect([
                  TasksSchema,
                  Type.Any({
                    description:
                      'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
                  }),
                ]),
              ),
              TriggerConfig: Type.Optional(
                Type.Intersect([
                  TriggerConfigSchema,
                  Type.Any({
                    description: 'The trigger settings that determine how and when the flow runs.',
                  }),
                ]),
              ),
            },
            {
              description:
                'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
            },
          ),
        ),
        ObjectTypeNames: Type.Optional(
          Type.Record(Type.String(), TypeNameSchema, {
            description:
              'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/integrations',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Uri: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The URI of the S3 bucket or any other type of data source.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/matches',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/workflows/:WorkflowId/steps',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
        WorkflowId: Type.String({ pattern: '[a-f0-9]{32}' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/identity-resolution-jobs',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/object-types',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/profiles/objects',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the profile object type.',
        }),
        Object: Type.String({
          minLength: 1,
          maxLength: 256000,
          description: 'A string that is serialized from a JSON object.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/objects',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ObjectTypeName: Type.String({
          pattern: '^[a-zA-Z_][a-zA-Z_0-9-]*$',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the profile object type.',
        }),
        ProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The unique identifier of a customer profile.',
        }),
        ObjectFilter: Type.Optional(
          Type.Object(
            {
              KeyName: Type.Optional(
                Type.Intersect([
                  NameSchema,
                  Type.Any({
                    description:
                      'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
                  }),
                ]),
              ),
              Values: Type.Optional(
                Type.Intersect([
                  RequestValueListSchema,
                  Type.Any({ description: 'A list of key values.' }),
                ]),
              ),
            },
            {
              description:
                'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/workflows',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        WorkflowType: Type.Optional(
          Type.Literal('APPFLOW_INTEGRATION', {
            description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('NOT_STARTED'),
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETE'),
              Type.Literal('FAILED'),
              Type.Literal('SPLIT'),
              Type.Literal('RETRY'),
              Type.Literal('CANCELLED'),
            ],
            { description: 'Status of workflow execution.' },
          ),
        ),
        QueryStartDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Retrieve workflows started after timestamp.',
          }),
        ),
        QueryEndDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Retrieve workflows ended after timestamp.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/objects/merge',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MainProfileId: Type.String({
          pattern: '[a-f0-9]{32}',
          description: 'The identifier of the profile to be taken.',
        }),
        ProfileIdsToBeMerged: Type.Array(UuidSchema, {
          minItems: 1,
          maxItems: 20,
          description: 'The identifier of the profile to be merged into MainProfileId.',
        }),
        FieldSourceProfileIds: Type.Optional(
          Type.Object(
            {
              AccountNumber: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the account number field to be merged. ',
                  }),
                ]),
              ),
              AdditionalInformation: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description:
                      'A unique identifier for the additional information field to be merged.',
                  }),
                ]),
              ),
              PartyType: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the party type field to be merged.',
                  }),
                ]),
              ),
              BusinessName: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the business name field to be merged.',
                  }),
                ]),
              ),
              FirstName: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the first name field to be merged.',
                  }),
                ]),
              ),
              MiddleName: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the middle name field to be merged.',
                  }),
                ]),
              ),
              LastName: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the last name field to be merged.',
                  }),
                ]),
              ),
              BirthDate: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the birthdate field to be merged.',
                  }),
                ]),
              ),
              Gender: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the gender field to be merged.',
                  }),
                ]),
              ),
              PhoneNumber: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the phone number field to be merged.',
                  }),
                ]),
              ),
              MobilePhoneNumber: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description:
                      'A unique identifier for the mobile phone number field to be merged.',
                  }),
                ]),
              ),
              HomePhoneNumber: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description:
                      'A unique identifier for the home phone number field to be merged.',
                  }),
                ]),
              ),
              BusinessPhoneNumber: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description:
                      'A unique identifier for the business phone number field to be merged.',
                  }),
                ]),
              ),
              EmailAddress: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the email address field to be merged.',
                  }),
                ]),
              ),
              PersonalEmailAddress: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description:
                      'A unique identifier for the personal email address field to be merged.',
                  }),
                ]),
              ),
              BusinessEmailAddress: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the party type field to be merged.',
                  }),
                ]),
              ),
              Address: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the party type field to be merged.',
                  }),
                ]),
              ),
              ShippingAddress: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the shipping address field to be merged.',
                  }),
                ]),
              ),
              MailingAddress: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the mailing address field to be merged.',
                  }),
                ]),
              ),
              BillingAddress: Type.Optional(
                Type.Intersect([
                  UuidSchema,
                  Type.Any({
                    description: 'A unique identifier for the billing type field to be merged.',
                  }),
                ]),
              ),
              Attributes: Type.Optional(
                Type.Intersect([
                  AttributeSourceIdMapSchema,
                  Type.Any({
                    description: 'A unique identifier for the attributes field to be merged.',
                  }),
                ]),
              ),
            },
            {
              description:
                'A duplicate customer profile that is to be merged into a main profile. ',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/search',
    tbValidator(
      'param',
      Type.Object({
        DomainName: Type.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 64 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'next-token': Type.Optional(Type.String({ minLength: 1, maxLength: 1024 })),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        KeyName: Type.String({
          pattern: '^[a-zA-Z0-9_-]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
        }),
        Values: Type.Array(String1To255Schema, { description: 'A list of key values.' }),
        AdditionalSearchKeys: Type.Optional(
          Type.Array(AdditionalSearchKeySchema, {
            minItems: 1,
            maxItems: 4,
            description:
              'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
          }),
        ),
        LogicalOperator: Type.Optional(
          Type.Union([Type.Literal('AND'), Type.Literal('OR')], {
            description:
              '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
