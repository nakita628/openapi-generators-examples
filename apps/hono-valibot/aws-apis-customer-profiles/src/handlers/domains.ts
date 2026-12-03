import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        KeyName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
          ),
        ),
        Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          DefaultExpirationDays: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
            v.description('The default number of days until the data within the domain expires.'),
          ),
          DefaultEncryptionKey: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
            ),
          ),
          DeadLetterQueueUrl: v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
            ),
          ),
          Matching: v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  OptionalBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The flag that enables the matching process of duplicate profiles.',
                    ),
                  ),
                ]),
                JobSchedule: v.intersect([
                  JobScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The day and time when do you want to start the Identity Resolution Job every week.',
                    ),
                  ),
                ]),
                AutoMerging: v.intersect([
                  AutoMergingSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration information about the auto-merging process.'),
                  ),
                ]),
                ExportingConfig: v.intersect([
                  ExportingConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The flag that enables the matching process of duplicate profiles.'),
          ),
          Tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DefaultExpirationDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
          v.description('The default number of days until the data within the domain expires.'),
        ),
        DefaultEncryptionKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
            ),
          ),
        ),
        DeadLetterQueueUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
            ),
          ),
        ),
        Matching: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  OptionalBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The flag that enables the matching process of duplicate profiles.',
                    ),
                  ),
                ]),
                JobSchedule: v.intersect([
                  JobScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The day and time when do you want to start the Identity Resolution Job every week.',
                    ),
                  ),
                ]),
                AutoMerging: v.intersect([
                  AutoMergingSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration information about the auto-merging process.'),
                  ),
                ]),
                ExportingConfig: v.intersect([
                  ExportingConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The flag that enables the matching process of duplicate profiles.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:DomainName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/workflows/integrations',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        WorkflowType: v.pipe(
          v.literal('APPFLOW_INTEGRATION'),
          v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
        ),
        IntegrationConfig: v.pipe(
          v.partial(
            v.object({
              AppflowIntegration: v.intersect([
                AppflowIntegrationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Configuration data for integration workflow.'),
        ),
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam:.*:[0-9]+:.*/), v.maxCodePoints(512)),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/profiles',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        AdditionalInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('Any additional information relevant to the customer’s profile.'),
          ),
        ),
        AccountNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('A unique account number that you have given to the customer.'),
          ),
        ),
        PartyType: v.optional(
          v.pipe(
            v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
            v.description('The type of profile used to describe the customer.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        BusinessName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The name of the customer’s business.'),
          ),
        ),
        FirstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s first name.'),
          ),
        ),
        MiddleName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s middle name.'),
          ),
        ),
        LastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s last name.'),
          ),
        ),
        BirthDate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s birth date. '),
          ),
        ),
        Gender: v.optional(
          v.pipe(
            v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
            v.description('The gender with which the customer identifies. '),
            v.metadata({ deprecated: true }),
          ),
        ),
        PhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
            ),
          ),
        ),
        MobilePhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s mobile phone number.'),
          ),
        ),
        HomePhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s home phone number.'),
          ),
        ),
        BusinessPhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s business phone number.'),
          ),
        ),
        EmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The customer’s email address, which has not been specified as a personal or business address. ',
            ),
          ),
        ),
        PersonalEmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s personal email address.'),
          ),
        ),
        BusinessEmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s business email address.'),
          ),
        ),
        Address: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        ShippingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        MailingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        BillingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        Attributes: v.optional(
          v.pipe(
            v.record(v.string(), String0To255Schema),
            v.description('A key value pair of attributes of a customer profile.'),
          ),
        ),
        PartyTypeString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>PartyType</code> which accepts any string as input.',
            ),
          ),
        ),
        GenderString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>Gender</code> which accepts any string as input.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          AccountNumber: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('A unique account number that you have given to the customer.'),
          ),
          AdditionalInformation: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('Any additional information relevant to the customer’s profile.'),
          ),
          PartyType: v.pipe(
            v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
            v.description('The type of profile used to describe the customer.'),
            v.metadata({ deprecated: true }),
          ),
          BusinessName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the customer’s business.'),
          ),
          FirstName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s first name.'),
          ),
          MiddleName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s middle name.'),
          ),
          LastName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s last name.'),
          ),
          BirthDate: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s birth date. '),
          ),
          Gender: v.pipe(
            v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
            v.description('The gender with which the customer identifies. '),
            v.metadata({ deprecated: true }),
          ),
          PhoneNumber: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
            ),
          ),
          MobilePhoneNumber: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s mobile phone number.'),
          ),
          HomePhoneNumber: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s home phone number.'),
          ),
          BusinessPhoneNumber: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s business phone number.'),
          ),
          EmailAddress: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The customer’s email address, which has not been specified as a personal or business address. ',
            ),
          ),
          PersonalEmailAddress: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s personal email address.'),
          ),
          BusinessEmailAddress: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s business email address.'),
          ),
          Address: v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
          ShippingAddress: v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
          MailingAddress: v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
          BillingAddress: v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
          Attributes: v.pipe(
            v.record(v.string(), String1To255Schema),
            v.description('A key value pair of attributes of a customer profile.'),
          ),
          PartyTypeString: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>PartyType</code> which accepts any string as input.',
            ),
          ),
          GenderString: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>Gender</code> which accepts any string as input.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/integrations/delete',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Uri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The URI of the S3 bucket or any other type of data source.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/delete',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/keys/delete',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        KeyName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A searchable identifier of a customer profile.'),
        ),
        Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/objects/delete',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        ProfileObjectUniqueKey: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The unique identifier of the profile object generated by the service.'),
        ),
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('Description of the profile object type.'),
        ),
        TemplateId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
            ),
          ),
        ),
        ExpirationDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
            v.description('The number of days until the data in the object expires.'),
          ),
        ),
        EncryptionKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
            ),
          ),
        ),
        AllowProfileCreation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
            ),
          ),
        ),
        SourceLastUpdatedTimestampFormat: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
            ),
          ),
        ),
        Fields: v.optional(
          v.pipe(
            v.record(v.string(), ObjectTypeFieldSchema),
            v.description('A map of the name and ObjectType field.'),
          ),
        ),
        Keys: v.optional(
          v.pipe(
            v.record(v.string(), ObjectTypeKeyListSchema),
            v.description('A list of unique keys that can be used to map data to the profile.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:DomainName/object-types/:ObjectTypeName',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/workflows/:WorkflowId',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:DomainName/workflows/:WorkflowId',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/identity-resolution-jobs/auto-merging-preview',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Consolidation: v.pipe(
          v.partial(
            v.object({
              MatchingAttributesList: v.intersect([
                MatchingAttributesListSchema,
                v.pipe(v.any(), v.description('A list of matching criteria.')),
              ]),
            }),
          ),
          v.description('The matching criteria to be used during the auto-merging process. '),
        ),
        ConflictResolution: v.pipe(
          v.partial(
            v.object({
              ConflictResolvingModel: v.intersect([
                ConflictResolvingModelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
                  ),
                ),
              ]),
              SourceName: v.intersect([
                String1To255Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'How the auto-merging process should resolve conflicts between different profiles.',
          ),
        ),
        MinAllowedConfidenceScoreForMerging: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            v.description(
              'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/identity-resolution-jobs/:JobId',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        JobId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/integrations',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          'include-hidden': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/integrations',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Uri: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The URI of the S3 bucket or any other type of data source.'),
          ),
          ObjectTypeName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the profile object type.'),
          ),
          Tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
          FlowDefinition: v.pipe(
            v.partial(
              v.object({
                Description: v.intersect([
                  FlowDescriptionSchema,
                  v.pipe(v.any(), v.description('A description of the flow you want to create.')),
                ]),
                FlowName: v.intersect([
                  FlowNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
                    ),
                  ),
                ]),
                KmsArn: v.intersect([
                  KmsArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
                    ),
                  ),
                ]),
                SourceFlowConfig: v.intersect([
                  SourceFlowConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration that controls how Customer Profiles retrieves data from the source.',
                    ),
                  ),
                ]),
                Tasks: v.intersect([
                  TasksSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
                    ),
                  ),
                ]),
                TriggerConfig: v.intersect([
                  TriggerConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The trigger settings that determine how and when the flow runs.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
            ),
          ),
          ObjectTypeNames: v.pipe(
            v.record(v.string(), TypeNameSchema),
            v.description(
              'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/integrations',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        Uri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The URI of the S3 bucket or any other type of data source.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/matches',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/workflows/:WorkflowId/steps',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains',
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/identity-resolution-jobs',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:DomainName/object-types',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:DomainName/profiles/objects',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
        Object: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000)),
          v.description('A string that is serialized from a JSON object.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/objects',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        ObjectFilter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                KeyName: v.intersect([
                  NameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
                    ),
                  ),
                ]),
                Values: v.intersect([
                  RequestValueListSchema,
                  v.pipe(v.any(), v.description('A list of key values.')),
                ]),
              }),
            ),
            v.description(
              'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/workflows',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          WorkflowType: v.pipe(
            v.literal('APPFLOW_INTEGRATION'),
            v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
          ),
          Status: v.pipe(
            v.picklist([
              'NOT_STARTED',
              'IN_PROGRESS',
              'COMPLETE',
              'FAILED',
              'SPLIT',
              'RETRY',
              'CANCELLED',
            ]),
            v.description('Status of workflow execution.'),
          ),
          QueryStartDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Retrieve workflows started after timestamp.'),
          ),
          QueryEndDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Retrieve workflows ended after timestamp.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/objects/merge',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        MainProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The identifier of the profile to be taken.'),
        ),
        ProfileIdsToBeMerged: v.pipe(
          v.pipe(v.array(UuidSchema), v.minLength(1), v.maxLength(20)),
          v.description('The identifier of the profile to be merged into MainProfileId.'),
        ),
        FieldSourceProfileIds: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AccountNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the account number field to be merged. ',
                    ),
                  ),
                ]),
                AdditionalInformation: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the additional information field to be merged.',
                    ),
                  ),
                ]),
                PartyType: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the party type field to be merged.'),
                  ),
                ]),
                BusinessName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the business name field to be merged.'),
                  ),
                ]),
                FirstName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the first name field to be merged.'),
                  ),
                ]),
                MiddleName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the middle name field to be merged.'),
                  ),
                ]),
                LastName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the last name field to be merged.'),
                  ),
                ]),
                BirthDate: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the birthdate field to be merged.'),
                  ),
                ]),
                Gender: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the gender field to be merged.'),
                  ),
                ]),
                PhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the phone number field to be merged.'),
                  ),
                ]),
                MobilePhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the mobile phone number field to be merged.',
                    ),
                  ),
                ]),
                HomePhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the home phone number field to be merged.',
                    ),
                  ),
                ]),
                BusinessPhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the business phone number field to be merged.',
                    ),
                  ),
                ]),
                EmailAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the email address field to be merged.'),
                  ),
                ]),
                PersonalEmailAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the personal email address field to be merged.',
                    ),
                  ),
                ]),
                BusinessEmailAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the party type field to be merged.'),
                  ),
                ]),
                Address: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the party type field to be merged.'),
                  ),
                ]),
                ShippingAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the shipping address field to be merged.',
                    ),
                  ),
                ]),
                MailingAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the mailing address field to be merged.',
                    ),
                  ),
                ]),
                BillingAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the billing type field to be merged.'),
                  ),
                ]),
                Attributes: v.intersect([
                  AttributeSourceIdMapSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the attributes field to be merged.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A duplicate customer profile that is to be merged into a main profile. ',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:DomainName/profiles/search',
    sValidator(
      'param',
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          'next-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          'max-results': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        KeyName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
          ),
        ),
        Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
        AdditionalSearchKeys: v.optional(
          v.pipe(
            v.pipe(v.array(AdditionalSearchKeySchema), v.minLength(1), v.maxLength(4)),
            v.description(
              'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
            ),
          ),
        ),
        LogicalOperator: v.optional(
          v.pipe(
            v.picklist(['AND', 'OR']),
            v.description(
              '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
