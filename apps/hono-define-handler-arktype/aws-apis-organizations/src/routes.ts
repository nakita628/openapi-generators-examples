import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const HandshakeIdSchema = type('string')
  .and(/^h-[0-9a-z]{8,32}$/)
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))

export type HandshakeId = typeof HandshakeIdSchema.infer

export const HandshakeArnSchema = type('string').and(
  /^arn:aws:organizations::\d{12}:handshake\/o-[a-z0-9]{10,32}\/[a-z_]{1,32}\/h-[0-9a-z]{8,32}/,
)

export type HandshakeArn = typeof HandshakeArnSchema.infer

export const HandshakePartyIdSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type HandshakePartyId = typeof HandshakePartyIdSchema.infer

export const HandshakePartyTypeSchema = type("'ACCOUNT' | 'ORGANIZATION' | 'EMAIL'")

export type HandshakePartyType = typeof HandshakePartyTypeSchema.infer

export const HandshakePartySchema = type({
  Id: type(HandshakePartyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) for the party.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
  Type: type(HandshakePartyTypeSchema).and(type('unknown').describe('The type of party.')),
}).describe('Identifies a participant in a handshake.')

export type HandshakeParty = typeof HandshakePartySchema.infer

export const HandshakePartiesSchema = type(HandshakePartySchema).array()

export type HandshakeParties = typeof HandshakePartiesSchema.infer

export const HandshakeStateSchema = type(
  "'REQUESTED' | 'OPEN' | 'CANCELED' | 'ACCEPTED' | 'DECLINED' | 'EXPIRED'",
)

export type HandshakeState = typeof HandshakeStateSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ActionTypeSchema = type(
  "'INVITE' | 'ENABLE_ALL_FEATURES' | 'APPROVE_ALL_FEATURES' | 'ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE'",
)

export type ActionType = typeof ActionTypeSchema.infer

export const HandshakeResourceValueSchema = type('string')

export type HandshakeResourceValue = typeof HandshakeResourceValueSchema.infer

export const HandshakeResourceTypeSchema = type(
  "'ACCOUNT' | 'ORGANIZATION' | 'ORGANIZATION_FEATURE_SET' | 'EMAIL' | 'MASTER_EMAIL' | 'MASTER_NAME' | 'NOTES' | 'PARENT_HANDSHAKE'",
)

export type HandshakeResourceType = typeof HandshakeResourceTypeSchema.infer

export const HandshakeResourcesSchema = scope({
  HandshakeResourceValueSchema: HandshakeResourceValueSchema,
  HandshakeResourceTypeSchema: HandshakeResourceTypeSchema,
  HandshakeResourcesSchema: 'HandshakeResourceSchema[]',
  HandshakeResourceSchema: [
    {
      'Value?': [
        'HandshakeResourceValueSchema',
        '&',
        [
          'unknown',
          '@',
          'The information that is passed to the other party in the handshake. The format of the value string must match the requirements of the specified type.',
        ],
      ],
      'Type?': [
        'HandshakeResourceTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The type of information being passed, specifying how the value is to be interpreted by the other party:</p> <ul> <li> <p> <code>ACCOUNT</code> - Specifies an Amazon Web Services account ID number.</p> </li> <li> <p> <code>ORGANIZATION</code> - Specifies an organization ID number.</p> </li> <li> <p> <code>EMAIL</code> - Specifies the email address that is associated with the account that receives the handshake. </p> </li> <li> <p> <code>OWNER_EMAIL</code> - Specifies the email address associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>OWNER_NAME</code> - Specifies the name associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>NOTES</code> - Additional text provided by the handshake initiator and intended for the recipient to read.</p> </li> </ul>',
        ],
      ],
      'Resources?': [
        'HandshakeResourcesSchema',
        '&',
        [
          'unknown',
          '@',
          'When needed, contains an additional array of <code>HandshakeResource</code> objects.',
        ],
      ],
    },
    '@',
    'Contains additional data that is needed to process a handshake.',
  ],
}).export().HandshakeResourcesSchema

export type HandshakeResources = typeof HandshakeResourcesSchema.infer

export const HandshakeResourceSchema = scope({
  HandshakeResourceValueSchema: HandshakeResourceValueSchema,
  HandshakeResourceTypeSchema: HandshakeResourceTypeSchema,
  HandshakeResourcesSchema: 'HandshakeResourceSchema[]',
  HandshakeResourceSchema: [
    {
      'Value?': [
        'HandshakeResourceValueSchema',
        '&',
        [
          'unknown',
          '@',
          'The information that is passed to the other party in the handshake. The format of the value string must match the requirements of the specified type.',
        ],
      ],
      'Type?': [
        'HandshakeResourceTypeSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The type of information being passed, specifying how the value is to be interpreted by the other party:</p> <ul> <li> <p> <code>ACCOUNT</code> - Specifies an Amazon Web Services account ID number.</p> </li> <li> <p> <code>ORGANIZATION</code> - Specifies an organization ID number.</p> </li> <li> <p> <code>EMAIL</code> - Specifies the email address that is associated with the account that receives the handshake. </p> </li> <li> <p> <code>OWNER_EMAIL</code> - Specifies the email address associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>OWNER_NAME</code> - Specifies the name associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>NOTES</code> - Additional text provided by the handshake initiator and intended for the recipient to read.</p> </li> </ul>',
        ],
      ],
      'Resources?': [
        'HandshakeResourcesSchema',
        '&',
        [
          'unknown',
          '@',
          'When needed, contains an additional array of <code>HandshakeResource</code> objects.',
        ],
      ],
    },
    '@',
    'Contains additional data that is needed to process a handshake.',
  ],
}).export().HandshakeResourceSchema

export type HandshakeResource = typeof HandshakeResourceSchema.infer

export const HandshakeSchema = type({
  'Id?': type(HandshakeIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of a handshake. The originating account creates the ID when it initiates the handshake.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
  'Arn?': type(HandshakeArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of a handshake.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'Parties?': type(HandshakePartiesSchema).and(
    type('unknown').describe(
      'Information about the two accounts that are participating in the handshake.',
    ),
  ),
  'State?': type(HandshakeStateSchema).and(
    type('unknown').describe(
      '<p>The current state of the handshake. Use the state to trace the flow of the handshake through the process from its creation to its acceptance. The meaning of each of the valid values is as follows:</p> <ul> <li> <p> <b>REQUESTED</b>: This handshake was sent to multiple recipients (applicable to only some handshake types) and not all recipients have responded yet. The request stays in this state until all recipients respond.</p> </li> <li> <p> <b>OPEN</b>: This handshake was sent to multiple recipients (applicable to only some policy types) and all recipients have responded, allowing the originator to complete the handshake action.</p> </li> <li> <p> <b>CANCELED</b>: This handshake is no longer active because it was canceled by the originating account.</p> </li> <li> <p> <b>ACCEPTED</b>: This handshake is complete because it has been accepted by the recipient.</p> </li> <li> <p> <b>DECLINED</b>: This handshake is no longer active because it was declined by the recipient account.</p> </li> <li> <p> <b>EXPIRED</b>: This handshake is no longer active because the originator did not receive a response of any kind from the recipient before the expiration time (15 days).</p> </li> </ul>',
    ),
  ),
  'RequestedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the handshake request was made.'),
  ),
  'ExpirationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the handshake expires. If the recipient of the handshake request fails to respond before the specified date and time, the handshake becomes inactive and is no longer valid.',
    ),
  ),
  'Action?': type(ActionTypeSchema).and(
    type('unknown').describe(
      "<p>The type of handshake, indicating what action occurs when the recipient accepts the handshake. The following handshake types are supported:</p> <ul> <li> <p> <b>INVITE</b>: This type of handshake represents a request to join an organization. It is always sent from the management account to only non-member accounts.</p> </li> <li> <p> <b>ENABLE_ALL_FEATURES</b>: This type of handshake represents a request to enable all features in an organization. It is always sent from the management account to only <i>invited</i> member accounts. Created accounts do not receive this because those accounts were created by the organization's management account and approval is inferred.</p> </li> <li> <p> <b>APPROVE_ALL_FEATURES</b>: This type of handshake is sent from the Organizations service when all member accounts have approved the <code>ENABLE_ALL_FEATURES</code> invitation. It is sent only to the management account and signals the master that it can finalize the process to enable all features.</p> </li> </ul>",
    ),
  ),
  'Resources?': type(HandshakeResourcesSchema).and(
    type('unknown').describe('Additional information that is needed to process the handshake.'),
  ),
}).describe(
  '<p>Contains information that must be exchanged to securely establish a relationship between two accounts (an <i>originator</i> and a <i>recipient</i>). For example, when a management account (the originator) invites another account (the recipient) to join its organization, the two accounts exchange information as a series of handshake requests and responses.</p> <p> <b>Note:</b> Handshakes that are <code>CANCELED</code>, <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>EXPIRED</code> show up in lists for only 30 days after entering that state After that they are deleted.</p>',
)

export type Handshake = typeof HandshakeSchema.infer

export const AcceptHandshakeResponseSchema = type({
  'Handshake?': type(HandshakeSchema).and(
    type('unknown').describe('A structure that contains details about the accepted handshake.'),
  ),
})

export type AcceptHandshakeResponse = typeof AcceptHandshakeResponseSchema.infer

export const AcceptHandshakeRequestSchema = type({
  HandshakeId: type(HandshakeIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the handshake that you want to accept.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
})

export type AcceptHandshakeRequest = typeof AcceptHandshakeRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const AWSOrganizationsNotInUseExceptionSchema = type('unknown')

export type AWSOrganizationsNotInUseException = typeof AWSOrganizationsNotInUseExceptionSchema.infer

export const HandshakeConstraintViolationExceptionSchema = type('unknown')

export type HandshakeConstraintViolationException =
  typeof HandshakeConstraintViolationExceptionSchema.infer

export const HandshakeNotFoundExceptionSchema = type('unknown')

export type HandshakeNotFoundException = typeof HandshakeNotFoundExceptionSchema.infer

export const InvalidHandshakeTransitionExceptionSchema = type('unknown')

export type InvalidHandshakeTransitionException =
  typeof InvalidHandshakeTransitionExceptionSchema.infer

export const HandshakeAlreadyInStateExceptionSchema = type('unknown')

export type HandshakeAlreadyInStateException = typeof HandshakeAlreadyInStateExceptionSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const ServiceExceptionSchema = type('unknown')

export type ServiceException = typeof ServiceExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const AccessDeniedForDependencyExceptionSchema = type('unknown')

export type AccessDeniedForDependencyException =
  typeof AccessDeniedForDependencyExceptionSchema.infer

export const PolicyIdSchema = type('string')
  .and(/^p-[0-9a-zA-Z_]{8,128}$/)
  .narrow((data, ctx) => [...data].length <= 130 || ctx.mustBe('at most 130 characters'))

export type PolicyId = typeof PolicyIdSchema.infer

export const PolicyTargetIdSchema = type('string')
  .and(/^(r-[0-9a-z]{4,32})|(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PolicyTargetId = typeof PolicyTargetIdSchema.infer

export const AttachPolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy that you want to attach to the target. You can get the ID for the policy by calling the <a>ListPolicies</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
  TargetId: type(PolicyTargetIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root, OU, or account that you want to attach the policy to. You can get the ID by calling the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
})

export type AttachPolicyRequest = typeof AttachPolicyRequestSchema.infer

export const ConstraintViolationExceptionSchema = type('unknown')

export type ConstraintViolationException = typeof ConstraintViolationExceptionSchema.infer

export const DuplicatePolicyAttachmentExceptionSchema = type('unknown')

export type DuplicatePolicyAttachmentException =
  typeof DuplicatePolicyAttachmentExceptionSchema.infer

export const PolicyNotFoundExceptionSchema = type('unknown')

export type PolicyNotFoundException = typeof PolicyNotFoundExceptionSchema.infer

export const PolicyTypeNotEnabledExceptionSchema = type('unknown')

export type PolicyTypeNotEnabledException = typeof PolicyTypeNotEnabledExceptionSchema.infer

export const TargetNotFoundExceptionSchema = type('unknown')

export type TargetNotFoundException = typeof TargetNotFoundExceptionSchema.infer

export const UnsupportedAPIEndpointExceptionSchema = type('unknown')

export type UnsupportedAPIEndpointException = typeof UnsupportedAPIEndpointExceptionSchema.infer

export const PolicyChangesInProgressExceptionSchema = type('unknown')

export type PolicyChangesInProgressException = typeof PolicyChangesInProgressExceptionSchema.infer

export const CancelHandshakeResponseSchema = type({
  'Handshake?': type(HandshakeSchema).and(
    type('unknown').describe(
      'A structure that contains details about the handshake that you canceled.',
    ),
  ),
})

export type CancelHandshakeResponse = typeof CancelHandshakeResponseSchema.infer

export const CancelHandshakeRequestSchema = type({
  HandshakeId: type(HandshakeIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the handshake that you want to cancel. You can get the ID from the <a>ListHandshakesForOrganization</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
})

export type CancelHandshakeRequest = typeof CancelHandshakeRequestSchema.infer

export const AccountIdSchema = type('string')
  .and(/^\d{12}$/)
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const CloseAccountRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'Retrieves the Amazon Web Services account Id for the current <code>CloseAccount</code> API request. ',
    ),
  ),
})

export type CloseAccountRequest = typeof CloseAccountRequestSchema.infer

export const AccountAlreadyClosedExceptionSchema = type('unknown')

export type AccountAlreadyClosedException = typeof AccountAlreadyClosedExceptionSchema.infer

export const AccountNotFoundExceptionSchema = type('unknown')

export type AccountNotFoundException = typeof AccountNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const CreateAccountRequestIdSchema = type('string')
  .and(/^car-[a-z0-9]{8,32}$/)
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type CreateAccountRequestId = typeof CreateAccountRequestIdSchema.infer

export const CreateAccountNameSchema = type('string')
  .and(/[\u0020-\u007E]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type CreateAccountName = typeof CreateAccountNameSchema.infer

export const CreateAccountStateSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'")

export type CreateAccountState = typeof CreateAccountStateSchema.infer

export const CreateAccountFailureReasonSchema = type(
  "'ACCOUNT_LIMIT_EXCEEDED' | 'EMAIL_ALREADY_EXISTS' | 'INVALID_ADDRESS' | 'INVALID_EMAIL' | 'CONCURRENT_ACCOUNT_MODIFICATION' | 'INTERNAL_FAILURE' | 'GOVCLOUD_ACCOUNT_ALREADY_EXISTS' | 'MISSING_BUSINESS_VALIDATION' | 'FAILED_BUSINESS_VALIDATION' | 'PENDING_BUSINESS_VALIDATION' | 'INVALID_IDENTITY_FOR_BUSINESS_VALIDATION' | 'UNKNOWN_BUSINESS_VALIDATION' | 'MISSING_PAYMENT_INSTRUMENT' | 'INVALID_PAYMENT_INSTRUMENT' | 'UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED'",
)

export type CreateAccountFailureReason = typeof CreateAccountFailureReasonSchema.infer

export const CreateAccountStatusSchema = type({
  'Id?': type(CreateAccountRequestIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) that references this request. You get this value from the response of the initial <a>CreateAccount</a> request to create the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
  'AccountName?': type(CreateAccountNameSchema).and(
    type('unknown').describe('The account name given to the account when it was created.'),
  ),
  'State?': type(CreateAccountStateSchema).and(
    type('unknown').describe(
      'The status of the asynchronous request to create an Amazon Web Services account.',
    ),
  ),
  'RequestedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the request was made for the account creation.',
    ),
  ),
  'CompletedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the account was created and the request completed.',
    ),
  ),
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>If the account was created successfully, the unique identifier (ID) of the new account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
    ),
  ),
  'GovCloudAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'If the account was created successfully, the unique identifier (ID) of the new account in the Amazon Web Services GovCloud (US) Region.',
    ),
  ),
  'FailureReason?': type(CreateAccountFailureReasonSchema).and(
    type('unknown').describe(
      "<p>If the request failed, a description of the reason for the failure.</p> <ul> <li> <p>ACCOUNT_LIMIT_EXCEEDED: The account couldn't be created because you reached the limit on the number of accounts in your organization.</p> </li> <li> <p>CONCURRENT_ACCOUNT_MODIFICATION: You already submitted a request with the same information.</p> </li> <li> <p>EMAIL_ALREADY_EXISTS: The account could not be created because another Amazon Web Services account with that email address already exists.</p> </li> <li> <p>FAILED_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization failed to receive business license validation.</p> </li> <li> <p>GOVCLOUD_ACCOUNT_ALREADY_EXISTS: The account in the Amazon Web Services GovCloud (US) Region could not be created because this Region already includes an account with that email address.</p> </li> <li> <p>IDENTITY_INVALID_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization can't complete business license validation because it doesn't have valid identity data.</p> </li> <li> <p>INVALID_ADDRESS: The account could not be created because the address you provided is not valid.</p> </li> <li> <p>INVALID_EMAIL: The account could not be created because the email address you provided is not valid.</p> </li> <li> <p>INVALID_PAYMENT_INSTRUMENT: The Amazon Web Services account that owns your organization does not have a supported payment method associated with the account. Amazon Web Services does not support cards issued by financial institutions in Russia or Belarus. For more information, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-general.html\">Managing your Amazon Web Services payments</a>.</p> </li> <li> <p>INTERNAL_FAILURE: The account could not be created because of an internal failure. Try again later. If the problem persists, contact Amazon Web Services Customer Support.</p> </li> <li> <p>MISSING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has not received Business Validation.</p> </li> <li> <p> MISSING_PAYMENT_INSTRUMENT: You must configure the management account with a valid payment method, such as a credit card.</p> </li> <li> <p>PENDING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization is still in the process of completing business license validation.</p> </li> <li> <p>UNKNOWN_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has an unknown issue with business license validation.</p> </li> </ul>",
    ),
  ),
}).describe(
  'Contains the status about a <a>CreateAccount</a> or <a>CreateGovCloudAccount</a> request to create an Amazon Web Services account or an Amazon Web Services GovCloud (US) account in an organization.',
)

export type CreateAccountStatus = typeof CreateAccountStatusSchema.infer

export const CreateAccountResponseSchema = type({
  'CreateAccountStatus?': type(CreateAccountStatusSchema).and(
    type('unknown').describe(
      'A structure that contains details about the request to create an account. This response structure might not be fully populated when you first receive it because account creation is an asynchronous process. You can pass the returned <code>CreateAccountStatus</code> ID as a parameter to <a>DescribeCreateAccountStatus</a> to get status about the progress of the request at later times. You can also check the CloudTrail log for the <code>CreateAccountResult</code> event. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_monitoring.html">Monitoring the Activity in Your Organization</a> in the <i>Organizations User Guide</i>.',
    ),
  ),
})

export type CreateAccountResponse = typeof CreateAccountResponseSchema.infer

export const EmailSchema = type('string')
  .and(/[^\s@]+@[^\s@]+\.[^\s@]+/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Email = typeof EmailSchema.infer

export const RoleNameSchema = type('string')
  .and(/[\w+=,.@-]{1,64}/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RoleName = typeof RoleNameSchema.infer

export const IAMUserAccessToBillingSchema = type("'ALLOW' | 'DENY'")

export type IAMUserAccessToBilling = typeof IAMUserAccessToBillingSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key identifier, or name, of the tag.')),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
    ),
  ),
}).describe(
  '<p>A custom key-value pair associated with a resource within your organization.</p> <p>You can attach tags to any of the following organization resources.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Organization root</p> </li> <li> <p>Policy</p> </li> </ul>',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array()

export type Tags = typeof TagsSchema.infer

export const CreateAccountRequestSchema = type({
  Email: type(EmailSchema).and(
    type('unknown').describe(
      "<p>The email address of the owner to assign to the new member account. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address.</p>",
    ),
  ),
  AccountName: type(CreateAccountNameSchema).and(
    type('unknown').describe('The friendly name of the member account.'),
  ),
  'RoleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      '<p>The name of an IAM role that Organizations automatically preconfigures in the new member account. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> </p> </li> <li> <p>Steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide</i> </p> </li> </ul> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
    ),
  ),
  'IamUserAccessToBilling?': type(IAMUserAccessToBillingSchema).and(
    type('unknown').describe(
      '<p>If set to <code>ALLOW</code>, the new account enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>.</p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the newly created account. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
    ),
  ),
})

export type CreateAccountRequest = typeof CreateAccountRequestSchema.infer

export const FinalizingOrganizationExceptionSchema = type('unknown')

export type FinalizingOrganizationException = typeof FinalizingOrganizationExceptionSchema.infer

export const CreateGovCloudAccountResponseSchema = type({
  'CreateAccountStatus?': CreateAccountStatusSchema,
})

export type CreateGovCloudAccountResponse = typeof CreateGovCloudAccountResponseSchema.infer

export const CreateGovCloudAccountRequestSchema = type({
  Email: type(EmailSchema).and(
    type('unknown').describe(
      "<p>Specifies the email address of the owner to assign to the new member account in the commercial Region. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address. Like all request parameters for <code>CreateGovCloudAccount</code>, the request for the email address for the Amazon Web Services GovCloud (US) account originates from the commercial Region, not from the Amazon Web Services GovCloud (US) Region.</p>",
    ),
  ),
  AccountName: type(CreateAccountNameSchema).and(
    type('unknown').describe(
      "<p>The friendly name of the member account. </p> <p>The account name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.) You can't separate characters with a dash (–).</p>",
    ),
  ),
  'RoleName?': type(RoleNameSchema).and(
    type('unknown').describe(
      '<p>(Optional)</p> <p>The name of an IAM role that Organizations automatically preconfigures in the new member accounts in both the Amazon Web Services GovCloud (US) Region and in the commercial Region. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> and steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide.</i> </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
    ),
  ),
  'IamUserAccessToBilling?': type(IAMUserAccessToBillingSchema).and(
    type('unknown').describe(
      '<p>If set to <code>ALLOW</code>, the new linked account in the commercial Region enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide.</i> </p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the newly created account. These tags are attached to the commercial account associated with the GovCloud account, and not to the GovCloud account itself. To add tags to the actual GovCloud account, call the <a>TagResource</a> operation in the GovCloud region after the new GovCloud account exists.</p> <p>For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
    ),
  ),
})

export type CreateGovCloudAccountRequest = typeof CreateGovCloudAccountRequestSchema.infer

export const OrganizationIdSchema = type('string').and(/^o-[a-z0-9]{10,32}$/)

export type OrganizationId = typeof OrganizationIdSchema.infer

export const OrganizationArnSchema = type('string').and(
  /^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32}/,
)

export type OrganizationArn = typeof OrganizationArnSchema.infer

export const OrganizationFeatureSetSchema = type("'ALL' | 'CONSOLIDATED_BILLING'")

export type OrganizationFeatureSet = typeof OrganizationFeatureSetSchema.infer

export const AccountArnSchema = type('string').and(
  /^arn:aws:organizations::\d{12}:account\/o-[a-z0-9]{10,32}\/\d{12}/,
)

export type AccountArn = typeof AccountArnSchema.infer

export const PolicyTypeSchema = type(
  "'SERVICE_CONTROL_POLICY' | 'TAG_POLICY' | 'BACKUP_POLICY' | 'AISERVICES_OPT_OUT_POLICY'",
)

export type PolicyType = typeof PolicyTypeSchema.infer

export const PolicyTypeStatusSchema = type("'ENABLED' | 'PENDING_ENABLE' | 'PENDING_DISABLE'")

export type PolicyTypeStatus = typeof PolicyTypeStatusSchema.infer

export const PolicyTypeSummarySchema = type({
  'Type?': type(PolicyTypeSchema).and(type('unknown').describe('The name of the policy type.')),
  'Status?': type(PolicyTypeStatusSchema).and(
    type('unknown').describe(
      'The status of the policy type as it relates to the associated root. To attach a policy of the specified type to a root or to an OU or account in that root, it must be available in the organization and enabled for that root.',
    ),
  ),
}).describe('Contains information about a policy type and its status in the associated root.')

export type PolicyTypeSummary = typeof PolicyTypeSummarySchema.infer

export const PolicyTypesSchema = type(PolicyTypeSummarySchema).array()

export type PolicyTypes = typeof PolicyTypesSchema.infer

export const OrganizationSchema = type({
  'Id?': type(OrganizationIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organization ID string requires "o-" followed by from 10 to 32 lowercase letters or digits.</p>',
    ),
  ),
  'Arn?': type(OrganizationArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'FeatureSet?': type(OrganizationFeatureSetSchema).and(
    type('unknown').describe(
      'Specifies the functionality that currently is available to the organization. If set to "ALL", then all features are enabled and policies can be applied to accounts in the organization. If set to "CONSOLIDATED_BILLING", then only consolidated billing functionality is available. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">Enabling All Features in Your Organization</a> in the <i>Organizations User Guide</i>.',
    ),
  ),
  'MasterAccountArn?': type(AccountArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the account that is designated as the management account for the organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'MasterAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the management account of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
    ),
  ),
  'MasterAccountEmail?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address that is associated with the Amazon Web Services account that is designated as the management account for the organization.',
    ),
  ),
  'AvailablePolicyTypes?': type(PolicyTypesSchema).and(
    type('unknown').describe(
      "<important> <p>Do not use. This field is deprecated and doesn't provide complete information about the policies in your organization.</p> </important> <p>To determine the policies that are enabled and available for use in your organization, use the <a>ListRoots</a> operation instead.</p>",
    ),
  ),
}).describe(
  'Contains details about an organization. An organization is a collection of accounts that are centrally managed together using consolidated billing, organized hierarchically with organizational units (OUs), and controlled with policies .',
)

export type Organization = typeof OrganizationSchema.infer

export const CreateOrganizationResponseSchema = type({
  'Organization?': type(OrganizationSchema).and(
    type('unknown').describe(
      'A structure that contains details about the newly created organization.',
    ),
  ),
})

export type CreateOrganizationResponse = typeof CreateOrganizationResponseSchema.infer

export const CreateOrganizationRequestSchema = type({
  'FeatureSet?': type(OrganizationFeatureSetSchema).and(
    type('unknown').describe(
      '<p>Specifies the feature set supported by the new organization. Each feature set supports different levels of functionality.</p> <ul> <li> <p> <code>CONSOLIDATED_BILLING</code>: All member accounts have their bills consolidated to and paid by the management account. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-cb-only">Consolidated billing</a> in the <i>Organizations User Guide.</i> </p> <p> The consolidated billing feature subset isn\'t available for organizations in the Amazon Web Services GovCloud (US) Region.</p> </li> <li> <p> <code>ALL</code>: In addition to all the features supported by the consolidated billing feature set, the management account can also apply any policy type to any member account in the organization. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-all">All features</a> in the <i>Organizations User Guide.</i> </p> </li> </ul>',
    ),
  ),
})

export type CreateOrganizationRequest = typeof CreateOrganizationRequestSchema.infer

export const AlreadyInOrganizationExceptionSchema = type('unknown')

export type AlreadyInOrganizationException = typeof AlreadyInOrganizationExceptionSchema.infer

export const OrganizationalUnitIdSchema = type('string')
  .and(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))

export type OrganizationalUnitId = typeof OrganizationalUnitIdSchema.infer

export const OrganizationalUnitArnSchema = type('string').and(
  /^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}/,
)

export type OrganizationalUnitArn = typeof OrganizationalUnitArnSchema.infer

export const OrganizationalUnitNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OrganizationalUnitName = typeof OrganizationalUnitNameSchema.infer

export const OrganizationalUnitSchema = type({
  'Id?': type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) associated with this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
    ),
  ),
  'Arn?': type(OrganizationalUnitArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of this OU.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'Name?': type(OrganizationalUnitNameSchema).and(
    type('unknown').describe(
      '<p>The friendly name of this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
}).describe(
  'Contains details about an organizational unit (OU). An OU is a container of Amazon Web Services accounts within a root of an organization. Policies that are attached to an OU apply to all accounts contained in that OU and in any child OUs.',
)

export type OrganizationalUnit = typeof OrganizationalUnitSchema.infer

export const CreateOrganizationalUnitResponseSchema = type({
  'OrganizationalUnit?': type(OrganizationalUnitSchema).and(
    type('unknown').describe('A structure that contains details about the newly created OU.'),
  ),
})

export type CreateOrganizationalUnitResponse = typeof CreateOrganizationalUnitResponseSchema.infer

export const ParentIdSchema = type('string')
  .and(/^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ParentId = typeof ParentIdSchema.infer

export const CreateOrganizationalUnitRequestSchema = type({
  ParentId: type(ParentIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the parent root or OU that you want to create the new OU in.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  Name: type(OrganizationalUnitNameSchema).and(
    type('unknown').describe('The friendly name to assign to the new OU.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the newly created OU. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an OU, then the entire request fails and the OU is not created.</p> </note>',
    ),
  ),
})

export type CreateOrganizationalUnitRequest = typeof CreateOrganizationalUnitRequestSchema.infer

export const DuplicateOrganizationalUnitExceptionSchema = type('unknown')

export type DuplicateOrganizationalUnitException =
  typeof DuplicateOrganizationalUnitExceptionSchema.infer

export const ParentNotFoundExceptionSchema = type('unknown')

export type ParentNotFoundException = typeof ParentNotFoundExceptionSchema.infer

export const PolicyArnSchema = type('string').and(
  /^(arn:aws:organizations::\d{12}:policy\/o-[a-z0-9]{10,32}\/[0-9a-z_]+\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\/[0-9a-z_]+\/p-[0-9a-zA-Z_]{10,128})/,
)

export type PolicyArn = typeof PolicyArnSchema.infer

export const PolicyNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PolicyName = typeof PolicyNameSchema.infer

export const PolicyDescriptionSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PolicyDescription = typeof PolicyDescriptionSchema.infer

export const AwsManagedPolicySchema = type('boolean')

export type AwsManagedPolicy = typeof AwsManagedPolicySchema.infer

export const PolicySummarySchema = type({
  'Id?': type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
  'Arn?': type(PolicyArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the policy.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'Name?': type(PolicyNameSchema).and(
    type('unknown').describe(
      '<p>The friendly name of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('The description of the policy.'),
  ),
  'Type?': type(PolicyTypeSchema).and(type('unknown').describe('The type of policy.')),
  'AwsManaged?': type(AwsManagedPolicySchema).and(
    type('unknown').describe(
      'A boolean value that indicates whether the specified policy is an Amazon Web Services managed policy. If true, then you can attach the policy to roots, OUs, or accounts, but you cannot edit it.',
    ),
  ),
}).describe(
  'Contains information about a policy, but does not include the content. To see the content of a policy, see <a>DescribePolicy</a>.',
)

export type PolicySummary = typeof PolicySummarySchema.infer

export const PolicyContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'))

export type PolicyContent = typeof PolicyContentSchema.infer

export const PolicySchema = type({
  'PolicySummary?': type(PolicySummarySchema).and(
    type('unknown').describe('A structure that contains additional details about the policy.'),
  ),
  'Content?': type(PolicyContentSchema).and(
    type('unknown').describe('The text content of the policy.'),
  ),
}).describe(
  'Contains rules to be applied to the affected accounts. Policies can be attached directly to accounts, or to roots and OUs to affect all accounts in those hierarchies.',
)

export type Policy = typeof PolicySchema.infer

export const CreatePolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('A structure that contains details about the newly created policy.'),
  ),
})

export type CreatePolicyResponse = typeof CreatePolicyResponseSchema.infer

export const CreatePolicyRequestSchema = type({
  Content: type(PolicyContentSchema).and(
    type('unknown').describe(
      'The policy text content to add to the new policy. The text that you supply must adhere to the rules of the policy type you specify in the <code>Type</code> parameter.',
    ),
  ),
  Description: type(PolicyDescriptionSchema).and(
    type('unknown').describe('An optional description to assign to the policy.'),
  ),
  Name: type(PolicyNameSchema).and(
    type('unknown').describe(
      '<p>The friendly name to assign to the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
  Type: type(PolicyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of policy to create. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the newly created policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for a policy, then the entire request fails and the policy is not created.</p> </note>',
    ),
  ),
})

export type CreatePolicyRequest = typeof CreatePolicyRequestSchema.infer

export const DuplicatePolicyExceptionSchema = type('unknown')

export type DuplicatePolicyException = typeof DuplicatePolicyExceptionSchema.infer

export const MalformedPolicyDocumentExceptionSchema = type('unknown')

export type MalformedPolicyDocumentException = typeof MalformedPolicyDocumentExceptionSchema.infer

export const PolicyTypeNotAvailableForOrganizationExceptionSchema = type('unknown')

export type PolicyTypeNotAvailableForOrganizationException =
  typeof PolicyTypeNotAvailableForOrganizationExceptionSchema.infer

export const DeclineHandshakeResponseSchema = type({
  'Handshake?': type(HandshakeSchema).and(
    type('unknown').describe(
      'A structure that contains details about the declined handshake. The state is updated to show the value <code>DECLINED</code>.',
    ),
  ),
})

export type DeclineHandshakeResponse = typeof DeclineHandshakeResponseSchema.infer

export const DeclineHandshakeRequestSchema = type({
  HandshakeId: type(HandshakeIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the handshake that you want to decline. You can get the ID from the <a>ListHandshakesForAccount</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
})

export type DeclineHandshakeRequest = typeof DeclineHandshakeRequestSchema.infer

export const OrganizationNotEmptyExceptionSchema = type('unknown')

export type OrganizationNotEmptyException = typeof OrganizationNotEmptyExceptionSchema.infer

export const DeleteOrganizationalUnitRequestSchema = type({
  OrganizationalUnitId: type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the organizational unit that you want to delete. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
    ),
  ),
})

export type DeleteOrganizationalUnitRequest = typeof DeleteOrganizationalUnitRequestSchema.infer

export const OrganizationalUnitNotEmptyExceptionSchema = type('unknown')

export type OrganizationalUnitNotEmptyException =
  typeof OrganizationalUnitNotEmptyExceptionSchema.infer

export const OrganizationalUnitNotFoundExceptionSchema = type('unknown')

export type OrganizationalUnitNotFoundException =
  typeof OrganizationalUnitNotFoundExceptionSchema.infer

export const DeletePolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy that you want to delete. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
})

export type DeletePolicyRequest = typeof DeletePolicyRequestSchema.infer

export const PolicyInUseExceptionSchema = type('unknown')

export type PolicyInUseException = typeof PolicyInUseExceptionSchema.infer

export const ResourcePolicyNotFoundExceptionSchema = type('unknown')

export type ResourcePolicyNotFoundException = typeof ResourcePolicyNotFoundExceptionSchema.infer

export const ServicePrincipalSchema = type('string')
  .and(/[\w+=,.@-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ServicePrincipal = typeof ServicePrincipalSchema.infer

export const DeregisterDelegatedAdministratorRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The account ID number of the member account in the organization that you want to deregister as a delegated administrator.',
    ),
  ),
  ServicePrincipal: type(ServicePrincipalSchema).and(
    type('unknown').describe(
      '<p>The service principal name of an Amazon Web Services service for which the account is a delegated administrator.</p> <p>Delegated administrator privileges are revoked for only the specified Amazon Web Services service from the member account. If the specified service is the only service for which the member account is a delegated administrator, the operation also revokes Organizations read action permissions.</p>',
    ),
  ),
})

export type DeregisterDelegatedAdministratorRequest =
  typeof DeregisterDelegatedAdministratorRequestSchema.infer

export const AccountNotRegisteredExceptionSchema = type('unknown')

export type AccountNotRegisteredException = typeof AccountNotRegisteredExceptionSchema.infer

export const AccountNameSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AccountName = typeof AccountNameSchema.infer

export const AccountStatusSchema = type("'ACTIVE' | 'SUSPENDED' | 'PENDING_CLOSURE'")

export type AccountStatus = typeof AccountStatusSchema.infer

export const AccountJoinedMethodSchema = type("'INVITED' | 'CREATED'")

export type AccountJoinedMethod = typeof AccountJoinedMethodSchema.infer

export const AccountSchema = type({
  'Id?': type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
    ),
  ),
  'Arn?': type(AccountArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the account.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'Email?': type(EmailSchema).and(
    type('unknown').describe(
      '<p>The email address associated with the Amazon Web Services account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for this parameter is a string of characters that represents a standard internet email address.</p>',
    ),
  ),
  'Name?': type(AccountNameSchema).and(
    type('unknown').describe(
      '<p>The friendly name of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
  'Status?': type(AccountStatusSchema).and(
    type('unknown').describe('The status of the account in the organization.'),
  ),
  'JoinedMethod?': type(AccountJoinedMethodSchema).and(
    type('unknown').describe('The method by which the account joined the organization.'),
  ),
  'JoinedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The date the account became a part of the organization.'),
  ),
}).describe(
  'Contains information about an Amazon Web Services account that is a member of an organization.',
)

export type Account = typeof AccountSchema.infer

export const DescribeAccountResponseSchema = type({
  'Account?': type(AccountSchema).and(
    type('unknown').describe('A structure that contains information about the requested account.'),
  ),
})

export type DescribeAccountResponse = typeof DescribeAccountResponseSchema.infer

export const DescribeAccountRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the Amazon Web Services account that you want information about. You can get the ID from the <a>ListAccounts</a> or <a>ListAccountsForParent</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
    ),
  ),
})

export type DescribeAccountRequest = typeof DescribeAccountRequestSchema.infer

export const DescribeCreateAccountStatusResponseSchema = type({
  'CreateAccountStatus?': type(CreateAccountStatusSchema).and(
    type('unknown').describe(
      'A structure that contains the current status of an account creation request.',
    ),
  ),
})

export type DescribeCreateAccountStatusResponse =
  typeof DescribeCreateAccountStatusResponseSchema.infer

export const DescribeCreateAccountStatusRequestSchema = type({
  CreateAccountRequestId: type(CreateAccountRequestIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the <code>Id</code> value that uniquely identifies the <code>CreateAccount</code> request. You can get the value from the <code>CreateAccountStatus.Id</code> response in an earlier <a>CreateAccount</a> request, or from the <a>ListCreateAccountStatus</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
})

export type DescribeCreateAccountStatusRequest =
  typeof DescribeCreateAccountStatusRequestSchema.infer

export const CreateAccountStatusNotFoundExceptionSchema = type('unknown')

export type CreateAccountStatusNotFoundException =
  typeof CreateAccountStatusNotFoundExceptionSchema.infer

export const EffectivePolicyTypeSchema = type(
  "'TAG_POLICY' | 'BACKUP_POLICY' | 'AISERVICES_OPT_OUT_POLICY'",
)

export type EffectivePolicyType = typeof EffectivePolicyTypeSchema.infer

export const EffectivePolicySchema = type({
  'PolicyContent?': type(PolicyContentSchema).and(
    type('unknown').describe('The text content of the policy.'),
  ),
  'LastUpdatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time of the last update to this policy.'),
  ),
  'TargetId?': type(PolicyTargetIdSchema).and(
    type('unknown').describe('The account ID of the policy target. '),
  ),
  'PolicyType?': type(EffectivePolicyTypeSchema).and(type('unknown').describe('The policy type.')),
}).describe(
  'Contains rules to be applied to the affected accounts. The effective policy is the aggregation of any policies the account inherits, plus any policy directly attached to the account.',
)

export type EffectivePolicy = typeof EffectivePolicySchema.infer

export const DescribeEffectivePolicyResponseSchema = type({
  'EffectivePolicy?': type(EffectivePolicySchema).and(
    type('unknown').describe('The contents of the effective policy.'),
  ),
})

export type DescribeEffectivePolicyResponse = typeof DescribeEffectivePolicyResponseSchema.infer

export const DescribeEffectivePolicyRequestSchema = type({
  PolicyType: type(EffectivePolicyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of policy that you want information about. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
    ),
  ),
  'TargetId?': type(PolicyTargetIdSchema).and(
    type('unknown').describe(
      "When you're signed in as the management account, specify the ID of the account that you want details about. Specifying an organization root or organizational unit (OU) as the target is not supported.",
    ),
  ),
})

export type DescribeEffectivePolicyRequest = typeof DescribeEffectivePolicyRequestSchema.infer

export const EffectivePolicyNotFoundExceptionSchema = type('unknown')

export type EffectivePolicyNotFoundException = typeof EffectivePolicyNotFoundExceptionSchema.infer

export const DescribeHandshakeResponseSchema = type({
  'Handshake?': type(HandshakeSchema).and(
    type('unknown').describe(
      'A structure that contains information about the specified handshake.',
    ),
  ),
})

export type DescribeHandshakeResponse = typeof DescribeHandshakeResponseSchema.infer

export const DescribeHandshakeRequestSchema = type({
  HandshakeId: type(HandshakeIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the handshake that you want information about. You can get the ID from the original call to <a>InviteAccountToOrganization</a>, or from a call to <a>ListHandshakesForAccount</a> or <a>ListHandshakesForOrganization</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
})

export type DescribeHandshakeRequest = typeof DescribeHandshakeRequestSchema.infer

export const DescribeOrganizationResponseSchema = type({
  'Organization?': type(OrganizationSchema).and(
    type('unknown').describe(
      "<p>A structure that contains information about the organization.</p> <important> <p>The <code>AvailablePolicyTypes</code> part of the response is deprecated, and you shouldn't use it in your apps. It doesn't include any policy type supported by Organizations other than SCPs. To determine which policy types are enabled in your organization, use the <code> <a>ListRoots</a> </code> operation.</p> </important>",
    ),
  ),
})

export type DescribeOrganizationResponse = typeof DescribeOrganizationResponseSchema.infer

export const DescribeOrganizationalUnitResponseSchema = type({
  'OrganizationalUnit?': type(OrganizationalUnitSchema).and(
    type('unknown').describe('A structure that contains details about the specified OU.'),
  ),
})

export type DescribeOrganizationalUnitResponse =
  typeof DescribeOrganizationalUnitResponseSchema.infer

export const DescribeOrganizationalUnitRequestSchema = type({
  OrganizationalUnitId: type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the organizational unit that you want details about. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
    ),
  ),
})

export type DescribeOrganizationalUnitRequest = typeof DescribeOrganizationalUnitRequestSchema.infer

export const DescribePolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe('A structure that contains details about the specified policy.'),
  ),
})

export type DescribePolicyResponse = typeof DescribePolicyResponseSchema.infer

export const DescribePolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy that you want details about. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
})

export type DescribePolicyRequest = typeof DescribePolicyRequestSchema.infer

export const ResourcePolicyIdSchema = type('string')
  .and(/^rp-[0-9a-zA-Z_]{4,128}$/)
  .narrow((data, ctx) => [...data].length <= 131 || ctx.mustBe('at most 131 characters'))

export type ResourcePolicyId = typeof ResourcePolicyIdSchema.infer

export const ResourcePolicyArnSchema = type('string').and(
  /^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\d{12}:resourcepolicy\/o-[a-z0-9]{10,32}\/rp-[0-9a-zA-Z_]{4,128}/,
)

export type ResourcePolicyArn = typeof ResourcePolicyArnSchema.infer

export const ResourcePolicySummarySchema = type({
  'Id?': type(ResourcePolicyIdSchema).and(
    type('unknown').describe('The unique identifier (ID) of the resource policy.'),
  ),
  'Arn?': type(ResourcePolicyArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource policy.'),
  ),
}).describe('A structure that contains resource policy ID and Amazon Resource Name (ARN).')

export type ResourcePolicySummary = typeof ResourcePolicySummarySchema.infer

export const ResourcePolicyContentSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40000 || ctx.mustBe('at most 40000 characters'))

export type ResourcePolicyContent = typeof ResourcePolicyContentSchema.infer

export const ResourcePolicySchema = type({
  'ResourcePolicySummary?': type(ResourcePolicySummarySchema).and(
    type('unknown').describe(
      'A structure that contains resource policy ID and Amazon Resource Name (ARN).',
    ),
  ),
  'Content?': type(ResourcePolicyContentSchema).and(
    type('unknown').describe('The policy text of the resource policy.'),
  ),
}).describe('A structure that contains details about a resource policy.')

export type ResourcePolicy = typeof ResourcePolicySchema.infer

export const DescribeResourcePolicyResponseSchema = type({
  'ResourcePolicy?': type(ResourcePolicySchema).and(
    type('unknown').describe('A structure that contains details about the resource policy.'),
  ),
})

export type DescribeResourcePolicyResponse = typeof DescribeResourcePolicyResponseSchema.infer

export const DetachPolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy you want to detach. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
  TargetId: type(PolicyTargetIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root, OU, or account that you want to detach the policy from. You can get the ID from the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
})

export type DetachPolicyRequest = typeof DetachPolicyRequestSchema.infer

export const PolicyNotAttachedExceptionSchema = type('unknown')

export type PolicyNotAttachedException = typeof PolicyNotAttachedExceptionSchema.infer

export const DisableAWSServiceAccessRequestSchema = type({
  ServicePrincipal: type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The service principal name of the Amazon Web Services service for which you want to disable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
    ),
  ),
})

export type DisableAWSServiceAccessRequest = typeof DisableAWSServiceAccessRequestSchema.infer

export const RootIdSchema = type('string')
  .and(/^r-[0-9a-z]{4,32}$/)
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))

export type RootId = typeof RootIdSchema.infer

export const RootArnSchema = type('string').and(
  /^arn:aws:organizations::\d{12}:root\/o-[a-z0-9]{10,32}\/r-[0-9a-z]{4,32}/,
)

export type RootArn = typeof RootArnSchema.infer

export const RootNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RootName = typeof RootNameSchema.infer

export const RootSchema = type({
  'Id?': type(RootIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) for the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
    ),
  ),
  'Arn?': type(RootArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the root.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'Name?': type(RootNameSchema).and(
    type('unknown').describe(
      '<p>The friendly name of the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
  'PolicyTypes?': type(PolicyTypesSchema).and(
    type('unknown').describe(
      '<p>The types of policies that are currently enabled for the root and therefore can be attached to the root or to its OUs or accounts.</p> <note> <p>Even if a policy type is shown as available in the organization, you can separately enable and disable them at the root level by using <a>EnablePolicyType</a> and <a>DisablePolicyType</a>. Use <a>DescribeOrganization</a> to see the availability of the policy types in that organization.</p> </note>',
    ),
  ),
}).describe(
  'Contains details about a root. A root is a top-level parent node in the hierarchy of an organization that can contain organizational units (OUs) and accounts. The root contains every Amazon Web Services account in the organization.',
)

export type Root = typeof RootSchema.infer

export const DisablePolicyTypeResponseSchema = type({
  'Root?': type(RootSchema).and(
    type('unknown').describe(
      'A structure that shows the root with the updated list of enabled policy types.',
    ),
  ),
})

export type DisablePolicyTypeResponse = typeof DisablePolicyTypeResponseSchema.infer

export const DisablePolicyTypeRequestSchema = type({
  RootId: type(RootIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root in which you want to disable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
    ),
  ),
  PolicyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      '<p>The policy type that you want to disable in this root. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
    ),
  ),
})

export type DisablePolicyTypeRequest = typeof DisablePolicyTypeRequestSchema.infer

export const RootNotFoundExceptionSchema = type('unknown')

export type RootNotFoundException = typeof RootNotFoundExceptionSchema.infer

export const EnableAWSServiceAccessRequestSchema = type({
  ServicePrincipal: type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The service principal name of the Amazon Web Services service for which you want to enable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
    ),
  ),
})

export type EnableAWSServiceAccessRequest = typeof EnableAWSServiceAccessRequestSchema.infer

export const EnableAllFeaturesResponseSchema = type({
  'Handshake?': type(HandshakeSchema).and(
    type('unknown').describe(
      'A structure that contains details about the handshake created to support this request to enable all features in the organization.',
    ),
  ),
})

export type EnableAllFeaturesResponse = typeof EnableAllFeaturesResponseSchema.infer

export const EnableAllFeaturesRequestSchema = type({})

export type EnableAllFeaturesRequest = typeof EnableAllFeaturesRequestSchema.infer

export const EnablePolicyTypeResponseSchema = type({
  'Root?': type(RootSchema).and(
    type('unknown').describe(
      'A structure that shows the root with the updated list of enabled policy types.',
    ),
  ),
})

export type EnablePolicyTypeResponse = typeof EnablePolicyTypeResponseSchema.infer

export const EnablePolicyTypeRequestSchema = type({
  RootId: type(RootIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root in which you want to enable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
    ),
  ),
  PolicyType: type(PolicyTypeSchema).and(
    type('unknown').describe(
      '<p>The policy type that you want to enable. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
    ),
  ),
})

export type EnablePolicyTypeRequest = typeof EnablePolicyTypeRequestSchema.infer

export const PolicyTypeAlreadyEnabledExceptionSchema = type('unknown')

export type PolicyTypeAlreadyEnabledException = typeof PolicyTypeAlreadyEnabledExceptionSchema.infer

export const InviteAccountToOrganizationResponseSchema = type({
  'Handshake?': type(HandshakeSchema).and(
    type('unknown').describe(
      'A structure that contains details about the handshake that is created to support this invitation request.',
    ),
  ),
})

export type InviteAccountToOrganizationResponse =
  typeof InviteAccountToOrganizationResponseSchema.infer

export const HandshakeNotesSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HandshakeNotes = typeof HandshakeNotesSchema.infer

export const InviteAccountToOrganizationRequestSchema = type({
  Target: type(HandshakePartySchema).and(
    type('unknown').describe(
      '<p>The identifier (ID) of the Amazon Web Services account that you want to invite to join your organization. This is a JSON object that contains the following elements:</p> <p> <code>{ "Type": "ACCOUNT", "Id": "&lt;<i> <b>account id number</b> </i>&gt;" }</code> </p> <p>If you use the CLI, you can submit this as a single string, similar to the following example:</p> <p> <code>--target Id=123456789012,Type=ACCOUNT</code> </p> <p>If you specify <code>"Type": "ACCOUNT"</code>, you must provide the Amazon Web Services account ID number as the <code>Id</code>. If you specify <code>"Type": "EMAIL"</code>, you must specify the email address that is associated with the account.</p> <p> <code>--target Id=diego@example.com,Type=EMAIL</code> </p>',
    ),
  ),
  'Notes?': type(HandshakeNotesSchema).and(
    type('unknown').describe(
      'Additional information that you want to include in the generated email to the recipient account owner.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the account when it becomes a member of the organization. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <important> <p>Any tags in the request are checked for compliance with any applicable tag policies when the request is made. The request is rejected if the tags in the request don\'t match the requirements of the policy at that time. Tag policy compliance is <i> <b>not</b> </i> checked again when the invitation is accepted and the tags are actually attached to the account. That means that if the tag policy changes between the invitation and the acceptance, then that tags could potentially be non-compliant.</p> </important> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an account, then the entire request fails and invitations are not sent.</p> </note>',
    ),
  ),
})

export type InviteAccountToOrganizationRequest =
  typeof InviteAccountToOrganizationRequestSchema.infer

export const AccountOwnerNotVerifiedExceptionSchema = type('unknown')

export type AccountOwnerNotVerifiedException = typeof AccountOwnerNotVerifiedExceptionSchema.infer

export const DuplicateHandshakeExceptionSchema = type('unknown')

export type DuplicateHandshakeException = typeof DuplicateHandshakeExceptionSchema.infer

export const MasterCannotLeaveOrganizationExceptionSchema = type('unknown')

export type MasterCannotLeaveOrganizationException =
  typeof MasterCannotLeaveOrganizationExceptionSchema.infer

export const EnabledServicePrincipalSchema = type({
  'ServicePrincipal?': type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The name of the service principal. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
    ),
  ),
  'DateEnabled?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the service principal was enabled for integration with Organizations.',
    ),
  ),
}).describe(
  'A structure that contains details of a service principal that represents an Amazon Web Services service that is enabled to integrate with Organizations.',
)

export type EnabledServicePrincipal = typeof EnabledServicePrincipalSchema.infer

export const EnabledServicePrincipalsSchema = type(EnabledServicePrincipalSchema).array()

export type EnabledServicePrincipals = typeof EnabledServicePrincipalsSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListAWSServiceAccessForOrganizationResponseSchema = type({
  'EnabledServicePrincipals?': type(EnabledServicePrincipalsSchema).and(
    type('unknown').describe(
      'A list of the service principals for the services that are enabled to integrate with your organization. Each principal is a structure that includes the name and the date that it was enabled for integration with Organizations.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListAWSServiceAccessForOrganizationResponse =
  typeof ListAWSServiceAccessForOrganizationResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 20')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAWSServiceAccessForOrganizationRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListAWSServiceAccessForOrganizationRequest =
  typeof ListAWSServiceAccessForOrganizationRequestSchema.infer

export const AccountsSchema = type(AccountSchema).array()

export type Accounts = typeof AccountsSchema.infer

export const ListAccountsResponseSchema = type({
  'Accounts?': type(AccountsSchema).and(
    type('unknown').describe('A list of objects in the organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListAccountsResponse = typeof ListAccountsResponseSchema.infer

export const ListAccountsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListAccountsRequest = typeof ListAccountsRequestSchema.infer

export const ListAccountsForParentResponseSchema = type({
  'Accounts?': type(AccountsSchema).and(
    type('unknown').describe('A list of the accounts in the specified root or OU.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListAccountsForParentResponse = typeof ListAccountsForParentResponseSchema.infer

export const ListAccountsForParentRequestSchema = type({
  ParentId: type(ParentIdSchema).and(
    type('unknown').describe(
      'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListAccountsForParentRequest = typeof ListAccountsForParentRequestSchema.infer

export const ChildIdSchema = type('string')
  .and(/^(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ChildId = typeof ChildIdSchema.infer

export const ChildTypeSchema = type("'ACCOUNT' | 'ORGANIZATIONAL_UNIT'")

export type ChildType = typeof ChildTypeSchema.infer

export const ChildSchema = type({
  'Id?': type(ChildIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of this child entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  'Type?': type(ChildTypeSchema).and(type('unknown').describe('The type of this child entity.')),
}).describe('Contains a list of child entities, either OUs or accounts.')

export type Child = typeof ChildSchema.infer

export const ChildrenSchema = type(ChildSchema).array()

export type Children = typeof ChildrenSchema.infer

export const ListChildrenResponseSchema = type({
  'Children?': type(ChildrenSchema).and(
    type('unknown').describe('The list of children of the specified parent container.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListChildrenResponse = typeof ListChildrenResponseSchema.infer

export const ListChildrenRequestSchema = type({
  ParentId: type(ParentIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) for the parent root or OU whose children you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  ChildType: type(ChildTypeSchema).and(
    type('unknown').describe('Filters the output to include only the specified child type.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListChildrenRequest = typeof ListChildrenRequestSchema.infer

export const CreateAccountStatusesSchema = type(CreateAccountStatusSchema).array()

export type CreateAccountStatuses = typeof CreateAccountStatusesSchema.infer

export const ListCreateAccountStatusResponseSchema = type({
  'CreateAccountStatuses?': type(CreateAccountStatusesSchema).and(
    type('unknown').describe(
      'A list of objects with details about the requests. Certain elements, such as the accountId number, are present in the output only after the account has been successfully created.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListCreateAccountStatusResponse = typeof ListCreateAccountStatusResponseSchema.infer

export const CreateAccountStatesSchema = type(CreateAccountStateSchema).array()

export type CreateAccountStates = typeof CreateAccountStatesSchema.infer

export const ListCreateAccountStatusRequestSchema = type({
  'States?': type(CreateAccountStatesSchema).and(
    type('unknown').describe(
      "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListCreateAccountStatusRequest = typeof ListCreateAccountStatusRequestSchema.infer

export const DelegatedAdministratorSchema = type({
  'Id?': type(AccountIdSchema).and(
    type('unknown').describe(
      "The unique identifier (ID) of the delegated administrator's account.",
    ),
  ),
  'Arn?': type(AccountArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the delegated administrator's account.",
    ),
  ),
  'Email?': type(EmailSchema).and(
    type('unknown').describe(
      "The email address that is associated with the delegated administrator's Amazon Web Services account.",
    ),
  ),
  'Name?': type(AccountNameSchema).and(
    type('unknown').describe("The friendly name of the delegated administrator's account."),
  ),
  'Status?': type(AccountStatusSchema).and(
    type('unknown').describe(
      "The status of the delegated administrator's account in the organization.",
    ),
  ),
  'JoinedMethod?': type(AccountJoinedMethodSchema).and(
    type('unknown').describe(
      "The method by which the delegated administrator's account joined the organization.",
    ),
  ),
  'JoinedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      "The date when the delegated administrator's account became a part of the organization.",
    ),
  ),
  'DelegationEnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when the account was made a delegated administrator.'),
  ),
}).describe('Contains information about the delegated administrator.')

export type DelegatedAdministrator = typeof DelegatedAdministratorSchema.infer

export const DelegatedAdministratorsSchema = type(DelegatedAdministratorSchema).array()

export type DelegatedAdministrators = typeof DelegatedAdministratorsSchema.infer

export const ListDelegatedAdministratorsResponseSchema = type({
  'DelegatedAdministrators?': type(DelegatedAdministratorsSchema).and(
    type('unknown').describe('The list of delegated administrators in your organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListDelegatedAdministratorsResponse =
  typeof ListDelegatedAdministratorsResponseSchema.infer

export const ListDelegatedAdministratorsRequestSchema = type({
  'ServicePrincipal?': type(ServicePrincipalSchema).and(
    type('unknown').describe(
      "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListDelegatedAdministratorsRequest =
  typeof ListDelegatedAdministratorsRequestSchema.infer

export const DelegatedServiceSchema = type({
  'ServicePrincipal?': type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The name of an Amazon Web Services service that can request an operation for the specified service. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
    ),
  ),
  'DelegationEnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date that the account became a delegated administrator for this service. ',
    ),
  ),
}).describe(
  'Contains information about the Amazon Web Services service for which the account is a delegated administrator.',
)

export type DelegatedService = typeof DelegatedServiceSchema.infer

export const DelegatedServicesSchema = type(DelegatedServiceSchema).array()

export type DelegatedServices = typeof DelegatedServicesSchema.infer

export const ListDelegatedServicesForAccountResponseSchema = type({
  'DelegatedServices?': type(DelegatedServicesSchema).and(
    type('unknown').describe('The services for which the account is a delegated administrator.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListDelegatedServicesForAccountResponse =
  typeof ListDelegatedServicesForAccountResponseSchema.infer

export const ListDelegatedServicesForAccountRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The account ID number of a delegated administrator account in the organization.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListDelegatedServicesForAccountRequest =
  typeof ListDelegatedServicesForAccountRequestSchema.infer

export const HandshakesSchema = type(HandshakeSchema).array()

export type Handshakes = typeof HandshakesSchema.infer

export const ListHandshakesForAccountResponseSchema = type({
  'Handshakes?': type(HandshakesSchema).and(
    type('unknown').describe(
      'A list of <a>Handshake</a> objects with details about each of the handshakes that is associated with the specified account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListHandshakesForAccountResponse = typeof ListHandshakesForAccountResponseSchema.infer

export const HandshakeFilterSchema = type({
  'ActionType?': type(ActionTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of handshake action.</p> <p>If you specify <code>ActionType</code>, you cannot also specify <code>ParentHandshakeId</code>.</p>',
    ),
  ),
  'ParentHandshakeId?': type(HandshakeIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the parent handshake. Only used for handshake types that are a child of another type.</p> <p>If you specify <code>ParentHandshakeId</code>, you cannot also specify <code>ActionType</code>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
    ),
  ),
}).describe('Specifies the criteria that are used to select the handshakes for the operation.')

export type HandshakeFilter = typeof HandshakeFilterSchema.infer

export const ListHandshakesForAccountRequestSchema = type({
  'Filter?': type(HandshakeFilterSchema).and(
    type('unknown').describe(
      'Filters the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE_ALL_FEATURES</code>, or <code>APPROVE_ALL_FEATURES</code>. Alternatively, for the <code>ENABLE_ALL_FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListHandshakesForAccountRequest = typeof ListHandshakesForAccountRequestSchema.infer

export const ListHandshakesForOrganizationResponseSchema = type({
  'Handshakes?': type(HandshakesSchema).and(
    type('unknown').describe(
      'A list of <a>Handshake</a> objects with details about each of the handshakes that are associated with an organization.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListHandshakesForOrganizationResponse =
  typeof ListHandshakesForOrganizationResponseSchema.infer

export const ListHandshakesForOrganizationRequestSchema = type({
  'Filter?': type(HandshakeFilterSchema).and(
    type('unknown').describe(
      'A filter of the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE-ALL-FEATURES</code>, or <code>APPROVE-ALL-FEATURES</code>. Alternatively, for the <code>ENABLE-ALL-FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify the <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListHandshakesForOrganizationRequest =
  typeof ListHandshakesForOrganizationRequestSchema.infer

export const OrganizationalUnitsSchema = type(OrganizationalUnitSchema).array()

export type OrganizationalUnits = typeof OrganizationalUnitsSchema.infer

export const ListOrganizationalUnitsForParentResponseSchema = type({
  'OrganizationalUnits?': type(OrganizationalUnitsSchema).and(
    type('unknown').describe('A list of the OUs in the specified root or parent OU.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListOrganizationalUnitsForParentResponse =
  typeof ListOrganizationalUnitsForParentResponseSchema.infer

export const ListOrganizationalUnitsForParentRequestSchema = type({
  ParentId: type(ParentIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root or OU whose child OUs you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListOrganizationalUnitsForParentRequest =
  typeof ListOrganizationalUnitsForParentRequestSchema.infer

export const ParentTypeSchema = type("'ROOT' | 'ORGANIZATIONAL_UNIT'")

export type ParentType = typeof ParentTypeSchema.infer

export const ParentSchema = type({
  'Id?': type(ParentIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the parent entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  'Type?': type(ParentTypeSchema).and(type('unknown').describe('The type of the parent entity.')),
}).describe(
  'Contains information about either a root or an organizational unit (OU) that can contain OUs or accounts in an organization.',
)

export type Parent = typeof ParentSchema.infer

export const ParentsSchema = type(ParentSchema).array()

export type Parents = typeof ParentsSchema.infer

export const ListParentsResponseSchema = type({
  'Parents?': type(ParentsSchema).and(
    type('unknown').describe('A list of parents for the specified child account or OU.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListParentsResponse = typeof ListParentsResponseSchema.infer

export const ListParentsRequestSchema = type({
  ChildId: type(ChildIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the OU or account whose parent containers you want to list. Don\'t specify a root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListParentsRequest = typeof ListParentsRequestSchema.infer

export const ChildNotFoundExceptionSchema = type('unknown')

export type ChildNotFoundException = typeof ChildNotFoundExceptionSchema.infer

export const PoliciesSchema = type(PolicySummarySchema).array()

export type Policies = typeof PoliciesSchema.infer

export const ListPoliciesResponseSchema = type({
  'Policies?': type(PoliciesSchema).and(
    type('unknown').describe(
      "A list of policies that match the filter criteria in the request. The output list doesn't include the policy contents. To see the content for a policy, see <a>DescribePolicy</a>.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListPoliciesResponse = typeof ListPoliciesResponseSchema.infer

export const ListPoliciesRequestSchema = type({
  Filter: type(PolicyTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of policy that you want to include in the response. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListPoliciesRequest = typeof ListPoliciesRequestSchema.infer

export const ListPoliciesForTargetResponseSchema = type({
  'Policies?': type(PoliciesSchema).and(
    type('unknown').describe('The list of policies that match the criteria in the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListPoliciesForTargetResponse = typeof ListPoliciesForTargetResponseSchema.infer

export const ListPoliciesForTargetRequestSchema = type({
  TargetId: type(PolicyTargetIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root, organizational unit, or account whose policies you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  Filter: type(PolicyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of policy that you want to include in the returned list. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListPoliciesForTargetRequest = typeof ListPoliciesForTargetRequestSchema.infer

export const RootsSchema = type(RootSchema).array()

export type Roots = typeof RootsSchema.infer

export const ListRootsResponseSchema = type({
  'Roots?': type(RootsSchema).and(
    type('unknown').describe('A list of roots that are defined in an organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListRootsResponse = typeof ListRootsResponseSchema.infer

export const ListRootsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListRootsRequest = typeof ListRootsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags that are assigned to the resource.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TaggableResourceIdSchema = type('string')
  .and(
    /^(r-[0-9a-z]{4,32})|(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})$/,
  )
  .narrow((data, ctx) => [...data].length <= 130 || ctx.mustBe('at most 130 characters'))

export type TaggableResourceId = typeof TaggableResourceIdSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceId: type(TaggableResourceIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the resource with the tags to list.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const GenericArnSchema = type('string').and(/^arn:aws:organizations::.+:.+/)

export type GenericArn = typeof GenericArnSchema.infer

export const TargetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TargetName = typeof TargetNameSchema.infer

export const TargetTypeSchema = type("'ACCOUNT' | 'ORGANIZATIONAL_UNIT' | 'ROOT'")

export type TargetType = typeof TargetTypeSchema.infer

export const PolicyTargetSummarySchema = type({
  'TargetId?': type(PolicyTargetIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  'Arn?': type(GenericArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the policy target.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
    ),
  ),
  'Name?': type(TargetNameSchema).and(
    type('unknown').describe(
      '<p>The friendly name of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
  'Type?': type(TargetTypeSchema).and(type('unknown').describe('The type of the policy target.')),
}).describe('Contains information about a root, OU, or account that a policy is attached to.')

export type PolicyTargetSummary = typeof PolicyTargetSummarySchema.infer

export const PolicyTargetsSchema = type(PolicyTargetSummarySchema).array()

export type PolicyTargets = typeof PolicyTargetsSchema.infer

export const ListTargetsForPolicyResponseSchema = type({
  'Targets?': type(PolicyTargetsSchema).and(
    type('unknown').describe(
      'A list of structures, each of which contains details about one of the entities to which the specified policy is attached.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
    ),
  ),
})

export type ListTargetsForPolicyResponse = typeof ListTargetsForPolicyResponseSchema.infer

export const ListTargetsForPolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
    ),
  ),
})

export type ListTargetsForPolicyRequest = typeof ListTargetsForPolicyRequestSchema.infer

export const MoveAccountRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the account that you want to move.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
    ),
  ),
  SourceParentId: type(ParentIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account from.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
  DestinationParentId: type(ParentIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account to.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
    ),
  ),
})

export type MoveAccountRequest = typeof MoveAccountRequestSchema.infer

export const SourceParentNotFoundExceptionSchema = type('unknown')

export type SourceParentNotFoundException = typeof SourceParentNotFoundExceptionSchema.infer

export const DestinationParentNotFoundExceptionSchema = type('unknown')

export type DestinationParentNotFoundException =
  typeof DestinationParentNotFoundExceptionSchema.infer

export const DuplicateAccountExceptionSchema = type('unknown')

export type DuplicateAccountException = typeof DuplicateAccountExceptionSchema.infer

export const PutResourcePolicyResponseSchema = type({
  'ResourcePolicy?': type(ResourcePolicySchema).and(
    type('unknown').describe('A structure that contains details about the resource policy.'),
  ),
})

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponseSchema.infer

export const PutResourcePolicyRequestSchema = type({
  Content: type(ResourcePolicyContentSchema).and(
    type('unknown').describe(
      'If provided, the new content for the resource policy. The text must be correctly formatted JSON that complies with the syntax for the resource policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>A list of tags that you want to attach to the newly created resource policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>Calls with tags apply to the initial creation of the resource policy, otherwise an exception is thrown. If any one of the tags is not valid or if you exceed the allowed number of tags for the resource policy, then the entire request fails and the resource policy is not created. </p> </note>',
    ),
  ),
})

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequestSchema.infer

export const RegisterDelegatedAdministratorRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The account ID number of the member account in the organization to register as a delegated administrator.',
    ),
  ),
  ServicePrincipal: type(ServicePrincipalSchema).and(
    type('unknown').describe(
      'The service principal of the Amazon Web Services service for which you want to make the member account a delegated administrator.',
    ),
  ),
})

export type RegisterDelegatedAdministratorRequest =
  typeof RegisterDelegatedAdministratorRequestSchema.infer

export const AccountAlreadyRegisteredExceptionSchema = type('unknown')

export type AccountAlreadyRegisteredException = typeof AccountAlreadyRegisteredExceptionSchema.infer

export const RemoveAccountFromOrganizationRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the member account that you want to remove from the organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
    ),
  ),
})

export type RemoveAccountFromOrganizationRequest =
  typeof RemoveAccountFromOrganizationRequestSchema.infer

export const TagResourceRequestSchema = type({
  ResourceId: type(TaggableResourceIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the resource to add a tag to.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      "<p>A list of tags to add to the specified resource.</p> <p>For each tag in the list, you must specify both a tag key and a value. The value can be an empty string, but you can't set it to <code>null</code>.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for a resource, then the entire request fails.</p> </note>",
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceId: type(TaggableResourceIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the resource to remove a tag from.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('The list of keys for tags to remove from the specified resource.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateOrganizationalUnitResponseSchema = type({
  'OrganizationalUnit?': type(OrganizationalUnitSchema).and(
    type('unknown').describe(
      'A structure that contains the details about the specified OU, including its new name.',
    ),
  ),
})

export type UpdateOrganizationalUnitResponse = typeof UpdateOrganizationalUnitResponseSchema.infer

export const UpdateOrganizationalUnitRequestSchema = type({
  OrganizationalUnitId: type(OrganizationalUnitIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the OU that you want to rename. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
    ),
  ),
  'Name?': type(OrganizationalUnitNameSchema).and(
    type('unknown').describe(
      '<p>The new name that you want to assign to the OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
})

export type UpdateOrganizationalUnitRequest = typeof UpdateOrganizationalUnitRequestSchema.infer

export const UpdatePolicyResponseSchema = type({
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      'A structure that contains details about the updated policy, showing the requested changes.',
    ),
  ),
})

export type UpdatePolicyResponse = typeof UpdatePolicyResponseSchema.infer

export const UpdatePolicyRequestSchema = type({
  PolicyId: type(PolicyIdSchema).and(
    type('unknown').describe(
      '<p>The unique identifier (ID) of the policy that you want to update.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
    ),
  ),
  'Name?': type(PolicyNameSchema).and(
    type('unknown').describe(
      '<p>If provided, the new name for the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
    ),
  ),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('If provided, the new description for the policy.'),
  ),
  'Content?': type(PolicyContentSchema).and(
    type('unknown').describe(
      'If provided, the new content for the policy. The text must be correctly formatted JSON that complies with the syntax for the policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
    ),
  ),
})

export type UpdatePolicyRequest = typeof UpdatePolicyRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSOrganizationsV20161128AcceptHandshakeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.AcceptHandshake'",
    })['~standard'],
  },
  json: { '~standard': AcceptHandshakeRequestSchema['~standard'] },
  response: { '~standard': AcceptHandshakeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128AttachPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.AttachPolicy'",
    })['~standard'],
  },
  json: { '~standard': AttachPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128CancelHandshakeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.CancelHandshake'",
    })['~standard'],
  },
  json: { '~standard': CancelHandshakeRequestSchema['~standard'] },
  response: { '~standard': CancelHandshakeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128CloseAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.CloseAccount'",
    })['~standard'],
  },
  json: { '~standard': CloseAccountRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128CreateAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.CreateAccount'",
    })['~standard'],
  },
  json: { '~standard': CreateAccountRequestSchema['~standard'] },
  response: { '~standard': CreateAccountResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.CreateGovCloudAccount'",
    })['~standard'],
  },
  json: { '~standard': CreateGovCloudAccountRequestSchema['~standard'] },
  response: { '~standard': CreateGovCloudAccountResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128CreateOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.CreateOrganization'",
    })['~standard'],
  },
  json: { '~standard': CreateOrganizationRequestSchema['~standard'] },
  response: { '~standard': CreateOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.CreateOrganizationalUnit'",
      })['~standard'],
    },
    json: { '~standard': CreateOrganizationalUnitRequestSchema['~standard'] },
    response: { '~standard': CreateOrganizationalUnitResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSOrganizationsV20161128CreatePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.CreatePolicy'",
    })['~standard'],
  },
  json: { '~standard': CreatePolicyRequestSchema['~standard'] },
  response: { '~standard': CreatePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DeclineHandshakeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DeclineHandshake'",
    })['~standard'],
  },
  json: { '~standard': DeclineHandshakeRequestSchema['~standard'] },
  response: { '~standard': DeclineHandshakeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DeleteOrganization'",
    })['~standard'],
  },
})

export const postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.DeleteOrganizationalUnit'",
      })['~standard'],
    },
    json: { '~standard': DeleteOrganizationalUnitRequestSchema['~standard'] },
  },
)

export const postXAmzTargetAWSOrganizationsV20161128DeletePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DeletePolicy'",
    })['~standard'],
  },
  json: { '~standard': DeletePolicyRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DeleteResourcePolicy'",
    })['~standard'],
  },
})

export const postXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.DeregisterDelegatedAdministrator'",
      })['~standard'],
    },
    json: { '~standard': DeregisterDelegatedAdministratorRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128DescribeAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeAccount'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccountRequestSchema['~standard'] },
  response: { '~standard': DescribeAccountResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.DescribeCreateAccountStatus'",
      })['~standard'],
    },
    json: { '~standard': DescribeCreateAccountStatusRequestSchema['~standard'] },
    response: { '~standard': DescribeCreateAccountStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeEffectivePolicy'",
    })['~standard'],
  },
  json: { '~standard': DescribeEffectivePolicyRequestSchema['~standard'] },
  response: { '~standard': DescribeEffectivePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeHandshakeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeHandshake'",
    })['~standard'],
  },
  json: { '~standard': DescribeHandshakeRequestSchema['~standard'] },
  response: { '~standard': DescribeHandshakeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeOrganization'",
    })['~standard'],
  },
  response: { '~standard': DescribeOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.DescribeOrganizationalUnit'",
      })['~standard'],
    },
    json: { '~standard': DescribeOrganizationalUnitRequestSchema['~standard'] },
    response: { '~standard': DescribeOrganizationalUnitResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128DescribePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DescribePolicy'",
    })['~standard'],
  },
  json: { '~standard': DescribePolicyRequestSchema['~standard'] },
  response: { '~standard': DescribePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DescribeResourcePolicy'",
    })['~standard'],
  },
  response: { '~standard': DescribeResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DetachPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DetachPolicy'",
    })['~standard'],
  },
  json: { '~standard': DetachPolicyRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DisableAWSServiceAccess'",
    })['~standard'],
  },
  json: { '~standard': DisableAWSServiceAccessRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.DisablePolicyType'",
    })['~standard'],
  },
  json: { '~standard': DisablePolicyTypeRequestSchema['~standard'] },
  response: { '~standard': DisablePolicyTypeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.EnableAWSServiceAccess'",
    })['~standard'],
  },
  json: { '~standard': EnableAWSServiceAccessRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.EnableAllFeatures'",
    })['~standard'],
  },
  json: { '~standard': EnableAllFeaturesRequestSchema['~standard'] },
  response: { '~standard': EnableAllFeaturesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.EnablePolicyType'",
    })['~standard'],
  },
  json: { '~standard': EnablePolicyTypeRequestSchema['~standard'] },
  response: { '~standard': EnablePolicyTypeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.InviteAccountToOrganization'",
      })['~standard'],
    },
    json: { '~standard': InviteAccountToOrganizationRequestSchema['~standard'] },
    response: { '~standard': InviteAccountToOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128LeaveOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.LeaveOrganization'",
    })['~standard'],
  },
})

export const postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization'",
      })['~standard'],
    },
    json: { '~standard': ListAWSServiceAccessForOrganizationRequestSchema['~standard'] },
    response: { '~standard': ListAWSServiceAccessForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128ListAccountsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListAccounts'",
    })['~standard'],
  },
  json: { '~standard': ListAccountsRequestSchema['~standard'] },
  response: { '~standard': ListAccountsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListAccountsForParentHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListAccountsForParent'",
    })['~standard'],
  },
  json: { '~standard': ListAccountsForParentRequestSchema['~standard'] },
  response: { '~standard': ListAccountsForParentResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListChildrenHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListChildren'",
    })['~standard'],
  },
  json: { '~standard': ListChildrenRequestSchema['~standard'] },
  response: { '~standard': ListChildrenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListCreateAccountStatus'",
    })['~standard'],
  },
  json: { '~standard': ListCreateAccountStatusRequestSchema['~standard'] },
  response: { '~standard': ListCreateAccountStatusResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.ListDelegatedAdministrators'",
      })['~standard'],
    },
    json: { '~standard': ListDelegatedAdministratorsRequestSchema['~standard'] },
    response: { '~standard': ListDelegatedAdministratorsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.ListDelegatedServicesForAccount'",
      })['~standard'],
    },
    json: { '~standard': ListDelegatedServicesForAccountRequestSchema['~standard'] },
    response: { '~standard': ListDelegatedServicesForAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.ListHandshakesForAccount'",
      })['~standard'],
    },
    json: { '~standard': ListHandshakesForAccountRequestSchema['~standard'] },
    response: { '~standard': ListHandshakesForAccountResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.ListHandshakesForOrganization'",
      })['~standard'],
    },
    json: { '~standard': ListHandshakesForOrganizationRequestSchema['~standard'] },
    response: { '~standard': ListHandshakesForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.ListOrganizationalUnitsForParent'",
      })['~standard'],
    },
    json: { '~standard': ListOrganizationalUnitsForParentRequestSchema['~standard'] },
    response: { '~standard': ListOrganizationalUnitsForParentResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128ListParentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListParents'",
    })['~standard'],
  },
  json: { '~standard': ListParentsRequestSchema['~standard'] },
  response: { '~standard': ListParentsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListPoliciesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListPolicies'",
    })['~standard'],
  },
  json: { '~standard': ListPoliciesRequestSchema['~standard'] },
  response: { '~standard': ListPoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListPoliciesForTarget'",
    })['~standard'],
  },
  json: { '~standard': ListPoliciesForTargetRequestSchema['~standard'] },
  response: { '~standard': ListPoliciesForTargetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListRootsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListRoots'",
    })['~standard'],
  },
  json: { '~standard': ListRootsRequestSchema['~standard'] },
  response: { '~standard': ListRootsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.ListTargetsForPolicy'",
    })['~standard'],
  },
  json: { '~standard': ListTargetsForPolicyRequestSchema['~standard'] },
  response: { '~standard': ListTargetsForPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128MoveAccountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.MoveAccount'",
    })['~standard'],
  },
  json: { '~standard': MoveAccountRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128PutResourcePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.PutResourcePolicy'",
    })['~standard'],
  },
  json: { '~standard': PutResourcePolicyRequestSchema['~standard'] },
  response: { '~standard': PutResourcePolicyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.RegisterDelegatedAdministrator'",
      })['~standard'],
    },
    json: { '~standard': RegisterDelegatedAdministratorRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.RemoveAccountFromOrganization'",
      })['~standard'],
    },
    json: { '~standard': RemoveAccountFromOrganizationRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSOrganizationsV20161128TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSOrganizationsV20161128.UpdateOrganizationalUnit'",
      })['~standard'],
    },
    json: { '~standard': UpdateOrganizationalUnitRequestSchema['~standard'] },
    response: { '~standard': UpdateOrganizationalUnitResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSOrganizationsV20161128UpdatePolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrganizationsV20161128.UpdatePolicy'",
    })['~standard'],
  },
  json: { '~standard': UpdatePolicyRequestSchema['~standard'] },
  response: { '~standard': UpdatePolicyResponseSchema['~standard'] },
})
