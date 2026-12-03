import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HandshakeIdSchema = z
  .string()
  .regex(/^h-[0-9a-z]{8,32}$/)
  .max(34)

export type HandshakeId = z.infer<typeof HandshakeIdSchema>

export const HandshakeArnSchema = z
  .string()
  .regex(
    /^arn:aws:organizations::\d{12}:handshake\/o-[a-z0-9]{10,32}\/[a-z_]{1,32}\/h-[0-9a-z]{8,32}/,
  )

export type HandshakeArn = z.infer<typeof HandshakeArnSchema>

export const HandshakePartyIdSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(64)

export type HandshakePartyId = z.infer<typeof HandshakePartyIdSchema>

export const HandshakePartyTypeSchema = z.enum(['ACCOUNT', 'ORGANIZATION', 'EMAIL'])

export type HandshakePartyType = z.infer<typeof HandshakePartyTypeSchema>

export const HandshakePartySchema = z
  .object({
    Id: z.intersection(
      HandshakePartyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier (ID) for the party.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        }),
    ),
    Type: z.intersection(
      HandshakePartyTypeSchema,
      z.any().meta({ description: 'The type of party.' }),
    ),
  })
  .meta({ description: 'Identifies a participant in a handshake.' })

export type HandshakeParty = z.infer<typeof HandshakePartySchema>

export const HandshakePartiesSchema = z.array(HandshakePartySchema)

export type HandshakeParties = z.infer<typeof HandshakePartiesSchema>

export const HandshakeStateSchema = z.enum([
  'REQUESTED',
  'OPEN',
  'CANCELED',
  'ACCEPTED',
  'DECLINED',
  'EXPIRED',
])

export type HandshakeState = z.infer<typeof HandshakeStateSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ActionTypeSchema = z.enum([
  'INVITE',
  'ENABLE_ALL_FEATURES',
  'APPROVE_ALL_FEATURES',
  'ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE',
])

export type ActionType = z.infer<typeof ActionTypeSchema>

export const HandshakeResourceValueSchema = z.string()

export type HandshakeResourceValue = z.infer<typeof HandshakeResourceValueSchema>

export const HandshakeResourceTypeSchema = z.enum([
  'ACCOUNT',
  'ORGANIZATION',
  'ORGANIZATION_FEATURE_SET',
  'EMAIL',
  'MASTER_EMAIL',
  'MASTER_NAME',
  'NOTES',
  'PARENT_HANDSHAKE',
])

export type HandshakeResourceType = z.infer<typeof HandshakeResourceTypeSchema>

type HandshakeResourcesType = z.infer<typeof HandshakeResourceSchema>[]

export const HandshakeResourcesSchema: z.ZodType<HandshakeResourcesType> = z.array(
  z.lazy(() => HandshakeResourceSchema),
)

export type HandshakeResources = z.infer<typeof HandshakeResourcesSchema>

type HandshakeResourceType2 = {
  Value?: z.infer<typeof HandshakeResourceValueSchema> & { [key: string]: unknown }
  Type?: z.infer<typeof HandshakeResourceTypeSchema> & { [key: string]: unknown }
  Resources?: z.infer<typeof HandshakeResourcesSchema> & { [key: string]: unknown }
}

export const HandshakeResourceSchema: z.ZodType<HandshakeResourceType2> = z
  .object({
    Value: z
      .intersection(
        HandshakeResourceValueSchema,
        z
          .any()
          .meta({
            description:
              'The information that is passed to the other party in the handshake. The format of the value string must match the requirements of the specified type.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        HandshakeResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of information being passed, specifying how the value is to be interpreted by the other party:</p> <ul> <li> <p> <code>ACCOUNT</code> - Specifies an Amazon Web Services account ID number.</p> </li> <li> <p> <code>ORGANIZATION</code> - Specifies an organization ID number.</p> </li> <li> <p> <code>EMAIL</code> - Specifies the email address that is associated with the account that receives the handshake. </p> </li> <li> <p> <code>OWNER_EMAIL</code> - Specifies the email address associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>OWNER_NAME</code> - Specifies the name associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>NOTES</code> - Additional text provided by the handshake initiator and intended for the recipient to read.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        z.lazy(() => HandshakeResourcesSchema),
        z
          .any()
          .meta({
            description:
              'When needed, contains an additional array of <code>HandshakeResource</code> objects.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains additional data that is needed to process a handshake.' })

export type HandshakeResource = z.infer<typeof HandshakeResourceSchema>

export const HandshakeSchema = z
  .object({
    Id: z
      .intersection(
        HandshakeIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of a handshake. The originating account creates the ID when it initiates the handshake.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        HandshakeArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of a handshake.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Parties: z
      .intersection(
        HandshakePartiesSchema,
        z
          .any()
          .meta({
            description:
              'Information about the two accounts that are participating in the handshake.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        HandshakeStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current state of the handshake. Use the state to trace the flow of the handshake through the process from its creation to its acceptance. The meaning of each of the valid values is as follows:</p> <ul> <li> <p> <b>REQUESTED</b>: This handshake was sent to multiple recipients (applicable to only some handshake types) and not all recipients have responded yet. The request stays in this state until all recipients respond.</p> </li> <li> <p> <b>OPEN</b>: This handshake was sent to multiple recipients (applicable to only some policy types) and all recipients have responded, allowing the originator to complete the handshake action.</p> </li> <li> <p> <b>CANCELED</b>: This handshake is no longer active because it was canceled by the originating account.</p> </li> <li> <p> <b>ACCEPTED</b>: This handshake is complete because it has been accepted by the recipient.</p> </li> <li> <p> <b>DECLINED</b>: This handshake is no longer active because it was declined by the recipient account.</p> </li> <li> <p> <b>EXPIRED</b>: This handshake is no longer active because the originator did not receive a response of any kind from the recipient before the expiration time (15 days).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    RequestedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the handshake request was made.' }),
      )
      .exactOptional(),
    ExpirationTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the handshake expires. If the recipient of the handshake request fails to respond before the specified date and time, the handshake becomes inactive and is no longer valid.',
          }),
      )
      .exactOptional(),
    Action: z
      .intersection(
        ActionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of handshake, indicating what action occurs when the recipient accepts the handshake. The following handshake types are supported:</p> <ul> <li> <p> <b>INVITE</b>: This type of handshake represents a request to join an organization. It is always sent from the management account to only non-member accounts.</p> </li> <li> <p> <b>ENABLE_ALL_FEATURES</b>: This type of handshake represents a request to enable all features in an organization. It is always sent from the management account to only <i>invited</i> member accounts. Created accounts do not receive this because those accounts were created by the organization's management account and approval is inferred.</p> </li> <li> <p> <b>APPROVE_ALL_FEATURES</b>: This type of handshake is sent from the Organizations service when all member accounts have approved the <code>ENABLE_ALL_FEATURES</code> invitation. It is sent only to the management account and signals the master that it can finalize the process to enable all features.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        HandshakeResourcesSchema,
        z
          .any()
          .meta({ description: 'Additional information that is needed to process the handshake.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains information that must be exchanged to securely establish a relationship between two accounts (an <i>originator</i> and a <i>recipient</i>). For example, when a management account (the originator) invites another account (the recipient) to join its organization, the two accounts exchange information as a series of handshake requests and responses.</p> <p> <b>Note:</b> Handshakes that are <code>CANCELED</code>, <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>EXPIRED</code> show up in lists for only 30 days after entering that state After that they are deleted.</p>',
  })

export type Handshake = z.infer<typeof HandshakeSchema>

export const AcceptHandshakeResponseSchema = z
  .object({
    Handshake: z
      .intersection(
        HandshakeSchema,
        z
          .any()
          .meta({ description: 'A structure that contains details about the accepted handshake.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type AcceptHandshakeResponse = z.infer<typeof AcceptHandshakeResponseSchema>

export const AcceptHandshakeRequestSchema = z.object({
  HandshakeId: z.intersection(
    HandshakeIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the handshake that you want to accept.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
  ),
})

export type AcceptHandshakeRequest = z.infer<typeof AcceptHandshakeRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const AWSOrganizationsNotInUseExceptionSchema = z.any()

export type AWSOrganizationsNotInUseException = z.infer<
  typeof AWSOrganizationsNotInUseExceptionSchema
>

export const HandshakeConstraintViolationExceptionSchema = z.any()

export type HandshakeConstraintViolationException = z.infer<
  typeof HandshakeConstraintViolationExceptionSchema
>

export const HandshakeNotFoundExceptionSchema = z.any()

export type HandshakeNotFoundException = z.infer<typeof HandshakeNotFoundExceptionSchema>

export const InvalidHandshakeTransitionExceptionSchema = z.any()

export type InvalidHandshakeTransitionException = z.infer<
  typeof InvalidHandshakeTransitionExceptionSchema
>

export const HandshakeAlreadyInStateExceptionSchema = z.any()

export type HandshakeAlreadyInStateException = z.infer<
  typeof HandshakeAlreadyInStateExceptionSchema
>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const ServiceExceptionSchema = z.any()

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const AccessDeniedForDependencyExceptionSchema = z.any()

export type AccessDeniedForDependencyException = z.infer<
  typeof AccessDeniedForDependencyExceptionSchema
>

export const PolicyIdSchema = z
  .string()
  .regex(/^p-[0-9a-zA-Z_]{8,128}$/)
  .max(130)

export type PolicyId = z.infer<typeof PolicyIdSchema>

export const PolicyTargetIdSchema = z
  .string()
  .regex(/^(r-[0-9a-z]{4,32})|(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/)
  .max(100)

export type PolicyTargetId = z.infer<typeof PolicyTargetIdSchema>

export const AttachPolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the policy that you want to attach to the target. You can get the ID for the policy by calling the <a>ListPolicies</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
  ),
  TargetId: z.intersection(
    PolicyTargetIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root, OU, or account that you want to attach the policy to. You can get the ID by calling the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
})

export type AttachPolicyRequest = z.infer<typeof AttachPolicyRequestSchema>

export const ConstraintViolationExceptionSchema = z.any()

export type ConstraintViolationException = z.infer<typeof ConstraintViolationExceptionSchema>

export const DuplicatePolicyAttachmentExceptionSchema = z.any()

export type DuplicatePolicyAttachmentException = z.infer<
  typeof DuplicatePolicyAttachmentExceptionSchema
>

export const PolicyNotFoundExceptionSchema = z.any()

export type PolicyNotFoundException = z.infer<typeof PolicyNotFoundExceptionSchema>

export const PolicyTypeNotEnabledExceptionSchema = z.any()

export type PolicyTypeNotEnabledException = z.infer<typeof PolicyTypeNotEnabledExceptionSchema>

export const TargetNotFoundExceptionSchema = z.any()

export type TargetNotFoundException = z.infer<typeof TargetNotFoundExceptionSchema>

export const UnsupportedAPIEndpointExceptionSchema = z.any()

export type UnsupportedAPIEndpointException = z.infer<typeof UnsupportedAPIEndpointExceptionSchema>

export const PolicyChangesInProgressExceptionSchema = z.any()

export type PolicyChangesInProgressException = z.infer<
  typeof PolicyChangesInProgressExceptionSchema
>

export const CancelHandshakeResponseSchema = z
  .object({
    Handshake: z
      .intersection(
        HandshakeSchema,
        z
          .any()
          .meta({
            description: 'A structure that contains details about the handshake that you canceled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type CancelHandshakeResponse = z.infer<typeof CancelHandshakeResponseSchema>

export const CancelHandshakeRequestSchema = z.object({
  HandshakeId: z.intersection(
    HandshakeIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the handshake that you want to cancel. You can get the ID from the <a>ListHandshakesForOrganization</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
  ),
})

export type CancelHandshakeRequest = z.infer<typeof CancelHandshakeRequestSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .max(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const CloseAccountRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          'Retrieves the Amazon Web Services account Id for the current <code>CloseAccount</code> API request. ',
      }),
  ),
})

export type CloseAccountRequest = z.infer<typeof CloseAccountRequestSchema>

export const AccountAlreadyClosedExceptionSchema = z.any()

export type AccountAlreadyClosedException = z.infer<typeof AccountAlreadyClosedExceptionSchema>

export const AccountNotFoundExceptionSchema = z.any()

export type AccountNotFoundException = z.infer<typeof AccountNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const CreateAccountRequestIdSchema = z
  .string()
  .regex(/^car-[a-z0-9]{8,32}$/)
  .max(36)

export type CreateAccountRequestId = z.infer<typeof CreateAccountRequestIdSchema>

export const CreateAccountNameSchema = z
  .string()
  .regex(/[\u0020-\u007E]+/)
  .min(1)
  .max(50)

export type CreateAccountName = z.infer<typeof CreateAccountNameSchema>

export const CreateAccountStateSchema = z.enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type CreateAccountState = z.infer<typeof CreateAccountStateSchema>

export const CreateAccountFailureReasonSchema = z.enum([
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
])

export type CreateAccountFailureReason = z.infer<typeof CreateAccountFailureReasonSchema>

export const CreateAccountStatusSchema = z
  .object({
    Id: z
      .intersection(
        CreateAccountRequestIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) that references this request. You get this value from the response of the initial <a>CreateAccount</a> request to create the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
          }),
      )
      .exactOptional(),
    AccountName: z
      .intersection(
        CreateAccountNameSchema,
        z.any().meta({ description: 'The account name given to the account when it was created.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CreateAccountStateSchema,
        z
          .any()
          .meta({
            description:
              'The status of the asynchronous request to create an Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    RequestedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time that the request was made for the account creation.',
          }),
      )
      .exactOptional(),
    CompletedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the account was created and the request completed.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the account was created successfully, the unique identifier (ID) of the new account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
          }),
      )
      .exactOptional(),
    GovCloudAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'If the account was created successfully, the unique identifier (ID) of the new account in the Amazon Web Services GovCloud (US) Region.',
          }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        CreateAccountFailureReasonSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the request failed, a description of the reason for the failure.</p> <ul> <li> <p>ACCOUNT_LIMIT_EXCEEDED: The account couldn't be created because you reached the limit on the number of accounts in your organization.</p> </li> <li> <p>CONCURRENT_ACCOUNT_MODIFICATION: You already submitted a request with the same information.</p> </li> <li> <p>EMAIL_ALREADY_EXISTS: The account could not be created because another Amazon Web Services account with that email address already exists.</p> </li> <li> <p>FAILED_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization failed to receive business license validation.</p> </li> <li> <p>GOVCLOUD_ACCOUNT_ALREADY_EXISTS: The account in the Amazon Web Services GovCloud (US) Region could not be created because this Region already includes an account with that email address.</p> </li> <li> <p>IDENTITY_INVALID_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization can't complete business license validation because it doesn't have valid identity data.</p> </li> <li> <p>INVALID_ADDRESS: The account could not be created because the address you provided is not valid.</p> </li> <li> <p>INVALID_EMAIL: The account could not be created because the email address you provided is not valid.</p> </li> <li> <p>INVALID_PAYMENT_INSTRUMENT: The Amazon Web Services account that owns your organization does not have a supported payment method associated with the account. Amazon Web Services does not support cards issued by financial institutions in Russia or Belarus. For more information, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-general.html\">Managing your Amazon Web Services payments</a>.</p> </li> <li> <p>INTERNAL_FAILURE: The account could not be created because of an internal failure. Try again later. If the problem persists, contact Amazon Web Services Customer Support.</p> </li> <li> <p>MISSING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has not received Business Validation.</p> </li> <li> <p> MISSING_PAYMENT_INSTRUMENT: You must configure the management account with a valid payment method, such as a credit card.</p> </li> <li> <p>PENDING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization is still in the process of completing business license validation.</p> </li> <li> <p>UNKNOWN_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has an unknown issue with business license validation.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the status about a <a>CreateAccount</a> or <a>CreateGovCloudAccount</a> request to create an Amazon Web Services account or an Amazon Web Services GovCloud (US) account in an organization.',
  })

export type CreateAccountStatus = z.infer<typeof CreateAccountStatusSchema>

export const CreateAccountResponseSchema = z
  .object({
    CreateAccountStatus: z
      .intersection(
        CreateAccountStatusSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains details about the request to create an account. This response structure might not be fully populated when you first receive it because account creation is an asynchronous process. You can pass the returned <code>CreateAccountStatus</code> ID as a parameter to <a>DescribeCreateAccountStatus</a> to get status about the progress of the request at later times. You can also check the CloudTrail log for the <code>CreateAccountResult</code> event. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_monitoring.html">Monitoring the Activity in Your Organization</a> in the <i>Organizations User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      { CreateAccountStatus: { Id: 'car-examplecreateaccountrequestid111', State: 'IN_PROGRESS' } },
    ],
  })

export type CreateAccountResponse = z.infer<typeof CreateAccountResponseSchema>

export const EmailSchema = z
  .string()
  .regex(/[^\s@]+@[^\s@]+\.[^\s@]+/)
  .min(6)
  .max(64)

export type Email = z.infer<typeof EmailSchema>

export const RoleNameSchema = z
  .string()
  .regex(/[\w+=,.@-]{1,64}/)
  .max(64)

export type RoleName = z.infer<typeof RoleNameSchema>

export const IAMUserAccessToBillingSchema = z.enum(['ALLOW', 'DENY'])

export type IAMUserAccessToBilling = z.infer<typeof IAMUserAccessToBillingSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key identifier, or name, of the tag.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
        }),
    ),
  })
  .meta({
    description:
      '<p>A custom key-value pair associated with a resource within your organization.</p> <p>You can attach tags to any of the following organization resources.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Organization root</p> </li> <li> <p>Policy</p> </li> </ul>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const CreateAccountRequestSchema = z.object({
  Email: z.intersection(
    EmailSchema,
    z
      .any()
      .meta({
        description:
          "<p>The email address of the owner to assign to the new member account. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address.</p>",
      }),
  ),
  AccountName: z.intersection(
    CreateAccountNameSchema,
    z.any().meta({ description: 'The friendly name of the member account.' }),
  ),
  RoleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of an IAM role that Organizations automatically preconfigures in the new member account. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> </p> </li> <li> <p>Steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide</i> </p> </li> </ul> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
        }),
    )
    .exactOptional(),
  IamUserAccessToBilling: z
    .intersection(
      IAMUserAccessToBillingSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set to <code>ALLOW</code>, the new account enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>.</p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the newly created account. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateAccountRequest = z.infer<typeof CreateAccountRequestSchema>

export const FinalizingOrganizationExceptionSchema = z.any()

export type FinalizingOrganizationException = z.infer<typeof FinalizingOrganizationExceptionSchema>

export const CreateGovCloudAccountResponseSchema = z.object({
  CreateAccountStatus: CreateAccountStatusSchema.exactOptional(),
})

export type CreateGovCloudAccountResponse = z.infer<typeof CreateGovCloudAccountResponseSchema>

export const CreateGovCloudAccountRequestSchema = z.object({
  Email: z.intersection(
    EmailSchema,
    z
      .any()
      .meta({
        description:
          "<p>Specifies the email address of the owner to assign to the new member account in the commercial Region. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address. Like all request parameters for <code>CreateGovCloudAccount</code>, the request for the email address for the Amazon Web Services GovCloud (US) account originates from the commercial Region, not from the Amazon Web Services GovCloud (US) Region.</p>",
      }),
  ),
  AccountName: z.intersection(
    CreateAccountNameSchema,
    z
      .any()
      .meta({
        description:
          "<p>The friendly name of the member account. </p> <p>The account name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.) You can't separate characters with a dash (–).</p>",
      }),
  ),
  RoleName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>(Optional)</p> <p>The name of an IAM role that Organizations automatically preconfigures in the new member accounts in both the Amazon Web Services GovCloud (US) Region and in the commercial Region. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> and steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide.</i> </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
        }),
    )
    .exactOptional(),
  IamUserAccessToBilling: z
    .intersection(
      IAMUserAccessToBillingSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set to <code>ALLOW</code>, the new linked account in the commercial Region enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide.</i> </p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the newly created account. These tags are attached to the commercial account associated with the GovCloud account, and not to the GovCloud account itself. To add tags to the actual GovCloud account, call the <a>TagResource</a> operation in the GovCloud region after the new GovCloud account exists.</p> <p>For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateGovCloudAccountRequest = z.infer<typeof CreateGovCloudAccountRequestSchema>

export const OrganizationIdSchema = z.string().regex(/^o-[a-z0-9]{10,32}$/)

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const OrganizationArnSchema = z
  .string()
  .regex(/^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32}/)

export type OrganizationArn = z.infer<typeof OrganizationArnSchema>

export const OrganizationFeatureSetSchema = z.enum(['ALL', 'CONSOLIDATED_BILLING'])

export type OrganizationFeatureSet = z.infer<typeof OrganizationFeatureSetSchema>

export const AccountArnSchema = z
  .string()
  .regex(/^arn:aws:organizations::\d{12}:account\/o-[a-z0-9]{10,32}\/\d{12}/)

export type AccountArn = z.infer<typeof AccountArnSchema>

export const PolicyTypeSchema = z.enum([
  'SERVICE_CONTROL_POLICY',
  'TAG_POLICY',
  'BACKUP_POLICY',
  'AISERVICES_OPT_OUT_POLICY',
])

export type PolicyType = z.infer<typeof PolicyTypeSchema>

export const PolicyTypeStatusSchema = z.enum(['ENABLED', 'PENDING_ENABLE', 'PENDING_DISABLE'])

export type PolicyTypeStatus = z.infer<typeof PolicyTypeStatusSchema>

export const PolicyTypeSummarySchema = z
  .object({
    Type: z
      .intersection(PolicyTypeSchema, z.any().meta({ description: 'The name of the policy type.' }))
      .exactOptional(),
    Status: z
      .intersection(
        PolicyTypeStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the policy type as it relates to the associated root. To attach a policy of the specified type to a root or to an OU or account in that root, it must be available in the organization and enabled for that root.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about a policy type and its status in the associated root.',
  })

export type PolicyTypeSummary = z.infer<typeof PolicyTypeSummarySchema>

export const PolicyTypesSchema = z.array(PolicyTypeSummarySchema)

export type PolicyTypes = z.infer<typeof PolicyTypesSchema>

export const OrganizationSchema = z
  .object({
    Id: z
      .intersection(
        OrganizationIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organization ID string requires "o-" followed by from 10 to 32 lowercase letters or digits.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        OrganizationArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of an organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    FeatureSet: z
      .intersection(
        OrganizationFeatureSetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the functionality that currently is available to the organization. If set to "ALL", then all features are enabled and policies can be applied to accounts in the organization. If set to "CONSOLIDATED_BILLING", then only consolidated billing functionality is available. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">Enabling All Features in Your Organization</a> in the <i>Organizations User Guide</i>.',
          }),
      )
      .exactOptional(),
    MasterAccountArn: z
      .intersection(
        AccountArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the account that is designated as the management account for the organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    MasterAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of the management account of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
          }),
      )
      .exactOptional(),
    MasterAccountEmail: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'The email address that is associated with the Amazon Web Services account that is designated as the management account for the organization.',
          }),
      )
      .exactOptional(),
    AvailablePolicyTypes: z
      .intersection(
        PolicyTypesSchema,
        z
          .any()
          .meta({
            description:
              "<important> <p>Do not use. This field is deprecated and doesn't provide complete information about the policies in your organization.</p> </important> <p>To determine the policies that are enabled and available for use in your organization, use the <a>ListRoots</a> operation instead.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about an organization. An organization is a collection of accounts that are centrally managed together using consolidated billing, organized hierarchically with organizational units (OUs), and controlled with policies .',
  })

export type Organization = z.infer<typeof OrganizationSchema>

export const CreateOrganizationResponseSchema = z
  .object({
    Organization: z
      .intersection(
        OrganizationSchema,
        z
          .any()
          .meta({
            description: 'A structure that contains details about the newly created organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Organization: {
          Arn: 'arn:aws:organizations::111111111111:organization/o-exampleorgid',
          AvailablePolicyTypes: [],
          FeatureSet: 'CONSOLIDATED_BILLING',
          Id: 'o-exampleorgid',
          MasterAccountArn:
            'arn:aws:organizations::111111111111:account/o-exampleorgid/111111111111',
          MasterAccountEmail: 'bill@example.com',
          MasterAccountId: '111111111111',
        },
      },
    ],
  })

export type CreateOrganizationResponse = z.infer<typeof CreateOrganizationResponseSchema>

export const CreateOrganizationRequestSchema = z.object({
  FeatureSet: z
    .intersection(
      OrganizationFeatureSetSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the feature set supported by the new organization. Each feature set supports different levels of functionality.</p> <ul> <li> <p> <code>CONSOLIDATED_BILLING</code>: All member accounts have their bills consolidated to and paid by the management account. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-cb-only">Consolidated billing</a> in the <i>Organizations User Guide.</i> </p> <p> The consolidated billing feature subset isn\'t available for organizations in the Amazon Web Services GovCloud (US) Region.</p> </li> <li> <p> <code>ALL</code>: In addition to all the features supported by the consolidated billing feature set, the management account can also apply any policy type to any member account in the organization. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-all">All features</a> in the <i>Organizations User Guide.</i> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateOrganizationRequest = z.infer<typeof CreateOrganizationRequestSchema>

export const AlreadyInOrganizationExceptionSchema = z.any()

export type AlreadyInOrganizationException = z.infer<typeof AlreadyInOrganizationExceptionSchema>

export const OrganizationalUnitIdSchema = z
  .string()
  .regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/)
  .max(68)

export type OrganizationalUnitId = z.infer<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitArnSchema = z
  .string()
  .regex(/^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}/)

export type OrganizationalUnitArn = z.infer<typeof OrganizationalUnitArnSchema>

export const OrganizationalUnitNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(128)

export type OrganizationalUnitName = z.infer<typeof OrganizationalUnitNameSchema>

export const OrganizationalUnitSchema = z
  .object({
    Id: z
      .intersection(
        OrganizationalUnitIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) associated with this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        OrganizationalUnitArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of this OU.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        OrganizationalUnitNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The friendly name of this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about an organizational unit (OU). An OU is a container of Amazon Web Services accounts within a root of an organization. Policies that are attached to an OU apply to all accounts contained in that OU and in any child OUs.',
  })

export type OrganizationalUnit = z.infer<typeof OrganizationalUnitSchema>

export const CreateOrganizationalUnitResponseSchema = z
  .object({
    OrganizationalUnit: z
      .intersection(
        OrganizationalUnitSchema,
        z
          .any()
          .meta({ description: 'A structure that contains details about the newly created OU.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        OrganizationalUnit: {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'AccountingOU',
        },
      },
    ],
  })

export type CreateOrganizationalUnitResponse = z.infer<
  typeof CreateOrganizationalUnitResponseSchema
>

export const ParentIdSchema = z
  .string()
  .regex(/^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/)
  .max(100)

export type ParentId = z.infer<typeof ParentIdSchema>

export const CreateOrganizationalUnitRequestSchema = z.object({
  ParentId: z.intersection(
    ParentIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the parent root or OU that you want to create the new OU in.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
  Name: z.intersection(
    OrganizationalUnitNameSchema,
    z.any().meta({ description: 'The friendly name to assign to the new OU.' }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the newly created OU. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an OU, then the entire request fails and the OU is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreateOrganizationalUnitRequest = z.infer<typeof CreateOrganizationalUnitRequestSchema>

export const DuplicateOrganizationalUnitExceptionSchema = z.any()

export type DuplicateOrganizationalUnitException = z.infer<
  typeof DuplicateOrganizationalUnitExceptionSchema
>

export const ParentNotFoundExceptionSchema = z.any()

export type ParentNotFoundException = z.infer<typeof ParentNotFoundExceptionSchema>

export const PolicyArnSchema = z
  .string()
  .regex(
    /^(arn:aws:organizations::\d{12}:policy\/o-[a-z0-9]{10,32}\/[0-9a-z_]+\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\/[0-9a-z_]+\/p-[0-9a-zA-Z_]{10,128})/,
  )

export type PolicyArn = z.infer<typeof PolicyArnSchema>

export const PolicyNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(128)

export type PolicyName = z.infer<typeof PolicyNameSchema>

export const PolicyDescriptionSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(512)

export type PolicyDescription = z.infer<typeof PolicyDescriptionSchema>

export const AwsManagedPolicySchema = z.boolean()

export type AwsManagedPolicy = z.infer<typeof AwsManagedPolicySchema>

export const PolicySummarySchema = z
  .object({
    Id: z
      .intersection(
        PolicyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        PolicyArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the policy.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        PolicyNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The friendly name of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        PolicyDescriptionSchema,
        z.any().meta({ description: 'The description of the policy.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(PolicyTypeSchema, z.any().meta({ description: 'The type of policy.' }))
      .exactOptional(),
    AwsManaged: z
      .intersection(
        AwsManagedPolicySchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that indicates whether the specified policy is an Amazon Web Services managed policy. If true, then you can attach the policy to roots, OUs, or accounts, but you cannot edit it.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a policy, but does not include the content. To see the content of a policy, see <a>DescribePolicy</a>.',
  })

export type PolicySummary = z.infer<typeof PolicySummarySchema>

export const PolicyContentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(1000000)

export type PolicyContent = z.infer<typeof PolicyContentSchema>

export const PolicySchema = z
  .object({
    PolicySummary: z
      .intersection(
        PolicySummarySchema,
        z
          .any()
          .meta({ description: 'A structure that contains additional details about the policy.' }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        PolicyContentSchema,
        z.any().meta({ description: 'The text content of the policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains rules to be applied to the affected accounts. Policies can be attached directly to accounts, or to roots and OUs to affect all accounts in those hierarchies.',
  })

export type Policy = z.infer<typeof PolicySchema>

export const CreatePolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({
            description: 'A structure that contains details about the newly created policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type CreatePolicyResponse = z.infer<typeof CreatePolicyResponseSchema>

export const CreatePolicyRequestSchema = z.object({
  Content: z.intersection(
    PolicyContentSchema,
    z
      .any()
      .meta({
        description:
          'The policy text content to add to the new policy. The text that you supply must adhere to the rules of the policy type you specify in the <code>Type</code> parameter.',
      }),
  ),
  Description: z.intersection(
    PolicyDescriptionSchema,
    z.any().meta({ description: 'An optional description to assign to the policy.' }),
  ),
  Name: z.intersection(
    PolicyNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>The friendly name to assign to the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
      }),
  ),
  Type: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of policy to create. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the newly created policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for a policy, then the entire request fails and the policy is not created.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type CreatePolicyRequest = z.infer<typeof CreatePolicyRequestSchema>

export const DuplicatePolicyExceptionSchema = z.any()

export type DuplicatePolicyException = z.infer<typeof DuplicatePolicyExceptionSchema>

export const MalformedPolicyDocumentExceptionSchema = z.any()

export type MalformedPolicyDocumentException = z.infer<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const PolicyTypeNotAvailableForOrganizationExceptionSchema = z.any()

export type PolicyTypeNotAvailableForOrganizationException = z.infer<
  typeof PolicyTypeNotAvailableForOrganizationExceptionSchema
>

export const DeclineHandshakeResponseSchema = z
  .object({
    Handshake: z
      .intersection(
        HandshakeSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains details about the declined handshake. The state is updated to show the value <code>DECLINED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DeclineHandshakeResponse = z.infer<typeof DeclineHandshakeResponseSchema>

export const DeclineHandshakeRequestSchema = z.object({
  HandshakeId: z.intersection(
    HandshakeIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the handshake that you want to decline. You can get the ID from the <a>ListHandshakesForAccount</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
  ),
})

export type DeclineHandshakeRequest = z.infer<typeof DeclineHandshakeRequestSchema>

export const OrganizationNotEmptyExceptionSchema = z.any()

export type OrganizationNotEmptyException = z.infer<typeof OrganizationNotEmptyExceptionSchema>

export const DeleteOrganizationalUnitRequestSchema = z.object({
  OrganizationalUnitId: z.intersection(
    OrganizationalUnitIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the organizational unit that you want to delete. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
      }),
  ),
})

export type DeleteOrganizationalUnitRequest = z.infer<typeof DeleteOrganizationalUnitRequestSchema>

export const OrganizationalUnitNotEmptyExceptionSchema = z.any()

export type OrganizationalUnitNotEmptyException = z.infer<
  typeof OrganizationalUnitNotEmptyExceptionSchema
>

export const OrganizationalUnitNotFoundExceptionSchema = z.any()

export type OrganizationalUnitNotFoundException = z.infer<
  typeof OrganizationalUnitNotFoundExceptionSchema
>

export const DeletePolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the policy that you want to delete. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
  ),
})

export type DeletePolicyRequest = z.infer<typeof DeletePolicyRequestSchema>

export const PolicyInUseExceptionSchema = z.any()

export type PolicyInUseException = z.infer<typeof PolicyInUseExceptionSchema>

export const ResourcePolicyNotFoundExceptionSchema = z.any()

export type ResourcePolicyNotFoundException = z.infer<typeof ResourcePolicyNotFoundExceptionSchema>

export const ServicePrincipalSchema = z
  .string()
  .regex(/[\w+=,.@-]*/)
  .min(1)
  .max(128)

export type ServicePrincipal = z.infer<typeof ServicePrincipalSchema>

export const DeregisterDelegatedAdministratorRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The account ID number of the member account in the organization that you want to deregister as a delegated administrator.',
      }),
  ),
  ServicePrincipal: z.intersection(
    ServicePrincipalSchema,
    z
      .any()
      .meta({
        description:
          '<p>The service principal name of an Amazon Web Services service for which the account is a delegated administrator.</p> <p>Delegated administrator privileges are revoked for only the specified Amazon Web Services service from the member account. If the specified service is the only service for which the member account is a delegated administrator, the operation also revokes Organizations read action permissions.</p>',
      }),
  ),
})

export type DeregisterDelegatedAdministratorRequest = z.infer<
  typeof DeregisterDelegatedAdministratorRequestSchema
>

export const AccountNotRegisteredExceptionSchema = z.any()

export type AccountNotRegisteredException = z.infer<typeof AccountNotRegisteredExceptionSchema>

export const AccountNameSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(128)

export type AccountName = z.infer<typeof AccountNameSchema>

export const AccountStatusSchema = z.enum(['ACTIVE', 'SUSPENDED', 'PENDING_CLOSURE'])

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const AccountJoinedMethodSchema = z.enum(['INVITED', 'CREATED'])

export type AccountJoinedMethod = z.infer<typeof AccountJoinedMethodSchema>

export const AccountSchema = z
  .object({
    Id: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        AccountArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the account.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              '<p>The email address associated with the Amazon Web Services account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for this parameter is a string of characters that represents a standard internet email address.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AccountNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The friendly name of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AccountStatusSchema,
        z.any().meta({ description: 'The status of the account in the organization.' }),
      )
      .exactOptional(),
    JoinedMethod: z
      .intersection(
        AccountJoinedMethodSchema,
        z.any().meta({ description: 'The method by which the account joined the organization.' }),
      )
      .exactOptional(),
    JoinedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the account became a part of the organization.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about an Amazon Web Services account that is a member of an organization.',
  })

export type Account = z.infer<typeof AccountSchema>

export const DescribeAccountResponseSchema = z
  .object({
    Account: z
      .intersection(
        AccountSchema,
        z
          .any()
          .meta({
            description: 'A structure that contains information about the requested account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Account: {
          Arn: 'arn:aws:organizations::111111111111:account/o-exampleorgid/555555555555',
          Email: 'anika@example.com',
          Id: '555555555555',
          Name: 'Beta Account',
        },
      },
    ],
  })

export type DescribeAccountResponse = z.infer<typeof DescribeAccountResponseSchema>

export const DescribeAccountRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the Amazon Web Services account that you want information about. You can get the ID from the <a>ListAccounts</a> or <a>ListAccountsForParent</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
      }),
  ),
})

export type DescribeAccountRequest = z.infer<typeof DescribeAccountRequestSchema>

export const DescribeCreateAccountStatusResponseSchema = z
  .object({
    CreateAccountStatus: z
      .intersection(
        CreateAccountStatusSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains the current status of an account creation request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        CreateAccountStatus: {
          AccountId: '333333333333',
          Id: 'car-exampleaccountcreationrequestid',
          State: 'SUCCEEDED',
        },
      },
    ],
  })

export type DescribeCreateAccountStatusResponse = z.infer<
  typeof DescribeCreateAccountStatusResponseSchema
>

export const DescribeCreateAccountStatusRequestSchema = z.object({
  CreateAccountRequestId: z.intersection(
    CreateAccountRequestIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the <code>Id</code> value that uniquely identifies the <code>CreateAccount</code> request. You can get the value from the <code>CreateAccountStatus.Id</code> response in an earlier <a>CreateAccount</a> request, or from the <a>ListCreateAccountStatus</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
  ),
})

export type DescribeCreateAccountStatusRequest = z.infer<
  typeof DescribeCreateAccountStatusRequestSchema
>

export const CreateAccountStatusNotFoundExceptionSchema = z.any()

export type CreateAccountStatusNotFoundException = z.infer<
  typeof CreateAccountStatusNotFoundExceptionSchema
>

export const EffectivePolicyTypeSchema = z.enum([
  'TAG_POLICY',
  'BACKUP_POLICY',
  'AISERVICES_OPT_OUT_POLICY',
])

export type EffectivePolicyType = z.infer<typeof EffectivePolicyTypeSchema>

export const EffectivePolicySchema = z
  .object({
    PolicyContent: z
      .intersection(
        PolicyContentSchema,
        z.any().meta({ description: 'The text content of the policy.' }),
      )
      .exactOptional(),
    LastUpdatedTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time of the last update to this policy.' }),
      )
      .exactOptional(),
    TargetId: z
      .intersection(
        PolicyTargetIdSchema,
        z.any().meta({ description: 'The account ID of the policy target. ' }),
      )
      .exactOptional(),
    PolicyType: z
      .intersection(EffectivePolicyTypeSchema, z.any().meta({ description: 'The policy type.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains rules to be applied to the affected accounts. The effective policy is the aggregation of any policies the account inherits, plus any policy directly attached to the account.',
  })

export type EffectivePolicy = z.infer<typeof EffectivePolicySchema>

export const DescribeEffectivePolicyResponseSchema = z.object({
  EffectivePolicy: z
    .intersection(
      EffectivePolicySchema,
      z.any().meta({ description: 'The contents of the effective policy.' }),
    )
    .exactOptional(),
})

export type DescribeEffectivePolicyResponse = z.infer<typeof DescribeEffectivePolicyResponseSchema>

export const DescribeEffectivePolicyRequestSchema = z.object({
  PolicyType: z.intersection(
    EffectivePolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of policy that you want information about. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
  ),
  TargetId: z
    .intersection(
      PolicyTargetIdSchema,
      z
        .any()
        .meta({
          description:
            "When you're signed in as the management account, specify the ID of the account that you want details about. Specifying an organization root or organizational unit (OU) as the target is not supported.",
        }),
    )
    .exactOptional(),
})

export type DescribeEffectivePolicyRequest = z.infer<typeof DescribeEffectivePolicyRequestSchema>

export const EffectivePolicyNotFoundExceptionSchema = z.any()

export type EffectivePolicyNotFoundException = z.infer<
  typeof EffectivePolicyNotFoundExceptionSchema
>

export const DescribeHandshakeResponseSchema = z
  .object({
    Handshake: z
      .intersection(
        HandshakeSchema,
        z
          .any()
          .meta({
            description: 'A structure that contains information about the specified handshake.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribeHandshakeResponse = z.infer<typeof DescribeHandshakeResponseSchema>

export const DescribeHandshakeRequestSchema = z.object({
  HandshakeId: z.intersection(
    HandshakeIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the handshake that you want information about. You can get the ID from the original call to <a>InviteAccountToOrganization</a>, or from a call to <a>ListHandshakesForAccount</a> or <a>ListHandshakesForOrganization</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
  ),
})

export type DescribeHandshakeRequest = z.infer<typeof DescribeHandshakeRequestSchema>

export const DescribeOrganizationResponseSchema = z
  .object({
    Organization: z
      .intersection(
        OrganizationSchema,
        z
          .any()
          .meta({
            description:
              "<p>A structure that contains information about the organization.</p> <important> <p>The <code>AvailablePolicyTypes</code> part of the response is deprecated, and you shouldn't use it in your apps. It doesn't include any policy type supported by Organizations other than SCPs. To determine which policy types are enabled in your organization, use the <code> <a>ListRoots</a> </code> operation.</p> </important>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Organization: {
          Arn: 'arn:aws:organizations::111111111111:organization/o-exampleorgid',
          AvailablePolicyTypes: [{ Status: 'ENABLED', Type: 'SERVICE_CONTROL_POLICY' }],
          FeatureSet: 'ALL',
          Id: 'o-exampleorgid',
          MasterAccountArn:
            'arn:aws:organizations::111111111111:account/o-exampleorgid/111111111111',
          MasterAccountEmail: 'bill@example.com',
        },
      },
    ],
  })

export type DescribeOrganizationResponse = z.infer<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationalUnitResponseSchema = z
  .object({
    OrganizationalUnit: z
      .intersection(
        OrganizationalUnitSchema,
        z.any().meta({ description: 'A structure that contains details about the specified OU.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        OrganizationalUnit: {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'Accounting Group',
        },
      },
    ],
  })

export type DescribeOrganizationalUnitResponse = z.infer<
  typeof DescribeOrganizationalUnitResponseSchema
>

export const DescribeOrganizationalUnitRequestSchema = z.object({
  OrganizationalUnitId: z.intersection(
    OrganizationalUnitIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the organizational unit that you want details about. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
      }),
  ),
})

export type DescribeOrganizationalUnitRequest = z.infer<
  typeof DescribeOrganizationalUnitRequestSchema
>

export const DescribePolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({ description: 'A structure that contains details about the specified policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type DescribePolicyResponse = z.infer<typeof DescribePolicyResponseSchema>

export const DescribePolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the policy that you want details about. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
  ),
})

export type DescribePolicyRequest = z.infer<typeof DescribePolicyRequestSchema>

export const ResourcePolicyIdSchema = z
  .string()
  .regex(/^rp-[0-9a-zA-Z_]{4,128}$/)
  .max(131)

export type ResourcePolicyId = z.infer<typeof ResourcePolicyIdSchema>

export const ResourcePolicyArnSchema = z
  .string()
  .regex(
    /^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\d{12}:resourcepolicy\/o-[a-z0-9]{10,32}\/rp-[0-9a-zA-Z_]{4,128}/,
  )

export type ResourcePolicyArn = z.infer<typeof ResourcePolicyArnSchema>

export const ResourcePolicySummarySchema = z
  .object({
    Id: z
      .intersection(
        ResourcePolicyIdSchema,
        z.any().meta({ description: 'The unique identifier (ID) of the resource policy.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ResourcePolicyArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource policy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure that contains resource policy ID and Amazon Resource Name (ARN).',
  })

export type ResourcePolicySummary = z.infer<typeof ResourcePolicySummarySchema>

export const ResourcePolicyContentSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(1)
  .max(40000)

export type ResourcePolicyContent = z.infer<typeof ResourcePolicyContentSchema>

export const ResourcePolicySchema = z
  .object({
    ResourcePolicySummary: z
      .intersection(
        ResourcePolicySummarySchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains resource policy ID and Amazon Resource Name (ARN).',
          }),
      )
      .exactOptional(),
    Content: z
      .intersection(
        ResourcePolicyContentSchema,
        z.any().meta({ description: 'The policy text of the resource policy.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure that contains details about a resource policy.' })

export type ResourcePolicy = z.infer<typeof ResourcePolicySchema>

export const DescribeResourcePolicyResponseSchema = z.object({
  ResourcePolicy: z
    .intersection(
      ResourcePolicySchema,
      z.any().meta({ description: 'A structure that contains details about the resource policy.' }),
    )
    .exactOptional(),
})

export type DescribeResourcePolicyResponse = z.infer<typeof DescribeResourcePolicyResponseSchema>

export const DetachPolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the policy you want to detach. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
  ),
  TargetId: z.intersection(
    PolicyTargetIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root, OU, or account that you want to detach the policy from. You can get the ID from the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
})

export type DetachPolicyRequest = z.infer<typeof DetachPolicyRequestSchema>

export const PolicyNotAttachedExceptionSchema = z.any()

export type PolicyNotAttachedException = z.infer<typeof PolicyNotAttachedExceptionSchema>

export const DisableAWSServiceAccessRequestSchema = z.object({
  ServicePrincipal: z.intersection(
    ServicePrincipalSchema,
    z
      .any()
      .meta({
        description:
          'The service principal name of the Amazon Web Services service for which you want to disable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
      }),
  ),
})

export type DisableAWSServiceAccessRequest = z.infer<typeof DisableAWSServiceAccessRequestSchema>

export const RootIdSchema = z
  .string()
  .regex(/^r-[0-9a-z]{4,32}$/)
  .max(34)

export type RootId = z.infer<typeof RootIdSchema>

export const RootArnSchema = z
  .string()
  .regex(/^arn:aws:organizations::\d{12}:root\/o-[a-z0-9]{10,32}\/r-[0-9a-z]{4,32}/)

export type RootArn = z.infer<typeof RootArnSchema>

export const RootNameSchema = z.string().min(1).max(128)

export type RootName = z.infer<typeof RootNameSchema>

export const RootSchema = z
  .object({
    Id: z
      .intersection(
        RootIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) for the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        RootArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the root.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        RootNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The friendly name of the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          }),
      )
      .exactOptional(),
    PolicyTypes: z
      .intersection(
        PolicyTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The types of policies that are currently enabled for the root and therefore can be attached to the root or to its OUs or accounts.</p> <note> <p>Even if a policy type is shown as available in the organization, you can separately enable and disable them at the root level by using <a>EnablePolicyType</a> and <a>DisablePolicyType</a>. Use <a>DescribeOrganization</a> to see the availability of the policy types in that organization.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains details about a root. A root is a top-level parent node in the hierarchy of an organization that can contain organizational units (OUs) and accounts. The root contains every Amazon Web Services account in the organization.',
  })

export type Root = z.infer<typeof RootSchema>

export const DisablePolicyTypeResponseSchema = z
  .object({
    Root: z
      .intersection(
        RootSchema,
        z
          .any()
          .meta({
            description:
              'A structure that shows the root with the updated list of enabled policy types.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Root: {
          Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
          Id: 'r-examplerootid111',
          Name: 'Root',
          PolicyTypes: [],
        },
      },
    ],
  })

export type DisablePolicyTypeResponse = z.infer<typeof DisablePolicyTypeResponseSchema>

export const DisablePolicyTypeRequestSchema = z.object({
  RootId: z.intersection(
    RootIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root in which you want to disable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
      }),
  ),
  PolicyType: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy type that you want to disable in this root. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
  ),
})

export type DisablePolicyTypeRequest = z.infer<typeof DisablePolicyTypeRequestSchema>

export const RootNotFoundExceptionSchema = z.any()

export type RootNotFoundException = z.infer<typeof RootNotFoundExceptionSchema>

export const EnableAWSServiceAccessRequestSchema = z.object({
  ServicePrincipal: z.intersection(
    ServicePrincipalSchema,
    z
      .any()
      .meta({
        description:
          'The service principal name of the Amazon Web Services service for which you want to enable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
      }),
  ),
})

export type EnableAWSServiceAccessRequest = z.infer<typeof EnableAWSServiceAccessRequestSchema>

export const EnableAllFeaturesResponseSchema = z
  .object({
    Handshake: z
      .intersection(
        HandshakeSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains details about the handshake created to support this request to enable all features in the organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type EnableAllFeaturesResponse = z.infer<typeof EnableAllFeaturesResponseSchema>

export const EnableAllFeaturesRequestSchema = z.object({})

export type EnableAllFeaturesRequest = z.infer<typeof EnableAllFeaturesRequestSchema>

export const EnablePolicyTypeResponseSchema = z
  .object({
    Root: z
      .intersection(
        RootSchema,
        z
          .any()
          .meta({
            description:
              'A structure that shows the root with the updated list of enabled policy types.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Root: {
          Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
          Id: 'r-examplerootid111',
          Name: 'Root',
          PolicyTypes: [{ Status: 'ENABLED', Type: 'SERVICE_CONTROL_POLICY' }],
        },
      },
    ],
  })

export type EnablePolicyTypeResponse = z.infer<typeof EnablePolicyTypeResponseSchema>

export const EnablePolicyTypeRequestSchema = z.object({
  RootId: z.intersection(
    RootIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root in which you want to enable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
      }),
  ),
  PolicyType: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The policy type that you want to enable. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
  ),
})

export type EnablePolicyTypeRequest = z.infer<typeof EnablePolicyTypeRequestSchema>

export const PolicyTypeAlreadyEnabledExceptionSchema = z.any()

export type PolicyTypeAlreadyEnabledException = z.infer<
  typeof PolicyTypeAlreadyEnabledExceptionSchema
>

export const InviteAccountToOrganizationResponseSchema = z
  .object({
    Handshake: z
      .intersection(
        HandshakeSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains details about the handshake that is created to support this invitation request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type InviteAccountToOrganizationResponse = z.infer<
  typeof InviteAccountToOrganizationResponseSchema
>

export const HandshakeNotesSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(1024)

export type HandshakeNotes = z.infer<typeof HandshakeNotesSchema>

export const InviteAccountToOrganizationRequestSchema = z.object({
  Target: z.intersection(
    HandshakePartySchema,
    z
      .any()
      .meta({
        description:
          '<p>The identifier (ID) of the Amazon Web Services account that you want to invite to join your organization. This is a JSON object that contains the following elements:</p> <p> <code>{ "Type": "ACCOUNT", "Id": "&lt;<i> <b>account id number</b> </i>&gt;" }</code> </p> <p>If you use the CLI, you can submit this as a single string, similar to the following example:</p> <p> <code>--target Id=123456789012,Type=ACCOUNT</code> </p> <p>If you specify <code>"Type": "ACCOUNT"</code>, you must provide the Amazon Web Services account ID number as the <code>Id</code>. If you specify <code>"Type": "EMAIL"</code>, you must specify the email address that is associated with the account.</p> <p> <code>--target Id=diego@example.com,Type=EMAIL</code> </p>',
      }),
  ),
  Notes: z
    .intersection(
      HandshakeNotesSchema,
      z
        .any()
        .meta({
          description:
            'Additional information that you want to include in the generated email to the recipient account owner.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the account when it becomes a member of the organization. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <important> <p>Any tags in the request are checked for compliance with any applicable tag policies when the request is made. The request is rejected if the tags in the request don\'t match the requirements of the policy at that time. Tag policy compliance is <i> <b>not</b> </i> checked again when the invitation is accepted and the tags are actually attached to the account. That means that if the tag policy changes between the invitation and the acceptance, then that tags could potentially be non-compliant.</p> </important> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an account, then the entire request fails and invitations are not sent.</p> </note>',
        }),
    )
    .exactOptional(),
})

export type InviteAccountToOrganizationRequest = z.infer<
  typeof InviteAccountToOrganizationRequestSchema
>

export const AccountOwnerNotVerifiedExceptionSchema = z.any()

export type AccountOwnerNotVerifiedException = z.infer<
  typeof AccountOwnerNotVerifiedExceptionSchema
>

export const DuplicateHandshakeExceptionSchema = z.any()

export type DuplicateHandshakeException = z.infer<typeof DuplicateHandshakeExceptionSchema>

export const MasterCannotLeaveOrganizationExceptionSchema = z.any()

export type MasterCannotLeaveOrganizationException = z.infer<
  typeof MasterCannotLeaveOrganizationExceptionSchema
>

export const EnabledServicePrincipalSchema = z
  .object({
    ServicePrincipal: z
      .intersection(
        ServicePrincipalSchema,
        z
          .any()
          .meta({
            description:
              'The name of the service principal. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
          }),
      )
      .exactOptional(),
    DateEnabled: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the service principal was enabled for integration with Organizations.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains details of a service principal that represents an Amazon Web Services service that is enabled to integrate with Organizations.',
  })

export type EnabledServicePrincipal = z.infer<typeof EnabledServicePrincipalSchema>

export const EnabledServicePrincipalsSchema = z.array(EnabledServicePrincipalSchema)

export type EnabledServicePrincipals = z.infer<typeof EnabledServicePrincipalsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\s\S]*/)
  .max(100000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAWSServiceAccessForOrganizationResponseSchema = z.object({
  EnabledServicePrincipals: z
    .intersection(
      EnabledServicePrincipalsSchema,
      z
        .any()
        .meta({
          description:
            'A list of the service principals for the services that are enabled to integrate with your organization. Each principal is a structure that includes the name and the date that it was enabled for integration with Organizations.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
})

export type ListAWSServiceAccessForOrganizationResponse = z.infer<
  typeof ListAWSServiceAccessForOrganizationResponseSchema
>

export const MaxResultsSchema = z.int().min(1).max(20)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAWSServiceAccessForOrganizationRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListAWSServiceAccessForOrganizationRequest = z.infer<
  typeof ListAWSServiceAccessForOrganizationRequestSchema
>

export const AccountsSchema = z.array(AccountSchema)

export type Accounts = z.infer<typeof AccountsSchema>

export const ListAccountsResponseSchema = z
  .object({
    Accounts: z
      .intersection(
        AccountsSchema,
        z.any().meta({ description: 'A list of objects in the organization.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListAccountsResponse = z.infer<typeof ListAccountsResponseSchema>

export const ListAccountsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListAccountsRequest = z.infer<typeof ListAccountsRequestSchema>

export const ListAccountsForParentResponseSchema = z
  .object({
    Accounts: z
      .intersection(
        AccountsSchema,
        z.any().meta({ description: 'A list of the accounts in the specified root or OU.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListAccountsForParentResponse = z.infer<typeof ListAccountsForParentResponseSchema>

export const ListAccountsForParentRequestSchema = z.object({
  ParentId: z.intersection(
    ParentIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListAccountsForParentRequest = z.infer<typeof ListAccountsForParentRequestSchema>

export const ChildIdSchema = z
  .string()
  .regex(/^(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/)
  .max(100)

export type ChildId = z.infer<typeof ChildIdSchema>

export const ChildTypeSchema = z.enum(['ACCOUNT', 'ORGANIZATIONAL_UNIT'])

export type ChildType = z.infer<typeof ChildTypeSchema>

export const ChildSchema = z
  .object({
    Id: z
      .intersection(
        ChildIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of this child entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ChildTypeSchema,
        z.any().meta({ description: 'The type of this child entity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a list of child entities, either OUs or accounts.' })

export type Child = z.infer<typeof ChildSchema>

export const ChildrenSchema = z.array(ChildSchema)

export type Children = z.infer<typeof ChildrenSchema>

export const ListChildrenResponseSchema = z
  .object({
    Children: z
      .intersection(
        ChildrenSchema,
        z.any().meta({ description: 'The list of children of the specified parent container.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Children: [
          { Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' },
          { Id: 'ou-examplerootid111-exampleouid222', Type: 'ORGANIZATIONAL_UNIT' },
        ],
      },
    ],
  })

export type ListChildrenResponse = z.infer<typeof ListChildrenResponseSchema>

export const ListChildrenRequestSchema = z.object({
  ParentId: z.intersection(
    ParentIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) for the parent root or OU whose children you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
  ChildType: z.intersection(
    ChildTypeSchema,
    z.any().meta({ description: 'Filters the output to include only the specified child type.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListChildrenRequest = z.infer<typeof ListChildrenRequestSchema>

export const CreateAccountStatusesSchema = z.array(CreateAccountStatusSchema)

export type CreateAccountStatuses = z.infer<typeof CreateAccountStatusesSchema>

export const ListCreateAccountStatusResponseSchema = z
  .object({
    CreateAccountStatuses: z
      .intersection(
        CreateAccountStatusesSchema,
        z
          .any()
          .meta({
            description:
              'A list of objects with details about the requests. Certain elements, such as the accountId number, are present in the output only after the account has been successfully created.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        CreateAccountStatuses: [
          {
            AccountName: 'Production Account',
            Id: 'car-exampleaccountcreationrequestid2',
            RequestedTimestamp: '2017-01-15T13:45:23.01Z',
            State: 'IN_PROGRESS',
          },
        ],
      },
    ],
  })

export type ListCreateAccountStatusResponse = z.infer<typeof ListCreateAccountStatusResponseSchema>

export const CreateAccountStatesSchema = z.array(CreateAccountStateSchema)

export type CreateAccountStates = z.infer<typeof CreateAccountStatesSchema>

export const ListCreateAccountStatusRequestSchema = z.object({
  States: z
    .intersection(
      CreateAccountStatesSchema,
      z
        .any()
        .meta({
          description:
            "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListCreateAccountStatusRequest = z.infer<typeof ListCreateAccountStatusRequestSchema>

export const DelegatedAdministratorSchema = z
  .object({
    Id: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: "The unique identifier (ID) of the delegated administrator's account.",
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        AccountArnSchema,
        z
          .any()
          .meta({
            description: "The Amazon Resource Name (ARN) of the delegated administrator's account.",
          }),
      )
      .exactOptional(),
    Email: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              "The email address that is associated with the delegated administrator's Amazon Web Services account.",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AccountNameSchema,
        z
          .any()
          .meta({ description: "The friendly name of the delegated administrator's account." }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AccountStatusSchema,
        z
          .any()
          .meta({
            description: "The status of the delegated administrator's account in the organization.",
          }),
      )
      .exactOptional(),
    JoinedMethod: z
      .intersection(
        AccountJoinedMethodSchema,
        z
          .any()
          .meta({
            description:
              "The method by which the delegated administrator's account joined the organization.",
          }),
      )
      .exactOptional(),
    JoinedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              "The date when the delegated administrator's account became a part of the organization.",
          }),
      )
      .exactOptional(),
    DelegationEnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date when the account was made a delegated administrator.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the delegated administrator.' })

export type DelegatedAdministrator = z.infer<typeof DelegatedAdministratorSchema>

export const DelegatedAdministratorsSchema = z.array(DelegatedAdministratorSchema)

export type DelegatedAdministrators = z.infer<typeof DelegatedAdministratorsSchema>

export const ListDelegatedAdministratorsResponseSchema = z.object({
  DelegatedAdministrators: z
    .intersection(
      DelegatedAdministratorsSchema,
      z.any().meta({ description: 'The list of delegated administrators in your organization.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
})

export type ListDelegatedAdministratorsResponse = z.infer<
  typeof ListDelegatedAdministratorsResponseSchema
>

export const ListDelegatedAdministratorsRequestSchema = z.object({
  ServicePrincipal: z
    .intersection(
      ServicePrincipalSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListDelegatedAdministratorsRequest = z.infer<
  typeof ListDelegatedAdministratorsRequestSchema
>

export const DelegatedServiceSchema = z
  .object({
    ServicePrincipal: z
      .intersection(
        ServicePrincipalSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon Web Services service that can request an operation for the specified service. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
          }),
      )
      .exactOptional(),
    DelegationEnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date that the account became a delegated administrator for this service. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the Amazon Web Services service for which the account is a delegated administrator.',
  })

export type DelegatedService = z.infer<typeof DelegatedServiceSchema>

export const DelegatedServicesSchema = z.array(DelegatedServiceSchema)

export type DelegatedServices = z.infer<typeof DelegatedServicesSchema>

export const ListDelegatedServicesForAccountResponseSchema = z.object({
  DelegatedServices: z
    .intersection(
      DelegatedServicesSchema,
      z
        .any()
        .meta({ description: 'The services for which the account is a delegated administrator.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
})

export type ListDelegatedServicesForAccountResponse = z.infer<
  typeof ListDelegatedServicesForAccountResponseSchema
>

export const ListDelegatedServicesForAccountRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The account ID number of a delegated administrator account in the organization.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListDelegatedServicesForAccountRequest = z.infer<
  typeof ListDelegatedServicesForAccountRequestSchema
>

export const HandshakesSchema = z.array(HandshakeSchema)

export type Handshakes = z.infer<typeof HandshakesSchema>

export const ListHandshakesForAccountResponseSchema = z
  .object({
    Handshakes: z
      .intersection(
        HandshakesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <a>Handshake</a> objects with details about each of the handshakes that is associated with the specified account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListHandshakesForAccountResponse = z.infer<
  typeof ListHandshakesForAccountResponseSchema
>

export const HandshakeFilterSchema = z
  .object({
    ActionType: z
      .intersection(
        ActionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the type of handshake action.</p> <p>If you specify <code>ActionType</code>, you cannot also specify <code>ParentHandshakeId</code>.</p>',
          }),
      )
      .exactOptional(),
    ParentHandshakeId: z
      .intersection(
        HandshakeIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the parent handshake. Only used for handshake types that are a child of another type.</p> <p>If you specify <code>ParentHandshakeId</code>, you cannot also specify <code>ActionType</code>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the criteria that are used to select the handshakes for the operation.',
  })

export type HandshakeFilter = z.infer<typeof HandshakeFilterSchema>

export const ListHandshakesForAccountRequestSchema = z.object({
  Filter: z
    .intersection(
      HandshakeFilterSchema,
      z
        .any()
        .meta({
          description:
            'Filters the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE_ALL_FEATURES</code>, or <code>APPROVE_ALL_FEATURES</code>. Alternatively, for the <code>ENABLE_ALL_FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListHandshakesForAccountRequest = z.infer<typeof ListHandshakesForAccountRequestSchema>

export const ListHandshakesForOrganizationResponseSchema = z
  .object({
    Handshakes: z
      .intersection(
        HandshakesSchema,
        z
          .any()
          .meta({
            description:
              'A list of <a>Handshake</a> objects with details about each of the handshakes that are associated with an organization.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListHandshakesForOrganizationResponse = z.infer<
  typeof ListHandshakesForOrganizationResponseSchema
>

export const ListHandshakesForOrganizationRequestSchema = z.object({
  Filter: z
    .intersection(
      HandshakeFilterSchema,
      z
        .any()
        .meta({
          description:
            'A filter of the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE-ALL-FEATURES</code>, or <code>APPROVE-ALL-FEATURES</code>. Alternatively, for the <code>ENABLE-ALL-FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify the <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListHandshakesForOrganizationRequest = z.infer<
  typeof ListHandshakesForOrganizationRequestSchema
>

export const OrganizationalUnitsSchema = z.array(OrganizationalUnitSchema)

export type OrganizationalUnits = z.infer<typeof OrganizationalUnitsSchema>

export const ListOrganizationalUnitsForParentResponseSchema = z
  .object({
    OrganizationalUnits: z
      .intersection(
        OrganizationalUnitsSchema,
        z.any().meta({ description: 'A list of the OUs in the specified root or parent OU.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListOrganizationalUnitsForParentResponse = z.infer<
  typeof ListOrganizationalUnitsForParentResponseSchema
>

export const ListOrganizationalUnitsForParentRequestSchema = z.object({
  ParentId: z.intersection(
    ParentIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root or OU whose child OUs you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListOrganizationalUnitsForParentRequest = z.infer<
  typeof ListOrganizationalUnitsForParentRequestSchema
>

export const ParentTypeSchema = z.enum(['ROOT', 'ORGANIZATIONAL_UNIT'])

export type ParentType = z.infer<typeof ParentTypeSchema>

export const ParentSchema = z
  .object({
    Id: z
      .intersection(
        ParentIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of the parent entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ParentTypeSchema,
        z.any().meta({ description: 'The type of the parent entity.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about either a root or an organizational unit (OU) that can contain OUs or accounts in an organization.',
  })

export type Parent = z.infer<typeof ParentSchema>

export const ParentsSchema = z.array(ParentSchema)

export type Parents = z.infer<typeof ParentsSchema>

export const ListParentsResponseSchema = z
  .object({
    Parents: z
      .intersection(
        ParentsSchema,
        z.any().meta({ description: 'A list of parents for the specified child account or OU.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      { Parents: [{ Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' }] },
    ],
  })

export type ListParentsResponse = z.infer<typeof ListParentsResponseSchema>

export const ListParentsRequestSchema = z.object({
  ChildId: z.intersection(
    ChildIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the OU or account whose parent containers you want to list. Don\'t specify a root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListParentsRequest = z.infer<typeof ListParentsRequestSchema>

export const ChildNotFoundExceptionSchema = z.any()

export type ChildNotFoundException = z.infer<typeof ChildNotFoundExceptionSchema>

export const PoliciesSchema = z.array(PolicySummarySchema)

export type Policies = z.infer<typeof PoliciesSchema>

export const ListPoliciesResponseSchema = z
  .object({
    Policies: z
      .intersection(
        PoliciesSchema,
        z
          .any()
          .meta({
            description:
              "A list of policies that match the filter criteria in the request. The output list doesn't include the policy contents. To see the content for a policy, see <a>DescribePolicy</a>.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListPoliciesResponse = z.infer<typeof ListPoliciesResponseSchema>

export const ListPoliciesRequestSchema = z.object({
  Filter: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the type of policy that you want to include in the response. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListPoliciesRequest = z.infer<typeof ListPoliciesRequestSchema>

export const ListPoliciesForTargetResponseSchema = z
  .object({
    Policies: z
      .intersection(
        PoliciesSchema,
        z
          .any()
          .meta({ description: 'The list of policies that match the criteria in the request.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListPoliciesForTargetResponse = z.infer<typeof ListPoliciesForTargetResponseSchema>

export const ListPoliciesForTargetRequestSchema = z.object({
  TargetId: z.intersection(
    PolicyTargetIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root, organizational unit, or account whose policies you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
  Filter: z.intersection(
    PolicyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of policy that you want to include in the returned list. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListPoliciesForTargetRequest = z.infer<typeof ListPoliciesForTargetRequestSchema>

export const RootsSchema = z.array(RootSchema)

export type Roots = z.infer<typeof RootsSchema>

export const ListRootsResponseSchema = z
  .object({
    Roots: z
      .intersection(
        RootsSchema,
        z.any().meta({ description: 'A list of roots that are defined in an organization.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Roots: [
          {
            Arn: 'arn:aws:organizations::111111111111:root/o-exampleorgid/r-examplerootid111',
            Id: 'r-examplerootid111',
            Name: 'Root',
            PolicyTypes: [{ Status: 'ENABLED', Type: 'SERVICE_CONTROL_POLICY' }],
          },
        ],
      },
    ],
  })

export type ListRootsResponse = z.infer<typeof ListRootsResponseSchema>

export const ListRootsRequestSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListRootsRequest = z.infer<typeof ListRootsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The tags that are assigned to the resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceIdSchema = z
  .string()
  .regex(
    /^(r-[0-9a-z]{4,32})|(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})$/,
  )
  .max(130)

export type TaggableResourceId = z.infer<typeof TaggableResourceIdSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceId: z.intersection(
    TaggableResourceIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the resource with the tags to list.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const GenericArnSchema = z.string().regex(/^arn:aws:organizations::.+:.+/)

export type GenericArn = z.infer<typeof GenericArnSchema>

export const TargetNameSchema = z.string().min(1).max(128)

export type TargetName = z.infer<typeof TargetNameSchema>

export const TargetTypeSchema = z.enum(['ACCOUNT', 'ORGANIZATIONAL_UNIT', 'ROOT'])

export type TargetType = z.infer<typeof TargetTypeSchema>

export const PolicyTargetSummarySchema = z
  .object({
    TargetId: z
      .intersection(
        PolicyTargetIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier (ID) of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        GenericArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the policy target.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TargetNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The friendly name of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        TargetTypeSchema,
        z.any().meta({ description: 'The type of the policy target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about a root, OU, or account that a policy is attached to.',
  })

export type PolicyTargetSummary = z.infer<typeof PolicyTargetSummarySchema>

export const PolicyTargetsSchema = z.array(PolicyTargetSummarySchema)

export type PolicyTargets = z.infer<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = z
  .object({
    Targets: z
      .intersection(
        PolicyTargetsSchema,
        z
          .any()
          .meta({
            description:
              'A list of structures, each of which contains details about one of the entities to which the specified policy is attached.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type ListTargetsForPolicyResponse = z.infer<typeof ListTargetsForPolicyResponseSchema>

export const ListTargetsForPolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
    )
    .exactOptional(),
})

export type ListTargetsForPolicyRequest = z.infer<typeof ListTargetsForPolicyRequestSchema>

export const MoveAccountRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the account that you want to move.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
      }),
  ),
  SourceParentId: z.intersection(
    ParentIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account from.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
  DestinationParentId: z.intersection(
    ParentIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account to.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
  ),
})

export type MoveAccountRequest = z.infer<typeof MoveAccountRequestSchema>

export const SourceParentNotFoundExceptionSchema = z.any()

export type SourceParentNotFoundException = z.infer<typeof SourceParentNotFoundExceptionSchema>

export const DestinationParentNotFoundExceptionSchema = z.any()

export type DestinationParentNotFoundException = z.infer<
  typeof DestinationParentNotFoundExceptionSchema
>

export const DuplicateAccountExceptionSchema = z.any()

export type DuplicateAccountException = z.infer<typeof DuplicateAccountExceptionSchema>

export const PutResourcePolicyResponseSchema = z.object({
  ResourcePolicy: z
    .intersection(
      ResourcePolicySchema,
      z.any().meta({ description: 'A structure that contains details about the resource policy.' }),
    )
    .exactOptional(),
})

export type PutResourcePolicyResponse = z.infer<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = z.object({
  Content: z.intersection(
    ResourcePolicyContentSchema,
    z
      .any()
      .meta({
        description:
          'If provided, the new content for the resource policy. The text must be correctly formatted JSON that complies with the syntax for the resource policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of tags that you want to attach to the newly created resource policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>Calls with tags apply to the initial creation of the resource policy, otherwise an exception is thrown. If any one of the tags is not valid or if you exceed the allowed number of tags for the resource policy, then the entire request fails and the resource policy is not created. </p> </note>',
        }),
    )
    .exactOptional(),
})

export type PutResourcePolicyRequest = z.infer<typeof PutResourcePolicyRequestSchema>

export const RegisterDelegatedAdministratorRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          'The account ID number of the member account in the organization to register as a delegated administrator.',
      }),
  ),
  ServicePrincipal: z.intersection(
    ServicePrincipalSchema,
    z
      .any()
      .meta({
        description:
          'The service principal of the Amazon Web Services service for which you want to make the member account a delegated administrator.',
      }),
  ),
})

export type RegisterDelegatedAdministratorRequest = z.infer<
  typeof RegisterDelegatedAdministratorRequestSchema
>

export const AccountAlreadyRegisteredExceptionSchema = z.any()

export type AccountAlreadyRegisteredException = z.infer<
  typeof AccountAlreadyRegisteredExceptionSchema
>

export const RemoveAccountFromOrganizationRequestSchema = z.object({
  AccountId: z.intersection(
    AccountIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the member account that you want to remove from the organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
      }),
  ),
})

export type RemoveAccountFromOrganizationRequest = z.infer<
  typeof RemoveAccountFromOrganizationRequestSchema
>

export const TagResourceRequestSchema = z.object({
  ResourceId: z.intersection(
    TaggableResourceIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the resource to add a tag to.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
      }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          "<p>A list of tags to add to the specified resource.</p> <p>For each tag in the list, you must specify both a tag key and a value. The value can be an empty string, but you can't set it to <code>null</code>.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for a resource, then the entire request fails.</p> </note>",
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceId: z.intersection(
    TaggableResourceIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The ID of the resource to remove a tag from.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
      }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z
      .any()
      .meta({ description: 'The list of keys for tags to remove from the specified resource.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateOrganizationalUnitResponseSchema = z
  .object({
    OrganizationalUnit: z
      .intersection(
        OrganizationalUnitSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains the details about the specified OU, including its new name.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        OrganizationalUnit: {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'AccountingOU',
        },
      },
    ],
  })

export type UpdateOrganizationalUnitResponse = z.infer<
  typeof UpdateOrganizationalUnitResponseSchema
>

export const UpdateOrganizationalUnitRequestSchema = z.object({
  OrganizationalUnitId: z.intersection(
    OrganizationalUnitIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the OU that you want to rename. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
      }),
  ),
  Name: z
    .intersection(
      OrganizationalUnitNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The new name that you want to assign to the OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateOrganizationalUnitRequest = z.infer<typeof UpdateOrganizationalUnitRequestSchema>

export const UpdatePolicyResponseSchema = z
  .object({
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains details about the updated policy, showing the requested changes.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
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
    ],
  })

export type UpdatePolicyResponse = z.infer<typeof UpdatePolicyResponseSchema>

export const UpdatePolicyRequestSchema = z.object({
  PolicyId: z.intersection(
    PolicyIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier (ID) of the policy that you want to update.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
  ),
  Name: z
    .intersection(
      PolicyNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>If provided, the new name for the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      PolicyDescriptionSchema,
      z.any().meta({ description: 'If provided, the new description for the policy.' }),
    )
    .exactOptional(),
  Content: z
    .intersection(
      PolicyContentSchema,
      z
        .any()
        .meta({
          description:
            'If provided, the new content for the policy. The text must be correctly formatted JSON that complies with the syntax for the policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
        }),
    )
    .exactOptional(),
})

export type UpdatePolicyRequest = z.infer<typeof UpdatePolicyRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSOrganizationsV20161128AcceptHandshakeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.AcceptHandshake'),
  }),
  json: AcceptHandshakeRequestSchema,
  response: AcceptHandshakeResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128AttachPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.AttachPolicy'),
  }),
  json: AttachPolicyRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128CancelHandshakeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.CancelHandshake'),
  }),
  json: CancelHandshakeRequestSchema,
  response: CancelHandshakeResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128CloseAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.CloseAccount'),
  }),
  json: CloseAccountRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128CreateAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.CreateAccount'),
  }),
  json: CreateAccountRequestSchema,
  response: CreateAccountResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.CreateGovCloudAccount'),
  }),
  json: CreateGovCloudAccountRequestSchema,
  response: CreateGovCloudAccountResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128CreateOrganizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.CreateOrganization'),
  }),
  json: CreateOrganizationRequestSchema,
  response: CreateOrganizationResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.CreateOrganizationalUnit'),
    }),
    json: CreateOrganizationalUnitRequestSchema,
    response: CreateOrganizationalUnitResponseSchema,
  },
)

export const postXAmzTargetAWSOrganizationsV20161128CreatePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.CreatePolicy'),
  }),
  json: CreatePolicyRequestSchema,
  response: CreatePolicyResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DeclineHandshakeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DeclineHandshake'),
  }),
  json: DeclineHandshakeRequestSchema,
  response: DeclineHandshakeResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DeleteOrganization'),
  }),
})

export const postXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DeleteOrganizationalUnit'),
    }),
    json: DeleteOrganizationalUnitRequestSchema,
  },
)

export const postXAmzTargetAWSOrganizationsV20161128DeletePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DeletePolicy'),
  }),
  json: DeletePolicyRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DeleteResourcePolicy'),
  }),
})

export const postXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DeregisterDelegatedAdministrator'),
    }),
    json: DeregisterDelegatedAdministratorRequestSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128DescribeAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeAccount'),
  }),
  json: DescribeAccountRequestSchema,
  response: DescribeAccountResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeCreateAccountStatus'),
    }),
    json: DescribeCreateAccountStatusRequestSchema,
    response: DescribeCreateAccountStatusResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeEffectivePolicy'),
  }),
  json: DescribeEffectivePolicyRequestSchema,
  response: DescribeEffectivePolicyResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeHandshakeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeHandshake'),
  }),
  json: DescribeHandshakeRequestSchema,
  response: DescribeHandshakeResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeOrganization'),
  }),
  response: DescribeOrganizationResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeOrganizationalUnit'),
    }),
    json: DescribeOrganizationalUnitRequestSchema,
    response: DescribeOrganizationalUnitResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128DescribePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribePolicy'),
  }),
  json: DescribePolicyRequestSchema,
  response: DescribePolicyResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DescribeResourcePolicy'),
  }),
  response: DescribeResourcePolicyResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DetachPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DetachPolicy'),
  }),
  json: DetachPolicyRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DisableAWSServiceAccess'),
  }),
  json: DisableAWSServiceAccessRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.DisablePolicyType'),
  }),
  json: DisablePolicyTypeRequestSchema,
  response: DisablePolicyTypeResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.EnableAWSServiceAccess'),
  }),
  json: EnableAWSServiceAccessRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.EnableAllFeatures'),
  }),
  json: EnableAllFeaturesRequestSchema,
  response: EnableAllFeaturesResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.EnablePolicyType'),
  }),
  json: EnablePolicyTypeRequestSchema,
  response: EnablePolicyTypeResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.InviteAccountToOrganization'),
    }),
    json: InviteAccountToOrganizationRequestSchema,
    response: InviteAccountToOrganizationResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128LeaveOrganizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.LeaveOrganization'),
  }),
})

export const postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization'),
    }),
    json: ListAWSServiceAccessForOrganizationRequestSchema,
    response: ListAWSServiceAccessForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128ListAccountsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListAccounts'),
  }),
  json: ListAccountsRequestSchema,
  response: ListAccountsResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListAccountsForParentHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListAccountsForParent'),
  }),
  json: ListAccountsForParentRequestSchema,
  response: ListAccountsForParentResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListChildrenHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListChildren'),
  }),
  json: ListChildrenRequestSchema,
  response: ListChildrenResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListCreateAccountStatus'),
  }),
  json: ListCreateAccountStatusRequestSchema,
  response: ListCreateAccountStatusResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.ListDelegatedAdministrators'),
    }),
    json: ListDelegatedAdministratorsRequestSchema,
    response: ListDelegatedAdministratorsResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.ListDelegatedServicesForAccount'),
    }),
    json: ListDelegatedServicesForAccountRequestSchema,
    response: ListDelegatedServicesForAccountResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountHandler = defineHandler(
  {
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.ListHandshakesForAccount'),
    }),
    json: ListHandshakesForAccountRequestSchema,
    response: ListHandshakesForAccountResponseSchema,
  },
)

export const postXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.ListHandshakesForOrganization'),
    }),
    json: ListHandshakesForOrganizationRequestSchema,
    response: ListHandshakesForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.ListOrganizationalUnitsForParent'),
    }),
    json: ListOrganizationalUnitsForParentRequestSchema,
    response: ListOrganizationalUnitsForParentResponseSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128ListParentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListParents'),
  }),
  json: ListParentsRequestSchema,
  response: ListParentsResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListPoliciesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListPolicies'),
  }),
  json: ListPoliciesRequestSchema,
  response: ListPoliciesResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListPoliciesForTarget'),
  }),
  json: ListPoliciesForTargetRequestSchema,
  response: ListPoliciesForTargetResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListRootsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListRoots'),
  }),
  json: ListRootsRequestSchema,
  response: ListRootsResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListTagsForResourceHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.ListTargetsForPolicy'),
  }),
  json: ListTargetsForPolicyRequestSchema,
  response: ListTargetsForPolicyResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128MoveAccountHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.MoveAccount'),
  }),
  json: MoveAccountRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128PutResourcePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.PutResourcePolicy'),
  }),
  json: PutResourcePolicyRequestSchema,
  response: PutResourcePolicyResponseSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.RegisterDelegatedAdministrator'),
    }),
    json: RegisterDelegatedAdministratorRequestSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.RemoveAccountFromOrganization'),
    }),
    json: RemoveAccountFromOrganizationRequestSchema,
  })

export const postXAmzTargetAWSOrganizationsV20161128TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})

export const postXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrganizationsV20161128.UpdateOrganizationalUnit'),
    }),
    json: UpdateOrganizationalUnitRequestSchema,
    response: UpdateOrganizationalUnitResponseSchema,
  },
)

export const postXAmzTargetAWSOrganizationsV20161128UpdatePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSOrganizationsV20161128.UpdatePolicy'),
  }),
  json: UpdatePolicyRequestSchema,
  response: UpdatePolicyResponseSchema,
})
