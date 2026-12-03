import { t } from 'elysia'

export const HandshakeIdSchema = t.String({ pattern: '^h-[0-9a-z]{8,32}$', maxLength: 34 })

export const HandshakeArnSchema = t.String({
  pattern:
    '^arn:aws:organizations::\\d{12}:handshake\\/o-[a-z0-9]{10,32}\\/[a-z_]{1,32}\\/h-[0-9a-z]{8,32}',
})

export const HandshakePartyIdSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 64,
})

export const HandshakePartyTypeSchema = t.UnionEnum(['ACCOUNT', 'ORGANIZATION', 'EMAIL'], {
  default: undefined,
})

export const HandshakePartySchema = t.Object(
  {
    Id: t.Intersect([HandshakePartyIdSchema, t.Unknown()]),
    Type: t.Intersect([HandshakePartyTypeSchema, t.Unknown()]),
  },
  { description: 'Identifies a participant in a handshake.' },
)

export const HandshakePartiesSchema = t.Array(HandshakePartySchema)

export const HandshakeStateSchema = t.UnionEnum(
  ['REQUESTED', 'OPEN', 'CANCELED', 'ACCEPTED', 'DECLINED', 'EXPIRED'],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const ActionTypeSchema = t.UnionEnum(
  [
    'INVITE',
    'ENABLE_ALL_FEATURES',
    'APPROVE_ALL_FEATURES',
    'ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE',
  ],
  { default: undefined },
)

export const HandshakeResourceValueSchema = t.String()

export const HandshakeResourceTypeSchema = t.UnionEnum(
  [
    'ACCOUNT',
    'ORGANIZATION',
    'ORGANIZATION_FEATURE_SET',
    'EMAIL',
    'MASTER_EMAIL',
    'MASTER_NAME',
    'NOTES',
    'PARENT_HANDSHAKE',
  ],
  { default: undefined },
)

export const HandshakeResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      Value: t.Optional(t.Intersect([HandshakeResourceValueSchema, t.Unknown()])),
      Type: t.Optional(t.Intersect([HandshakeResourceTypeSchema, t.Unknown()])),
      Resources: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
    },
    { description: 'Contains additional data that is needed to process a handshake.' },
  ),
)

export const HandshakeResourcesSchema = t.Array(HandshakeResourceSchema)

export const HandshakeSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([HandshakeIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([HandshakeArnSchema, t.Unknown()])),
    Parties: t.Optional(t.Intersect([HandshakePartiesSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([HandshakeStateSchema, t.Unknown()])),
    RequestedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionTypeSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([HandshakeResourcesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains information that must be exchanged to securely establish a relationship between two accounts (an <i>originator</i> and a <i>recipient</i>). For example, when a management account (the originator) invites another account (the recipient) to join its organization, the two accounts exchange information as a series of handshake requests and responses.</p> <p> <b>Note:</b> Handshakes that are <code>CANCELED</code>, <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>EXPIRED</code> show up in lists for only 30 days after entering that state After that they are deleted.</p>',
  },
)

export const AcceptHandshakeResponseSchema = t.Object(
  { Handshake: t.Optional(t.Intersect([HandshakeSchema, t.Unknown()])) },
  {
    example: {
      Handshake: {
        Action: 'INVITE',
        Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
        ExpirationTimestamp: '20170228T1215Z',
        Id: 'h-examplehandshakeid111',
        Parties: [
          { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
          { Id: 'juan@example.com', Type: 'EMAIL' },
        ],
        RequestedTimestamp: '20170214T1215Z',
        Resources: [
          {
            Resources: [
              { Type: 'MASTER_EMAIL', Value: 'bill@amazon.com' },
              { Type: 'MASTER_NAME', Value: 'Org Master Account' },
              { Type: 'ORGANIZATION_FEATURE_SET', Value: 'ALL' },
            ],
            Type: 'ORGANIZATION',
            Value: 'o-exampleorgid',
          },
          { Type: 'ACCOUNT', Value: '222222222222' },
        ],
        State: 'ACCEPTED',
      },
    },
  },
)

export const AcceptHandshakeRequestSchema = t.Object(
  { HandshakeId: t.Intersect([HandshakeIdSchema, t.Unknown()]) },
  { title: 'AcceptHandshakeRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const AWSOrganizationsNotInUseExceptionSchema = t.Unknown()

export const HandshakeConstraintViolationExceptionSchema = t.Unknown()

export const HandshakeNotFoundExceptionSchema = t.Unknown()

export const InvalidHandshakeTransitionExceptionSchema = t.Unknown()

export const HandshakeAlreadyInStateExceptionSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const ServiceExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const AccessDeniedForDependencyExceptionSchema = t.Unknown()

export const PolicyIdSchema = t.String({ pattern: '^p-[0-9a-zA-Z_]{8,128}$', maxLength: 130 })

export const PolicyTargetIdSchema = t.String({
  pattern: '^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$',
  maxLength: 100,
})

export const AttachPolicyRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    TargetId: t.Intersect([PolicyTargetIdSchema, t.Unknown()]),
  },
  { title: 'AttachPolicyRequest' },
)

export const ConstraintViolationExceptionSchema = t.Unknown()

export const DuplicatePolicyAttachmentExceptionSchema = t.Unknown()

export const PolicyNotFoundExceptionSchema = t.Unknown()

export const PolicyTypeNotEnabledExceptionSchema = t.Unknown()

export const TargetNotFoundExceptionSchema = t.Unknown()

export const UnsupportedAPIEndpointExceptionSchema = t.Unknown()

export const PolicyChangesInProgressExceptionSchema = t.Unknown()

export const CancelHandshakeResponseSchema = t.Object(
  { Handshake: t.Optional(t.Intersect([HandshakeSchema, t.Unknown()])) },
  {
    example: {
      Handshake: {
        Action: 'INVITE',
        Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
        ExpirationTimestamp: '20170228T1215Z',
        Id: 'h-examplehandshakeid111',
        Parties: [
          { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
          { Id: 'susan@example.com', Type: 'EMAIL' },
        ],
        RequestedTimestamp: '20170214T1215Z',
        Resources: [
          {
            Resources: [
              { Type: 'MASTER_EMAIL', Value: 'bill@example.com' },
              { Type: 'MASTER_NAME', Value: 'Master Account' },
              { Type: 'ORGANIZATION_FEATURE_SET', Value: 'CONSOLIDATED_BILLING' },
            ],
            Type: 'ORGANIZATION',
            Value: 'o-exampleorgid',
          },
          { Type: 'ACCOUNT', Value: '222222222222' },
          {
            Type: 'NOTES',
            Value: "This is a request for Susan's account to join Bob's organization.",
          },
        ],
        State: 'CANCELED',
      },
    },
  },
)

export const CancelHandshakeRequestSchema = t.Object(
  { HandshakeId: t.Intersect([HandshakeIdSchema, t.Unknown()]) },
  { title: 'CancelHandshakeRequest' },
)

export const AccountIdSchema = t.String({ pattern: '^\\d{12}$', maxLength: 12 })

export const CloseAccountRequestSchema = t.Object(
  { AccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  { title: 'CloseAccountRequest' },
)

export const AccountAlreadyClosedExceptionSchema = t.Unknown()

export const AccountNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const CreateAccountRequestIdSchema = t.String({
  pattern: '^car-[a-z0-9]{8,32}$',
  maxLength: 36,
})

export const CreateAccountNameSchema = t.String({
  pattern: '[\\u0020-\\u007E]+',
  minLength: 1,
  maxLength: 50,
})

export const CreateAccountStateSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const CreateAccountFailureReasonSchema = t.UnionEnum(
  [
    'ACCOUNT_LIMIT_EXCEEDED',
    'EMAIL_ALREADY_EXISTS',
    'INVALID_ADDRESS',
    'INVALID_EMAIL',
    'CONCURRENT_ACCOUNT_MODIFICATION',
    'INTERNAL_FAILURE',
    'GOVCLOUD_ACCOUNT_ALREADY_EXISTS',
    'MISSING_BUSINESS_VALIDATION',
    'FAILED_BUSINESS_VALIDATION',
    'PENDING_BUSINESS_VALIDATION',
    'INVALID_IDENTITY_FOR_BUSINESS_VALIDATION',
    'UNKNOWN_BUSINESS_VALIDATION',
    'MISSING_PAYMENT_INSTRUMENT',
    'INVALID_PAYMENT_INSTRUMENT',
    'UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED',
  ],
  { default: undefined },
)

export const CreateAccountStatusSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([CreateAccountRequestIdSchema, t.Unknown()])),
    AccountName: t.Optional(t.Intersect([CreateAccountNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CreateAccountStateSchema, t.Unknown()])),
    RequestedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    GovCloudAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([CreateAccountFailureReasonSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the status about a <a>CreateAccount</a> or <a>CreateGovCloudAccount</a> request to create an Amazon Web Services account or an Amazon Web Services GovCloud (US) account in an organization.',
  },
)

export const CreateAccountResponseSchema = t.Object(
  { CreateAccountStatus: t.Optional(t.Intersect([CreateAccountStatusSchema, t.Unknown()])) },
  {
    example: {
      CreateAccountStatus: { Id: 'car-examplecreateaccountrequestid111', State: 'IN_PROGRESS' },
    },
  },
)

export const EmailSchema = t.String({
  pattern: '[^\\s@]+@[^\\s@]+\\.[^\\s@]+',
  minLength: 6,
  maxLength: 64,
})

export const RoleNameSchema = t.String({ pattern: '[\\w+=,.@-]{1,64}', maxLength: 64 })

export const IAMUserAccessToBillingSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A custom key-value pair associated with a resource within your organization.</p> <p>You can attach tags to any of the following organization resources.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Organization root</p> </li> <li> <p>Policy</p> </li> </ul>',
  },
)

export const TagsSchema = t.Array(TagSchema)

export const CreateAccountRequestSchema = t.Object(
  {
    Email: t.Intersect([EmailSchema, t.Unknown()]),
    AccountName: t.Intersect([CreateAccountNameSchema, t.Unknown()]),
    RoleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    IamUserAccessToBilling: t.Optional(t.Intersect([IAMUserAccessToBillingSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateAccountRequest' },
)

export const FinalizingOrganizationExceptionSchema = t.Unknown()

export const CreateGovCloudAccountResponseSchema = t.Object({
  CreateAccountStatus: t.Optional(CreateAccountStatusSchema),
})

export const CreateGovCloudAccountRequestSchema = t.Object(
  {
    Email: t.Intersect([EmailSchema, t.Unknown()]),
    AccountName: t.Intersect([CreateAccountNameSchema, t.Unknown()]),
    RoleName: t.Optional(t.Intersect([RoleNameSchema, t.Unknown()])),
    IamUserAccessToBilling: t.Optional(t.Intersect([IAMUserAccessToBillingSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateGovCloudAccountRequest' },
)

export const OrganizationIdSchema = t.String({ pattern: '^o-[a-z0-9]{10,32}$' })

export const OrganizationArnSchema = t.String({
  pattern: '^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}',
})

export const OrganizationFeatureSetSchema = t.UnionEnum(['ALL', 'CONSOLIDATED_BILLING'], {
  default: undefined,
})

export const AccountArnSchema = t.String({
  pattern: '^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}',
})

export const PolicyTypeSchema = t.UnionEnum(
  ['SERVICE_CONTROL_POLICY', 'TAG_POLICY', 'BACKUP_POLICY', 'AISERVICES_OPT_OUT_POLICY'],
  { default: undefined },
)

export const PolicyTypeStatusSchema = t.UnionEnum(
  ['ENABLED', 'PENDING_ENABLE', 'PENDING_DISABLE'],
  { default: undefined },
)

export const PolicyTypeSummarySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PolicyTypeStatusSchema, t.Unknown()])),
  },
  {
    description: 'Contains information about a policy type and its status in the associated root.',
  },
)

export const PolicyTypesSchema = t.Array(PolicyTypeSummarySchema)

export const OrganizationSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([OrganizationArnSchema, t.Unknown()])),
    FeatureSet: t.Optional(t.Intersect([OrganizationFeatureSetSchema, t.Unknown()])),
    MasterAccountArn: t.Optional(t.Intersect([AccountArnSchema, t.Unknown()])),
    MasterAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    MasterAccountEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    AvailablePolicyTypes: t.Optional(t.Intersect([PolicyTypesSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about an organization. An organization is a collection of accounts that are centrally managed together using consolidated billing, organized hierarchically with organizational units (OUs), and controlled with policies .',
  },
)

export const CreateOrganizationResponseSchema = t.Object(
  { Organization: t.Optional(t.Intersect([OrganizationSchema, t.Unknown()])) },
  {
    example: {
      Organization: {
        Arn: 'arn:aws:organizations::111111111111:organization/o-exampleorgid',
        AvailablePolicyTypes: [],
        FeatureSet: 'CONSOLIDATED_BILLING',
        Id: 'o-exampleorgid',
        MasterAccountArn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/111111111111',
        MasterAccountEmail: 'bill@example.com',
        MasterAccountId: '111111111111',
      },
    },
  },
)

export const CreateOrganizationRequestSchema = t.Object(
  { FeatureSet: t.Optional(t.Intersect([OrganizationFeatureSetSchema, t.Unknown()])) },
  { title: 'CreateOrganizationRequest' },
)

export const AlreadyInOrganizationExceptionSchema = t.Unknown()

export const OrganizationalUnitIdSchema = t.String({
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  maxLength: 68,
})

export const OrganizationalUnitArnSchema = t.String({
  pattern:
    '^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}',
})

export const OrganizationalUnitNameSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 128,
})

export const OrganizationalUnitSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([OrganizationalUnitIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([OrganizationalUnitArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([OrganizationalUnitNameSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about an organizational unit (OU). An OU is a container of Amazon Web Services accounts within a root of an organization. Policies that are attached to an OU apply to all accounts contained in that OU and in any child OUs.',
  },
)

export const CreateOrganizationalUnitResponseSchema = t.Object(
  { OrganizationalUnit: t.Optional(t.Intersect([OrganizationalUnitSchema, t.Unknown()])) },
  {
    example: {
      OrganizationalUnit: {
        Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
        Id: 'ou-examplerootid111-exampleouid111',
        Name: 'AccountingOU',
      },
    },
  },
)

export const ParentIdSchema = t.String({
  pattern: '^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$',
  maxLength: 100,
})

export const CreateOrganizationalUnitRequestSchema = t.Object(
  {
    ParentId: t.Intersect([ParentIdSchema, t.Unknown()]),
    Name: t.Intersect([OrganizationalUnitNameSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateOrganizationalUnitRequest' },
)

export const DuplicateOrganizationalUnitExceptionSchema = t.Unknown()

export const ParentNotFoundExceptionSchema = t.Unknown()

export const PolicyArnSchema = t.String({
  pattern:
    '^(arn:aws:organizations::\\d{12}:policy\\/o-[a-z0-9]{10,32}\\/[0-9a-z_]+\\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{10,128})',
})

export const PolicyNameSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 128 })

export const PolicyDescriptionSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 512 })

export const AwsManagedPolicySchema = t.Boolean()

export const PolicySummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([PolicyIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([PolicyArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    AwsManaged: t.Optional(t.Intersect([AwsManagedPolicySchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a policy, but does not include the content. To see the content of a policy, see <a>DescribePolicy</a>.',
  },
)

export const PolicyContentSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 1000000,
})

export const PolicySchema = t.Object(
  {
    PolicySummary: t.Optional(t.Intersect([PolicySummarySchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([PolicyContentSchema, t.Unknown()])),
  },
  {
    description:
      'Contains rules to be applied to the affected accounts. Policies can be attached directly to accounts, or to roots and OUs to affect all accounts in those hierarchies.',
  },
)

export const CreatePolicyResponseSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  {
    example: {
      Policy: {
        Content: '{"Version":"2012-10-17","Statement":{"Effect":"Allow","Action":"s3:*"}}',
        PolicySummary: {
          Arn: 'arn:aws:organizations::111111111111:policy/o-exampleorgid/service_control_policy/p-examplepolicyid111',
          Description: 'Allows delegation of all S3 actions',
          Name: 'AllowAllS3Actions',
          Type: 'SERVICE_CONTROL_POLICY',
        },
      },
    },
  },
)

export const CreatePolicyRequestSchema = t.Object(
  {
    Content: t.Intersect([PolicyContentSchema, t.Unknown()]),
    Description: t.Intersect([PolicyDescriptionSchema, t.Unknown()]),
    Name: t.Intersect([PolicyNameSchema, t.Unknown()]),
    Type: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreatePolicyRequest' },
)

export const DuplicatePolicyExceptionSchema = t.Unknown()

export const MalformedPolicyDocumentExceptionSchema = t.Unknown()

export const PolicyTypeNotAvailableForOrganizationExceptionSchema = t.Unknown()

export const DeclineHandshakeResponseSchema = t.Object(
  { Handshake: t.Optional(t.Intersect([HandshakeSchema, t.Unknown()])) },
  {
    example: {
      Handshake: {
        Action: 'INVITE',
        Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
        ExpirationTimestamp: '2016-12-15T19:27:58Z',
        Id: 'h-examplehandshakeid111',
        Parties: [
          { Id: '222222222222', Type: 'ACCOUNT' },
          { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
        ],
        RequestedTimestamp: '2016-11-30T19:27:58Z',
        Resources: [
          {
            Resources: [
              { Type: 'MASTER_EMAIL', Value: 'bill@example.com' },
              { Type: 'MASTER_NAME', Value: 'Master Account' },
            ],
            Type: 'ORGANIZATION',
            Value: 'o-exampleorgid',
          },
          { Type: 'ACCOUNT', Value: '222222222222' },
          {
            Type: 'NOTES',
            Value: "This is an invitation to Susan's account to join the Bill's organization.",
          },
        ],
        State: 'DECLINED',
      },
    },
  },
)

export const DeclineHandshakeRequestSchema = t.Object(
  { HandshakeId: t.Intersect([HandshakeIdSchema, t.Unknown()]) },
  { title: 'DeclineHandshakeRequest' },
)

export const OrganizationNotEmptyExceptionSchema = t.Unknown()

export const DeleteOrganizationalUnitRequestSchema = t.Object(
  { OrganizationalUnitId: t.Intersect([OrganizationalUnitIdSchema, t.Unknown()]) },
  { title: 'DeleteOrganizationalUnitRequest' },
)

export const OrganizationalUnitNotEmptyExceptionSchema = t.Unknown()

export const OrganizationalUnitNotFoundExceptionSchema = t.Unknown()

export const DeletePolicyRequestSchema = t.Object(
  { PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]) },
  { title: 'DeletePolicyRequest' },
)

export const PolicyInUseExceptionSchema = t.Unknown()

export const ResourcePolicyNotFoundExceptionSchema = t.Unknown()

export const ServicePrincipalSchema = t.String({
  pattern: '[\\w+=,.@-]*',
  minLength: 1,
  maxLength: 128,
})

export const DeregisterDelegatedAdministratorRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    ServicePrincipal: t.Intersect([ServicePrincipalSchema, t.Unknown()]),
  },
  { title: 'DeregisterDelegatedAdministratorRequest' },
)

export const AccountNotRegisteredExceptionSchema = t.Unknown()

export const AccountNameSchema = t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 128 })

export const AccountStatusSchema = t.UnionEnum(['ACTIVE', 'SUSPENDED', 'PENDING_CLOSURE'], {
  default: undefined,
})

export const AccountJoinedMethodSchema = t.UnionEnum(['INVITED', 'CREATED'], { default: undefined })

export const AccountSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([AccountArnSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AccountNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AccountStatusSchema, t.Unknown()])),
    JoinedMethod: t.Optional(t.Intersect([AccountJoinedMethodSchema, t.Unknown()])),
    JoinedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about an Amazon Web Services account that is a member of an organization.',
  },
)

export const DescribeAccountResponseSchema = t.Object(
  { Account: t.Optional(t.Intersect([AccountSchema, t.Unknown()])) },
  {
    example: {
      Account: {
        Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/555555555555',
        Email: 'anika@example.com',
        Id: '555555555555',
        Name: 'Beta Account',
      },
    },
  },
)

export const DescribeAccountRequestSchema = t.Object(
  { AccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  { title: 'DescribeAccountRequest' },
)

export const DescribeCreateAccountStatusResponseSchema = t.Object(
  { CreateAccountStatus: t.Optional(t.Intersect([CreateAccountStatusSchema, t.Unknown()])) },
  {
    example: {
      CreateAccountStatus: {
        AccountId: '333333333333',
        Id: 'car-exampleaccountcreationrequestid',
        State: 'SUCCEEDED',
      },
    },
  },
)

export const DescribeCreateAccountStatusRequestSchema = t.Object(
  { CreateAccountRequestId: t.Intersect([CreateAccountRequestIdSchema, t.Unknown()]) },
  { title: 'DescribeCreateAccountStatusRequest' },
)

export const CreateAccountStatusNotFoundExceptionSchema = t.Unknown()

export const EffectivePolicyTypeSchema = t.UnionEnum(
  ['TAG_POLICY', 'BACKUP_POLICY', 'AISERVICES_OPT_OUT_POLICY'],
  { default: undefined },
)

export const EffectivePolicySchema = t.Object(
  {
    PolicyContent: t.Optional(t.Intersect([PolicyContentSchema, t.Unknown()])),
    LastUpdatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TargetId: t.Optional(t.Intersect([PolicyTargetIdSchema, t.Unknown()])),
    PolicyType: t.Optional(t.Intersect([EffectivePolicyTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains rules to be applied to the affected accounts. The effective policy is the aggregation of any policies the account inherits, plus any policy directly attached to the account.',
  },
)

export const DescribeEffectivePolicyResponseSchema = t.Object({
  EffectivePolicy: t.Optional(t.Intersect([EffectivePolicySchema, t.Unknown()])),
})

export const DescribeEffectivePolicyRequestSchema = t.Object(
  {
    PolicyType: t.Intersect([EffectivePolicyTypeSchema, t.Unknown()]),
    TargetId: t.Optional(t.Intersect([PolicyTargetIdSchema, t.Unknown()])),
  },
  { title: 'DescribeEffectivePolicyRequest' },
)

export const EffectivePolicyNotFoundExceptionSchema = t.Unknown()

export const DescribeHandshakeResponseSchema = t.Object(
  { Handshake: t.Optional(t.Intersect([HandshakeSchema, t.Unknown()])) },
  {
    example: {
      Handshake: {
        Action: 'INVITE',
        Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
        ExpirationTimestamp: '2016-11-30T17:24:58.046Z',
        Id: 'h-examplehandshakeid111',
        Parties: [
          { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
          { Id: '333333333333', Type: 'ACCOUNT' },
        ],
        RequestedTimestamp: '2016-11-30T17:24:58.046Z',
        Resources: [
          {
            Resources: [
              { Type: 'MASTER_EMAIL', Value: 'bill@example.com' },
              { Type: 'MASTER_NAME', Value: 'Master Account' },
            ],
            Type: 'ORGANIZATION',
            Value: 'o-exampleorgid',
          },
          { Type: 'ACCOUNT', Value: '333333333333' },
        ],
        State: 'OPEN',
      },
    },
  },
)

export const DescribeHandshakeRequestSchema = t.Object(
  { HandshakeId: t.Intersect([HandshakeIdSchema, t.Unknown()]) },
  { title: 'DescribeHandshakeRequest' },
)

export const DescribeOrganizationResponseSchema = t.Object(
  { Organization: t.Optional(t.Intersect([OrganizationSchema, t.Unknown()])) },
  {
    example: {
      Organization: {
        Arn: 'arn:aws:organizations::111111111111:organization/o-exampleorgid',
        AvailablePolicyTypes: [{ Status: 'ENABLED', Type: 'SERVICE_CONTROL_POLICY' }],
        FeatureSet: 'ALL',
        Id: 'o-exampleorgid',
        MasterAccountArn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/111111111111',
        MasterAccountEmail: 'bill@example.com',
      },
    },
  },
)

export const DescribeOrganizationalUnitResponseSchema = t.Object(
  { OrganizationalUnit: t.Optional(t.Intersect([OrganizationalUnitSchema, t.Unknown()])) },
  {
    example: {
      OrganizationalUnit: {
        Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
        Id: 'ou-examplerootid111-exampleouid111',
        Name: 'Accounting Group',
      },
    },
  },
)

export const DescribeOrganizationalUnitRequestSchema = t.Object(
  { OrganizationalUnitId: t.Intersect([OrganizationalUnitIdSchema, t.Unknown()]) },
  { title: 'DescribeOrganizationalUnitRequest' },
)

export const DescribePolicyResponseSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  {
    example: {
      Policy: {
        Content:
          '{\\n  \\"Version\\": \\"2012-10-17\\",\\n  \\"Statement\\": [\\n    {\\n      \\"Effect\\": \\"Allow\\",\\n      \\"Action\\": \\"*\\",\\n      \\"Resource\\": \\"*\\"\\n    }\\n  ]\\n}',
        PolicySummary: {
          Arn: 'arn:aws:organizations::111111111111:policy/o-exampleorgid/service_control_policy/p-examplepolicyid111',
          AwsManaged: false,
          Description: 'Enables admins to delegate S3 permissions',
          Id: 'p-examplepolicyid111',
          Name: 'AllowAllS3Actions',
          Type: 'SERVICE_CONTROL_POLICY',
        },
      },
    },
  },
)

export const DescribePolicyRequestSchema = t.Object(
  { PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]) },
  { title: 'DescribePolicyRequest' },
)

export const ResourcePolicyIdSchema = t.String({
  pattern: '^rp-[0-9a-zA-Z_]{4,128}$',
  maxLength: 131,
})

export const ResourcePolicyArnSchema = t.String({
  pattern:
    '^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}',
})

export const ResourcePolicySummarySchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ResourcePolicyIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ResourcePolicyArnSchema, t.Unknown()])),
  },
  { description: 'A structure that contains resource policy ID and Amazon Resource Name (ARN).' },
)

export const ResourcePolicyContentSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 40000,
})

export const ResourcePolicySchema = t.Object(
  {
    ResourcePolicySummary: t.Optional(t.Intersect([ResourcePolicySummarySchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([ResourcePolicyContentSchema, t.Unknown()])),
  },
  { description: 'A structure that contains details about a resource policy.' },
)

export const DescribeResourcePolicyResponseSchema = t.Object({
  ResourcePolicy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const DetachPolicyRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    TargetId: t.Intersect([PolicyTargetIdSchema, t.Unknown()]),
  },
  { title: 'DetachPolicyRequest' },
)

export const PolicyNotAttachedExceptionSchema = t.Unknown()

export const DisableAWSServiceAccessRequestSchema = t.Object(
  { ServicePrincipal: t.Intersect([ServicePrincipalSchema, t.Unknown()]) },
  { title: 'DisableAWSServiceAccessRequest' },
)

export const RootIdSchema = t.String({ pattern: '^r-[0-9a-z]{4,32}$', maxLength: 34 })

export const RootArnSchema = t.String({
  pattern: '^arn:aws:organizations::\\d{12}:root\\/o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}',
})

export const RootNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const RootSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([RootIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([RootArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([RootNameSchema, t.Unknown()])),
    PolicyTypes: t.Optional(t.Intersect([PolicyTypesSchema, t.Unknown()])),
  },
  {
    description:
      'Contains details about a root. A root is a top-level parent node in the hierarchy of an organization that can contain organizational units (OUs) and accounts. The root contains every Amazon Web Services account in the organization.',
  },
)

export const DisablePolicyTypeResponseSchema = t.Object(
  { Root: t.Optional(t.Intersect([RootSchema, t.Unknown()])) },
  {
    example: {
      Root: {
        Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
        Id: 'r-examplerootid111',
        Name: 'Root',
        PolicyTypes: [],
      },
    },
  },
)

export const DisablePolicyTypeRequestSchema = t.Object(
  {
    RootId: t.Intersect([RootIdSchema, t.Unknown()]),
    PolicyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
  },
  { title: 'DisablePolicyTypeRequest' },
)

export const RootNotFoundExceptionSchema = t.Unknown()

export const EnableAWSServiceAccessRequestSchema = t.Object(
  { ServicePrincipal: t.Intersect([ServicePrincipalSchema, t.Unknown()]) },
  { title: 'EnableAWSServiceAccessRequest' },
)

export const EnableAllFeaturesResponseSchema = t.Object(
  { Handshake: t.Optional(t.Intersect([HandshakeSchema, t.Unknown()])) },
  {
    example: {
      Handshake: {
        Action: 'ENABLE_ALL_FEATURES',
        Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/enable_all_features/h-examplehandshakeid111',
        ExpirationTimestamp: '2017-02-28T09:35:40.05Z',
        Id: 'h-examplehandshakeid111',
        Parties: [{ Id: 'o-exampleorgid', Type: 'ORGANIZATION' }],
        RequestedTimestamp: '2017-02-13T09:35:40.05Z',
        Resources: [{ Type: 'ORGANIZATION', Value: 'o-exampleorgid' }],
        State: 'REQUESTED',
      },
    },
  },
)

export const EnableAllFeaturesRequestSchema = t.Object({}, { title: 'EnableAllFeaturesRequest' })

export const EnablePolicyTypeResponseSchema = t.Object(
  { Root: t.Optional(t.Intersect([RootSchema, t.Unknown()])) },
  {
    example: {
      Root: {
        Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
        Id: 'r-examplerootid111',
        Name: 'Root',
        PolicyTypes: [{ Status: 'ENABLED', Type: 'SERVICE_CONTROL_POLICY' }],
      },
    },
  },
)

export const EnablePolicyTypeRequestSchema = t.Object(
  {
    RootId: t.Intersect([RootIdSchema, t.Unknown()]),
    PolicyType: t.Intersect([PolicyTypeSchema, t.Unknown()]),
  },
  { title: 'EnablePolicyTypeRequest' },
)

export const PolicyTypeAlreadyEnabledExceptionSchema = t.Unknown()

export const InviteAccountToOrganizationResponseSchema = t.Object(
  { Handshake: t.Optional(t.Intersect([HandshakeSchema, t.Unknown()])) },
  {
    example: {
      Handshake: {
        Action: 'INVITE',
        Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
        ExpirationTimestamp: '2017-02-16T09:36:05.02Z',
        Id: 'h-examplehandshakeid111',
        Parties: [
          { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
          { Id: 'juan@example.com', Type: 'EMAIL' },
        ],
        RequestedTimestamp: '2017-02-01T09:36:05.02Z',
        Resources: [
          {
            Resources: [
              { Type: 'MASTER_EMAIL', Value: 'bill@amazon.com' },
              { Type: 'MASTER_NAME', Value: 'Org Master Account' },
              { Type: 'ORGANIZATION_FEATURE_SET', Value: 'FULL' },
            ],
            Type: 'ORGANIZATION',
            Value: 'o-exampleorgid',
          },
          { Type: 'EMAIL', Value: 'juan@example.com' },
        ],
        State: 'OPEN',
      },
    },
  },
)

export const HandshakeNotesSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 1024 })

export const InviteAccountToOrganizationRequestSchema = t.Object(
  {
    Target: t.Intersect([HandshakePartySchema, t.Unknown()]),
    Notes: t.Optional(t.Intersect([HandshakeNotesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'InviteAccountToOrganizationRequest' },
)

export const AccountOwnerNotVerifiedExceptionSchema = t.Unknown()

export const DuplicateHandshakeExceptionSchema = t.Unknown()

export const MasterCannotLeaveOrganizationExceptionSchema = t.Unknown()

export const EnabledServicePrincipalSchema = t.Object(
  {
    ServicePrincipal: t.Optional(t.Intersect([ServicePrincipalSchema, t.Unknown()])),
    DateEnabled: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that contains details of a service principal that represents an Amazon Web Services service that is enabled to integrate with Organizations.',
  },
)

export const EnabledServicePrincipalsSchema = t.Array(EnabledServicePrincipalSchema)

export const NextTokenSchema = t.String({ pattern: '[\\s\\S]*', maxLength: 100000 })

export const ListAWSServiceAccessForOrganizationResponseSchema = t.Object({
  EnabledServicePrincipals: t.Optional(t.Intersect([EnabledServicePrincipalsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 20 })

export const ListAWSServiceAccessForOrganizationRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAWSServiceAccessForOrganizationRequest' },
)

export const AccountsSchema = t.Array(AccountSchema)

export const ListAccountsResponseSchema = t.Object(
  {
    Accounts: t.Optional(t.Intersect([AccountsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Accounts: [
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/111111111111',
          Email: 'bill@example.com',
          Id: '111111111111',
          JoinedMethod: 'INVITED',
          JoinedTimestamp: '20161215T193015Z',
          Name: 'Master Account',
          Status: 'ACTIVE',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/222222222222',
          Email: 'alice@example.com',
          Id: '222222222222',
          JoinedMethod: 'INVITED',
          JoinedTimestamp: '20161215T210221Z',
          Name: 'Developer Account',
          Status: 'ACTIVE',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/333333333333',
          Email: 'juan@example.com',
          Id: '333333333333',
          JoinedMethod: 'INVITED',
          JoinedTimestamp: '20161215T210347Z',
          Name: 'Test Account',
          Status: 'ACTIVE',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/444444444444',
          Email: 'anika@example.com',
          Id: '444444444444',
          JoinedMethod: 'INVITED',
          JoinedTimestamp: '20161215T210332Z',
          Name: 'Production Account',
          Status: 'ACTIVE',
        },
      ],
    },
  },
)

export const ListAccountsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAccountsRequest' },
)

export const ListAccountsForParentResponseSchema = t.Object(
  {
    Accounts: t.Optional(t.Intersect([AccountsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Accounts: [
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/333333333333',
          Email: 'juan@example.com',
          Id: '333333333333',
          JoinedMethod: 'INVITED',
          JoinedTimestamp: 1481835795.536,
          Name: 'Development Account',
          Status: 'ACTIVE',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/444444444444',
          Email: 'anika@example.com',
          Id: '444444444444',
          JoinedMethod: 'INVITED',
          JoinedTimestamp: 1481835812.143,
          Name: 'Test Account',
          Status: 'ACTIVE',
        },
      ],
    },
  },
)

export const ListAccountsForParentRequestSchema = t.Object(
  {
    ParentId: t.Intersect([ParentIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAccountsForParentRequest' },
)

export const ChildIdSchema = t.String({
  pattern: '^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$',
  maxLength: 100,
})

export const ChildTypeSchema = t.UnionEnum(['ACCOUNT', 'ORGANIZATIONAL_UNIT'], {
  default: undefined,
})

export const ChildSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ChildIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ChildTypeSchema, t.Unknown()])),
  },
  { description: 'Contains a list of child entities, either OUs or accounts.' },
)

export const ChildrenSchema = t.Array(ChildSchema)

export const ListChildrenResponseSchema = t.Object(
  {
    Children: t.Optional(t.Intersect([ChildrenSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Children: [
        { Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' },
        { Id: 'ou-examplerootid111-exampleouid222', Type: 'ORGANIZATIONAL_UNIT' },
      ],
    },
  },
)

export const ListChildrenRequestSchema = t.Object(
  {
    ParentId: t.Intersect([ParentIdSchema, t.Unknown()]),
    ChildType: t.Intersect([ChildTypeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListChildrenRequest' },
)

export const CreateAccountStatusesSchema = t.Array(CreateAccountStatusSchema)

export const ListCreateAccountStatusResponseSchema = t.Object(
  {
    CreateAccountStatuses: t.Optional(t.Intersect([CreateAccountStatusesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      CreateAccountStatuses: [
        {
          AccountName: 'Production Account',
          Id: 'car-exampleaccountcreationrequestid2',
          RequestedTimestamp: '2017-01-15T13:45:23.01Z',
          State: 'IN_PROGRESS',
        },
      ],
    },
  },
)

export const CreateAccountStatesSchema = t.Array(CreateAccountStateSchema)

export const ListCreateAccountStatusRequestSchema = t.Object(
  {
    States: t.Optional(t.Intersect([CreateAccountStatesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListCreateAccountStatusRequest' },
)

export const DelegatedAdministratorSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([AccountArnSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([AccountNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AccountStatusSchema, t.Unknown()])),
    JoinedMethod: t.Optional(t.Intersect([AccountJoinedMethodSchema, t.Unknown()])),
    JoinedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DelegationEnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about the delegated administrator.' },
)

export const DelegatedAdministratorsSchema = t.Array(DelegatedAdministratorSchema)

export const ListDelegatedAdministratorsResponseSchema = t.Object({
  DelegatedAdministrators: t.Optional(t.Intersect([DelegatedAdministratorsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDelegatedAdministratorsRequestSchema = t.Object(
  {
    ServicePrincipal: t.Optional(t.Intersect([ServicePrincipalSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDelegatedAdministratorsRequest' },
)

export const DelegatedServiceSchema = t.Object(
  {
    ServicePrincipal: t.Optional(t.Intersect([ServicePrincipalSchema, t.Unknown()])),
    DelegationEnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the Amazon Web Services service for which the account is a delegated administrator.',
  },
)

export const DelegatedServicesSchema = t.Array(DelegatedServiceSchema)

export const ListDelegatedServicesForAccountResponseSchema = t.Object({
  DelegatedServices: t.Optional(t.Intersect([DelegatedServicesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListDelegatedServicesForAccountRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDelegatedServicesForAccountRequest' },
)

export const HandshakesSchema = t.Array(HandshakeSchema)

export const ListHandshakesForAccountResponseSchema = t.Object(
  {
    Handshakes: t.Optional(t.Intersect([HandshakesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Handshakes: [
        {
          Action: 'INVITE',
          Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
          ExpirationTimestamp: '2017-01-28T14:35:23.3Z',
          Id: 'h-examplehandshakeid111',
          Parties: [
            { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
            { Id: 'juan@example.com', Type: 'EMAIL' },
          ],
          RequestedTimestamp: '2017-01-13T14:35:23.3Z',
          Resources: [
            {
              Resources: [
                { Type: 'MASTER_EMAIL', Value: 'bill@amazon.com' },
                { Type: 'MASTER_NAME', Value: 'Org Master Account' },
                { Type: 'ORGANIZATION_FEATURE_SET', Value: 'FULL' },
              ],
              Type: 'ORGANIZATION',
              Value: 'o-exampleorgid',
            },
            { Type: 'EMAIL', Value: 'juan@example.com' },
          ],
          State: 'OPEN',
        },
      ],
    },
  },
)

export const HandshakeFilterSchema = t.Object(
  {
    ActionType: t.Optional(t.Intersect([ActionTypeSchema, t.Unknown()])),
    ParentHandshakeId: t.Optional(t.Intersect([HandshakeIdSchema, t.Unknown()])),
  },
  {
    description: 'Specifies the criteria that are used to select the handshakes for the operation.',
  },
)

export const ListHandshakesForAccountRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([HandshakeFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListHandshakesForAccountRequest' },
)

export const ListHandshakesForOrganizationResponseSchema = t.Object(
  {
    Handshakes: t.Optional(t.Intersect([HandshakesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Handshakes: [
        {
          Action: 'INVITE',
          Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
          ExpirationTimestamp: '2017-01-28T14:35:23.3Z',
          Id: 'h-examplehandshakeid111',
          Parties: [
            { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
            { Id: 'juan@example.com', Type: 'EMAIL' },
          ],
          RequestedTimestamp: '2017-01-13T14:35:23.3Z',
          Resources: [
            {
              Resources: [
                { Type: 'MASTER_EMAIL', Value: 'bill@amazon.com' },
                { Type: 'MASTER_NAME', Value: 'Org Master Account' },
                { Type: 'ORGANIZATION_FEATURE_SET', Value: 'FULL' },
              ],
              Type: 'ORGANIZATION',
              Value: 'o-exampleorgid',
            },
            { Type: 'EMAIL', Value: 'juan@example.com' },
          ],
          State: 'OPEN',
        },
        {
          Action: 'INVITE',
          Arn: 'arn:aws:organizations::111111111111:handshake/o-exampleorgid/invite/h-examplehandshakeid111',
          ExpirationTimestamp: '2017-01-28T14:35:23.3Z',
          Id: 'h-examplehandshakeid222',
          Parties: [
            { Id: 'o-exampleorgid', Type: 'ORGANIZATION' },
            { Id: 'anika@example.com', Type: 'EMAIL' },
          ],
          RequestedTimestamp: '2017-01-13T14:35:23.3Z',
          Resources: [
            {
              Resources: [
                { Type: 'MASTER_EMAIL', Value: 'bill@example.com' },
                { Type: 'MASTER_NAME', Value: 'Master Account' },
              ],
              Type: 'ORGANIZATION',
              Value: 'o-exampleorgid',
            },
            { Type: 'EMAIL', Value: 'anika@example.com' },
            {
              Type: 'NOTES',
              Value: "This is an invitation to Anika's account to join Bill's organization.",
            },
          ],
          State: 'ACCEPTED',
        },
      ],
    },
  },
)

export const ListHandshakesForOrganizationRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([HandshakeFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListHandshakesForOrganizationRequest' },
)

export const OrganizationalUnitsSchema = t.Array(OrganizationalUnitSchema)

export const ListOrganizationalUnitsForParentResponseSchema = t.Object(
  {
    OrganizationalUnits: t.Optional(t.Intersect([OrganizationalUnitsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      OrganizationalUnits: [
        {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examlerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'Development',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examlerootid111-exampleouid222',
          Id: 'ou-examplerootid111-exampleouid222',
          Name: 'Production',
        },
      ],
    },
  },
)

export const ListOrganizationalUnitsForParentRequestSchema = t.Object(
  {
    ParentId: t.Intersect([ParentIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListOrganizationalUnitsForParentRequest' },
)

export const ParentTypeSchema = t.UnionEnum(['ROOT', 'ORGANIZATIONAL_UNIT'], { default: undefined })

export const ParentSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([ParentIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ParentTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about either a root or an organizational unit (OU) that can contain OUs or accounts in an organization.',
  },
)

export const ParentsSchema = t.Array(ParentSchema)

export const ListParentsResponseSchema = t.Object(
  {
    Parents: t.Optional(t.Intersect([ParentsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Parents: [{ Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' }],
    },
  },
)

export const ListParentsRequestSchema = t.Object(
  {
    ChildId: t.Intersect([ChildIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListParentsRequest' },
)

export const ChildNotFoundExceptionSchema = t.Unknown()

export const PoliciesSchema = t.Array(PolicySummarySchema)

export const ListPoliciesResponseSchema = t.Object(
  {
    Policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Policies: [
        {
          Arn: 'arn:aws:organizations::111111111111:policy/o-exampleorgid/service_control_policy/p-examplepolicyid111',
          AwsManaged: false,
          Description:
            'Enables account admins to delegate permissions for any S3 actions to users and roles in their accounts.',
          Id: 'p-examplepolicyid111',
          Name: 'AllowAllS3Actions',
          Type: 'SERVICE_CONTROL_POLICY',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:policy/o-exampleorgid/service_control_policy/p-examplepolicyid222',
          AwsManaged: false,
          Description:
            'Enables account admins to delegate permissions for any EC2 actions to users and roles in their accounts.',
          Id: 'p-examplepolicyid222',
          Name: 'AllowAllEC2Actions',
          Type: 'SERVICE_CONTROL_POLICY',
        },
        {
          Arn: 'arn:aws:organizations::aws:policy/service_control_policy/p-FullAWSAccess',
          AwsManaged: true,
          Description: 'Allows access to every operation',
          Id: 'p-FullAWSAccess',
          Name: 'FullAWSAccess',
          Type: 'SERVICE_CONTROL_POLICY',
        },
      ],
    },
  },
)

export const ListPoliciesRequestSchema = t.Object(
  {
    Filter: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPoliciesRequest' },
)

export const ListPoliciesForTargetResponseSchema = t.Object(
  {
    Policies: t.Optional(t.Intersect([PoliciesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Policies: [
        {
          Arn: 'arn:aws:organizations::111111111111:policy/o-exampleorgid/service_control_policy/p-examplepolicyid222',
          AwsManaged: false,
          Description:
            'Enables account admins to delegate permissions for any EC2 actions to users and roles in their accounts.',
          Id: 'p-examplepolicyid222',
          Name: 'AllowAllEC2Actions',
          Type: 'SERVICE_CONTROL_POLICY',
        },
      ],
    },
  },
)

export const ListPoliciesForTargetRequestSchema = t.Object(
  {
    TargetId: t.Intersect([PolicyTargetIdSchema, t.Unknown()]),
    Filter: t.Intersect([PolicyTypeSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListPoliciesForTargetRequest' },
)

export const RootsSchema = t.Array(RootSchema)

export const ListRootsResponseSchema = t.Object(
  {
    Roots: t.Optional(t.Intersect([RootsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Roots: [
        {
          Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
          Id: 'r-examplerootid111',
          Name: 'Root',
          PolicyTypes: [{ Status: 'ENABLED', Type: 'SERVICE_CONTROL_POLICY' }],
        },
      ],
    },
  },
)

export const ListRootsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListRootsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TaggableResourceIdSchema = t.String({
  pattern:
    '^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})$',
  maxLength: 130,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([TaggableResourceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const GenericArnSchema = t.String({ pattern: '^arn:aws:organizations::.+:.+' })

export const TargetNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const TargetTypeSchema = t.UnionEnum(['ACCOUNT', 'ORGANIZATIONAL_UNIT', 'ROOT'], {
  default: undefined,
})

export const PolicyTargetSummarySchema = t.Object(
  {
    TargetId: t.Optional(t.Intersect([PolicyTargetIdSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([GenericArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TargetNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TargetTypeSchema, t.Unknown()])),
  },
  {
    description: 'Contains information about a root, OU, or account that a policy is attached to.',
  },
)

export const PolicyTargetsSchema = t.Array(PolicyTargetSummarySchema)

export const ListTargetsForPolicyResponseSchema = t.Object(
  {
    Targets: t.Optional(t.Intersect([PolicyTargetsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Targets: [
        {
          Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
          Name: 'Root',
          TargetId: 'r-examplerootid111',
          Type: 'ROOT',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/333333333333;',
          Name: 'Developer Test Account',
          TargetId: '333333333333',
          Type: 'ACCOUNT',
        },
        {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Name: 'Accounting',
          TargetId: 'ou-examplerootid111-exampleouid111',
          Type: 'ORGANIZATIONAL_UNIT',
        },
      ],
    },
  },
)

export const ListTargetsForPolicyRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTargetsForPolicyRequest' },
)

export const MoveAccountRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    SourceParentId: t.Intersect([ParentIdSchema, t.Unknown()]),
    DestinationParentId: t.Intersect([ParentIdSchema, t.Unknown()]),
  },
  { title: 'MoveAccountRequest' },
)

export const SourceParentNotFoundExceptionSchema = t.Unknown()

export const DestinationParentNotFoundExceptionSchema = t.Unknown()

export const DuplicateAccountExceptionSchema = t.Unknown()

export const PutResourcePolicyResponseSchema = t.Object({
  ResourcePolicy: t.Optional(t.Intersect([ResourcePolicySchema, t.Unknown()])),
})

export const PutResourcePolicyRequestSchema = t.Object(
  {
    Content: t.Intersect([ResourcePolicyContentSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const RegisterDelegatedAdministratorRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    ServicePrincipal: t.Intersect([ServicePrincipalSchema, t.Unknown()]),
  },
  { title: 'RegisterDelegatedAdministratorRequest' },
)

export const AccountAlreadyRegisteredExceptionSchema = t.Unknown()

export const RemoveAccountFromOrganizationRequestSchema = t.Object(
  { AccountId: t.Intersect([AccountIdSchema, t.Unknown()]) },
  { title: 'RemoveAccountFromOrganizationRequest' },
)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([TaggableResourceIdSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([TaggableResourceIdSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateOrganizationalUnitResponseSchema = t.Object(
  { OrganizationalUnit: t.Optional(t.Intersect([OrganizationalUnitSchema, t.Unknown()])) },
  {
    example: {
      OrganizationalUnit: {
        Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
        Id: 'ou-examplerootid111-exampleouid111',
        Name: 'AccountingOU',
      },
    },
  },
)

export const UpdateOrganizationalUnitRequestSchema = t.Object(
  {
    OrganizationalUnitId: t.Intersect([OrganizationalUnitIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([OrganizationalUnitNameSchema, t.Unknown()])),
  },
  { title: 'UpdateOrganizationalUnitRequest' },
)

export const UpdatePolicyResponseSchema = t.Object(
  { Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])) },
  {
    example: {
      Policy: {
        Content:
          '{ \\"Version\\": \\"2012-10-17\\", \\"Statement\\": { \\"Effect\\": \\"Allow\\", \\"Action\\": \\"s3:*\\", \\"Resource\\": \\"*\\" } }',
        PolicySummary: {
          Arn: 'arn:aws:organizations::111111111111:policy/o-exampleorgid/service_control_policy/p-examplepolicyid111',
          AwsManaged: false,
          Description: 'This description replaces the original.',
          Id: 'p-examplepolicyid111',
          Name: 'Renamed-Policy',
          Type: 'SERVICE_CONTROL_POLICY',
        },
      },
    },
  },
)

export const UpdatePolicyRequestSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([PolicyNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([PolicyDescriptionSchema, t.Unknown()])),
    Content: t.Optional(t.Intersect([PolicyContentSchema, t.Unknown()])),
  },
  { title: 'UpdatePolicyRequest' },
)
