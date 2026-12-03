import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const HandshakeIdSchema = Type.String({
  ref: 'HandshakeId',
  pattern: '^h-[0-9a-z]{8,32}$',
  maxLength: 34,
})

export type HandshakeId = Static<typeof HandshakeIdSchema>

export const HandshakeArnSchema = Type.String({
  ref: 'HandshakeArn',
  pattern:
    '^arn:aws:organizations::\\d{12}:handshake\\/o-[a-z0-9]{10,32}\\/[a-z_]{1,32}\\/h-[0-9a-z]{8,32}',
})

export type HandshakeArn = Static<typeof HandshakeArnSchema>

export const HandshakePartyIdSchema = Type.String({
  ref: 'HandshakePartyId',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 64,
})

export type HandshakePartyId = Static<typeof HandshakePartyIdSchema>

export const HandshakePartyTypeSchema = Type.Union(
  [Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATION'), Type.Literal('EMAIL')],
  { ref: 'HandshakePartyType' },
)

export type HandshakePartyType = Static<typeof HandshakePartyTypeSchema>

export const HandshakePartySchema = Type.Object(
  {
    Id: Type.Intersect([
      HandshakePartyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) for the party.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
    ]),
    Type: Type.Intersect([
      HandshakePartyTypeSchema,
      Type.Any({ description: 'The type of party.' }),
    ]),
  },
  { ref: 'HandshakeParty', description: 'Identifies a participant in a handshake.' },
)

export type HandshakeParty = Static<typeof HandshakePartySchema>

export const HandshakePartiesSchema = Type.Array(HandshakePartySchema, { ref: 'HandshakeParties' })

export type HandshakeParties = Static<typeof HandshakePartiesSchema>

export const HandshakeStateSchema = Type.Union(
  [
    Type.Literal('REQUESTED'),
    Type.Literal('OPEN'),
    Type.Literal('CANCELED'),
    Type.Literal('ACCEPTED'),
    Type.Literal('DECLINED'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'HandshakeState' },
)

export type HandshakeState = Static<typeof HandshakeStateSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ActionTypeSchema = Type.Union(
  [
    Type.Literal('INVITE'),
    Type.Literal('ENABLE_ALL_FEATURES'),
    Type.Literal('APPROVE_ALL_FEATURES'),
    Type.Literal('ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE'),
  ],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const HandshakeResourceValueSchema = Type.String({ ref: 'HandshakeResourceValue' })

export type HandshakeResourceValue = Static<typeof HandshakeResourceValueSchema>

export const HandshakeResourceTypeSchema = Type.Union(
  [
    Type.Literal('ACCOUNT'),
    Type.Literal('ORGANIZATION'),
    Type.Literal('ORGANIZATION_FEATURE_SET'),
    Type.Literal('EMAIL'),
    Type.Literal('MASTER_EMAIL'),
    Type.Literal('MASTER_NAME'),
    Type.Literal('NOTES'),
    Type.Literal('PARENT_HANDSHAKE'),
  ],
  { ref: 'HandshakeResourceType' },
)

export type HandshakeResourceType = Static<typeof HandshakeResourceTypeSchema>

export const HandshakeResourcesSchema = Type.Cyclic(
  {
    HandshakeResourceSchema: Type.Object(
      {
        Value: Type.Optional(
          Type.Intersect([
            HandshakeResourceValueSchema,
            Type.Any({
              description:
                'The information that is passed to the other party in the handshake. The format of the value string must match the requirements of the specified type.',
            }),
          ]),
        ),
        Type: Type.Optional(
          Type.Intersect([
            HandshakeResourceTypeSchema,
            Type.Any({
              description:
                '<p>The type of information being passed, specifying how the value is to be interpreted by the other party:</p> <ul> <li> <p> <code>ACCOUNT</code> - Specifies an Amazon Web Services account ID number.</p> </li> <li> <p> <code>ORGANIZATION</code> - Specifies an organization ID number.</p> </li> <li> <p> <code>EMAIL</code> - Specifies the email address that is associated with the account that receives the handshake. </p> </li> <li> <p> <code>OWNER_EMAIL</code> - Specifies the email address associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>OWNER_NAME</code> - Specifies the name associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>NOTES</code> - Additional text provided by the handshake initiator and intended for the recipient to read.</p> </li> </ul>',
            }),
          ]),
        ),
        Resources: Type.Optional(
          Type.Intersect([
            Type.Ref('HandshakeResourcesSchema'),
            Type.Any({
              description:
                'When needed, contains an additional array of <code>HandshakeResource</code> objects.',
            }),
          ]),
        ),
      },
      { description: 'Contains additional data that is needed to process a handshake.' },
    ),
    HandshakeResourcesSchema: Type.Array(Type.Ref('HandshakeResourceSchema')),
  },
  'HandshakeResourcesSchema',
  { ref: 'HandshakeResources' },
)

export type HandshakeResources = Static<typeof HandshakeResourcesSchema>

export const HandshakeResourceSchema = Type.Cyclic(
  {
    HandshakeResourcesSchema: Type.Array(Type.Ref('HandshakeResourceSchema')),
    HandshakeResourceSchema: Type.Object(
      {
        Value: Type.Optional(
          Type.Intersect([
            HandshakeResourceValueSchema,
            Type.Any({
              description:
                'The information that is passed to the other party in the handshake. The format of the value string must match the requirements of the specified type.',
            }),
          ]),
        ),
        Type: Type.Optional(
          Type.Intersect([
            HandshakeResourceTypeSchema,
            Type.Any({
              description:
                '<p>The type of information being passed, specifying how the value is to be interpreted by the other party:</p> <ul> <li> <p> <code>ACCOUNT</code> - Specifies an Amazon Web Services account ID number.</p> </li> <li> <p> <code>ORGANIZATION</code> - Specifies an organization ID number.</p> </li> <li> <p> <code>EMAIL</code> - Specifies the email address that is associated with the account that receives the handshake. </p> </li> <li> <p> <code>OWNER_EMAIL</code> - Specifies the email address associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>OWNER_NAME</code> - Specifies the name associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>NOTES</code> - Additional text provided by the handshake initiator and intended for the recipient to read.</p> </li> </ul>',
            }),
          ]),
        ),
        Resources: Type.Optional(
          Type.Intersect([
            Type.Ref('HandshakeResourcesSchema'),
            Type.Any({
              description:
                'When needed, contains an additional array of <code>HandshakeResource</code> objects.',
            }),
          ]),
        ),
      },
      { description: 'Contains additional data that is needed to process a handshake.' },
    ),
  },
  'HandshakeResourceSchema',
  { ref: 'HandshakeResource' },
)

export type HandshakeResource = Static<typeof HandshakeResourceSchema>

export const HandshakeSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        HandshakeIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of a handshake. The originating account creates the ID when it initiates the handshake.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        HandshakeArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of a handshake.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    Parties: Type.Optional(
      Type.Intersect([
        HandshakePartiesSchema,
        Type.Any({
          description:
            'Information about the two accounts that are participating in the handshake.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        HandshakeStateSchema,
        Type.Any({
          description:
            '<p>The current state of the handshake. Use the state to trace the flow of the handshake through the process from its creation to its acceptance. The meaning of each of the valid values is as follows:</p> <ul> <li> <p> <b>REQUESTED</b>: This handshake was sent to multiple recipients (applicable to only some handshake types) and not all recipients have responded yet. The request stays in this state until all recipients respond.</p> </li> <li> <p> <b>OPEN</b>: This handshake was sent to multiple recipients (applicable to only some policy types) and all recipients have responded, allowing the originator to complete the handshake action.</p> </li> <li> <p> <b>CANCELED</b>: This handshake is no longer active because it was canceled by the originating account.</p> </li> <li> <p> <b>ACCEPTED</b>: This handshake is complete because it has been accepted by the recipient.</p> </li> <li> <p> <b>DECLINED</b>: This handshake is no longer active because it was declined by the recipient account.</p> </li> <li> <p> <b>EXPIRED</b>: This handshake is no longer active because the originator did not receive a response of any kind from the recipient before the expiration time (15 days).</p> </li> </ul>',
        }),
      ]),
    ),
    RequestedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the handshake request was made.' }),
      ]),
    ),
    ExpirationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time that the handshake expires. If the recipient of the handshake request fails to respond before the specified date and time, the handshake becomes inactive and is no longer valid.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionTypeSchema,
        Type.Any({
          description:
            "<p>The type of handshake, indicating what action occurs when the recipient accepts the handshake. The following handshake types are supported:</p> <ul> <li> <p> <b>INVITE</b>: This type of handshake represents a request to join an organization. It is always sent from the management account to only non-member accounts.</p> </li> <li> <p> <b>ENABLE_ALL_FEATURES</b>: This type of handshake represents a request to enable all features in an organization. It is always sent from the management account to only <i>invited</i> member accounts. Created accounts do not receive this because those accounts were created by the organization's management account and approval is inferred.</p> </li> <li> <p> <b>APPROVE_ALL_FEATURES</b>: This type of handshake is sent from the Organizations service when all member accounts have approved the <code>ENABLE_ALL_FEATURES</code> invitation. It is sent only to the management account and signals the master that it can finalize the process to enable all features.</p> </li> </ul>",
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        HandshakeResourcesSchema,
        Type.Any({
          description: 'Additional information that is needed to process the handshake.',
        }),
      ]),
    ),
  },
  {
    ref: 'Handshake',
    description:
      '<p>Contains information that must be exchanged to securely establish a relationship between two accounts (an <i>originator</i> and a <i>recipient</i>). For example, when a management account (the originator) invites another account (the recipient) to join its organization, the two accounts exchange information as a series of handshake requests and responses.</p> <p> <b>Note:</b> Handshakes that are <code>CANCELED</code>, <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>EXPIRED</code> show up in lists for only 30 days after entering that state After that they are deleted.</p>',
  },
)

export type Handshake = Static<typeof HandshakeSchema>

export const AcceptHandshakeResponseSchema = Type.Object(
  {
    Handshake: Type.Optional(
      Type.Intersect([
        HandshakeSchema,
        Type.Any({
          description: 'A structure that contains details about the accepted handshake.',
        }),
      ]),
    ),
  },
  {
    ref: 'AcceptHandshakeResponse',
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
  },
)

export type AcceptHandshakeResponse = Static<typeof AcceptHandshakeResponseSchema>

export const AcceptHandshakeRequestSchema = Type.Object(
  {
    HandshakeId: Type.Intersect([
      HandshakeIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the handshake that you want to accept.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'AcceptHandshakeRequest' },
)

export type AcceptHandshakeRequest = Static<typeof AcceptHandshakeRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const AWSOrganizationsNotInUseExceptionSchema = Type.Any({
  ref: 'AWSOrganizationsNotInUseException',
})

export type AWSOrganizationsNotInUseException = Static<
  typeof AWSOrganizationsNotInUseExceptionSchema
>

export const HandshakeConstraintViolationExceptionSchema = Type.Any({
  ref: 'HandshakeConstraintViolationException',
})

export type HandshakeConstraintViolationException = Static<
  typeof HandshakeConstraintViolationExceptionSchema
>

export const HandshakeNotFoundExceptionSchema = Type.Any({ ref: 'HandshakeNotFoundException' })

export type HandshakeNotFoundException = Static<typeof HandshakeNotFoundExceptionSchema>

export const InvalidHandshakeTransitionExceptionSchema = Type.Any({
  ref: 'InvalidHandshakeTransitionException',
})

export type InvalidHandshakeTransitionException = Static<
  typeof InvalidHandshakeTransitionExceptionSchema
>

export const HandshakeAlreadyInStateExceptionSchema = Type.Any({
  ref: 'HandshakeAlreadyInStateException',
})

export type HandshakeAlreadyInStateException = Static<typeof HandshakeAlreadyInStateExceptionSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const AccessDeniedForDependencyExceptionSchema = Type.Any({
  ref: 'AccessDeniedForDependencyException',
})

export type AccessDeniedForDependencyException = Static<
  typeof AccessDeniedForDependencyExceptionSchema
>

export const PolicyIdSchema = Type.String({
  ref: 'PolicyId',
  pattern: '^p-[0-9a-zA-Z_]{8,128}$',
  maxLength: 130,
})

export type PolicyId = Static<typeof PolicyIdSchema>

export const PolicyTargetIdSchema = Type.String({
  ref: 'PolicyTargetId',
  pattern: '^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$',
  maxLength: 100,
})

export type PolicyTargetId = Static<typeof PolicyTargetIdSchema>

export const AttachPolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the policy that you want to attach to the target. You can get the ID for the policy by calling the <a>ListPolicies</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
    ]),
    TargetId: Type.Intersect([
      PolicyTargetIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root, OU, or account that you want to attach the policy to. You can get the ID by calling the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'AttachPolicyRequest' },
)

export type AttachPolicyRequest = Static<typeof AttachPolicyRequestSchema>

export const ConstraintViolationExceptionSchema = Type.Any({ ref: 'ConstraintViolationException' })

export type ConstraintViolationException = Static<typeof ConstraintViolationExceptionSchema>

export const DuplicatePolicyAttachmentExceptionSchema = Type.Any({
  ref: 'DuplicatePolicyAttachmentException',
})

export type DuplicatePolicyAttachmentException = Static<
  typeof DuplicatePolicyAttachmentExceptionSchema
>

export const PolicyNotFoundExceptionSchema = Type.Any({ ref: 'PolicyNotFoundException' })

export type PolicyNotFoundException = Static<typeof PolicyNotFoundExceptionSchema>

export const PolicyTypeNotEnabledExceptionSchema = Type.Any({
  ref: 'PolicyTypeNotEnabledException',
})

export type PolicyTypeNotEnabledException = Static<typeof PolicyTypeNotEnabledExceptionSchema>

export const TargetNotFoundExceptionSchema = Type.Any({ ref: 'TargetNotFoundException' })

export type TargetNotFoundException = Static<typeof TargetNotFoundExceptionSchema>

export const UnsupportedAPIEndpointExceptionSchema = Type.Any({
  ref: 'UnsupportedAPIEndpointException',
})

export type UnsupportedAPIEndpointException = Static<typeof UnsupportedAPIEndpointExceptionSchema>

export const PolicyChangesInProgressExceptionSchema = Type.Any({
  ref: 'PolicyChangesInProgressException',
})

export type PolicyChangesInProgressException = Static<typeof PolicyChangesInProgressExceptionSchema>

export const CancelHandshakeResponseSchema = Type.Object(
  {
    Handshake: Type.Optional(
      Type.Intersect([
        HandshakeSchema,
        Type.Any({
          description: 'A structure that contains details about the handshake that you canceled.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelHandshakeResponse',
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
  },
)

export type CancelHandshakeResponse = Static<typeof CancelHandshakeResponseSchema>

export const CancelHandshakeRequestSchema = Type.Object(
  {
    HandshakeId: Type.Intersect([
      HandshakeIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the handshake that you want to cancel. You can get the ID from the <a>ListHandshakesForOrganization</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'CancelHandshakeRequest' },
)

export type CancelHandshakeRequest = Static<typeof CancelHandshakeRequestSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^\\d{12}$',
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const CloseAccountRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'Retrieves the Amazon Web Services account Id for the current <code>CloseAccount</code> API request. ',
      }),
    ]),
  },
  { ref: 'CloseAccountRequest' },
)

export type CloseAccountRequest = Static<typeof CloseAccountRequestSchema>

export const AccountAlreadyClosedExceptionSchema = Type.Any({
  ref: 'AccountAlreadyClosedException',
})

export type AccountAlreadyClosedException = Static<typeof AccountAlreadyClosedExceptionSchema>

export const AccountNotFoundExceptionSchema = Type.Any({ ref: 'AccountNotFoundException' })

export type AccountNotFoundException = Static<typeof AccountNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CreateAccountRequestIdSchema = Type.String({
  ref: 'CreateAccountRequestId',
  pattern: '^car-[a-z0-9]{8,32}$',
  maxLength: 36,
})

export type CreateAccountRequestId = Static<typeof CreateAccountRequestIdSchema>

export const CreateAccountNameSchema = Type.String({
  ref: 'CreateAccountName',
  pattern: '[\\u0020-\\u007E]+',
  minLength: 1,
  maxLength: 50,
})

export type CreateAccountName = Static<typeof CreateAccountNameSchema>

export const CreateAccountStateSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'CreateAccountState' },
)

export type CreateAccountState = Static<typeof CreateAccountStateSchema>

export const CreateAccountFailureReasonSchema = Type.Union(
  [
    Type.Literal('ACCOUNT_LIMIT_EXCEEDED'),
    Type.Literal('EMAIL_ALREADY_EXISTS'),
    Type.Literal('INVALID_ADDRESS'),
    Type.Literal('INVALID_EMAIL'),
    Type.Literal('CONCURRENT_ACCOUNT_MODIFICATION'),
    Type.Literal('INTERNAL_FAILURE'),
    Type.Literal('GOVCLOUD_ACCOUNT_ALREADY_EXISTS'),
    Type.Literal('MISSING_BUSINESS_VALIDATION'),
    Type.Literal('FAILED_BUSINESS_VALIDATION'),
    Type.Literal('PENDING_BUSINESS_VALIDATION'),
    Type.Literal('INVALID_IDENTITY_FOR_BUSINESS_VALIDATION'),
    Type.Literal('UNKNOWN_BUSINESS_VALIDATION'),
    Type.Literal('MISSING_PAYMENT_INSTRUMENT'),
    Type.Literal('INVALID_PAYMENT_INSTRUMENT'),
    Type.Literal('UPDATE_EXISTING_RESOURCE_POLICY_WITH_TAGS_NOT_SUPPORTED'),
  ],
  { ref: 'CreateAccountFailureReason' },
)

export type CreateAccountFailureReason = Static<typeof CreateAccountFailureReasonSchema>

export const CreateAccountStatusSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        CreateAccountRequestIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) that references this request. You get this value from the response of the initial <a>CreateAccount</a> request to create the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
        }),
      ]),
    ),
    AccountName: Type.Optional(
      Type.Intersect([
        CreateAccountNameSchema,
        Type.Any({ description: 'The account name given to the account when it was created.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CreateAccountStateSchema,
        Type.Any({
          description:
            'The status of the asynchronous request to create an Amazon Web Services account.',
        }),
      ]),
    ),
    RequestedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the request was made for the account creation.',
        }),
      ]),
    ),
    CompletedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time that the account was created and the request completed.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            '<p>If the account was created successfully, the unique identifier (ID) of the new account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
        }),
      ]),
    ),
    GovCloudAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'If the account was created successfully, the unique identifier (ID) of the new account in the Amazon Web Services GovCloud (US) Region.',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        CreateAccountFailureReasonSchema,
        Type.Any({
          description:
            "<p>If the request failed, a description of the reason for the failure.</p> <ul> <li> <p>ACCOUNT_LIMIT_EXCEEDED: The account couldn't be created because you reached the limit on the number of accounts in your organization.</p> </li> <li> <p>CONCURRENT_ACCOUNT_MODIFICATION: You already submitted a request with the same information.</p> </li> <li> <p>EMAIL_ALREADY_EXISTS: The account could not be created because another Amazon Web Services account with that email address already exists.</p> </li> <li> <p>FAILED_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization failed to receive business license validation.</p> </li> <li> <p>GOVCLOUD_ACCOUNT_ALREADY_EXISTS: The account in the Amazon Web Services GovCloud (US) Region could not be created because this Region already includes an account with that email address.</p> </li> <li> <p>IDENTITY_INVALID_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization can't complete business license validation because it doesn't have valid identity data.</p> </li> <li> <p>INVALID_ADDRESS: The account could not be created because the address you provided is not valid.</p> </li> <li> <p>INVALID_EMAIL: The account could not be created because the email address you provided is not valid.</p> </li> <li> <p>INVALID_PAYMENT_INSTRUMENT: The Amazon Web Services account that owns your organization does not have a supported payment method associated with the account. Amazon Web Services does not support cards issued by financial institutions in Russia or Belarus. For more information, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-general.html\">Managing your Amazon Web Services payments</a>.</p> </li> <li> <p>INTERNAL_FAILURE: The account could not be created because of an internal failure. Try again later. If the problem persists, contact Amazon Web Services Customer Support.</p> </li> <li> <p>MISSING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has not received Business Validation.</p> </li> <li> <p> MISSING_PAYMENT_INSTRUMENT: You must configure the management account with a valid payment method, such as a credit card.</p> </li> <li> <p>PENDING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization is still in the process of completing business license validation.</p> </li> <li> <p>UNKNOWN_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has an unknown issue with business license validation.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateAccountStatus',
    description:
      'Contains the status about a <a>CreateAccount</a> or <a>CreateGovCloudAccount</a> request to create an Amazon Web Services account or an Amazon Web Services GovCloud (US) account in an organization.',
  },
)

export type CreateAccountStatus = Static<typeof CreateAccountStatusSchema>

export const CreateAccountResponseSchema = Type.Object(
  {
    CreateAccountStatus: Type.Optional(
      Type.Intersect([
        CreateAccountStatusSchema,
        Type.Any({
          description:
            'A structure that contains details about the request to create an account. This response structure might not be fully populated when you first receive it because account creation is an asynchronous process. You can pass the returned <code>CreateAccountStatus</code> ID as a parameter to <a>DescribeCreateAccountStatus</a> to get status about the progress of the request at later times. You can also check the CloudTrail log for the <code>CreateAccountResult</code> event. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_monitoring.html">Monitoring the Activity in Your Organization</a> in the <i>Organizations User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateAccountResponse',
    examples: [
      { CreateAccountStatus: { Id: 'car-examplecreateaccountrequestid111', State: 'IN_PROGRESS' } },
    ],
  },
)

export type CreateAccountResponse = Static<typeof CreateAccountResponseSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  pattern: '[^\\s@]+@[^\\s@]+\\.[^\\s@]+',
  minLength: 6,
  maxLength: 64,
})

export type Email = Static<typeof EmailSchema>

export const RoleNameSchema = Type.String({
  ref: 'RoleName',
  pattern: '[\\w+=,.@-]{1,64}',
  maxLength: 64,
})

export type RoleName = Static<typeof RoleNameSchema>

export const IAMUserAccessToBillingSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('DENY')],
  { ref: 'IAMUserAccessToBilling' },
)

export type IAMUserAccessToBilling = Static<typeof IAMUserAccessToBillingSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key identifier, or name, of the tag.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>A custom key-value pair associated with a resource within your organization.</p> <p>You can attach tags to any of the following organization resources.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Organization root</p> </li> <li> <p>Policy</p> </li> </ul>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CreateAccountRequestSchema = Type.Object(
  {
    Email: Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          "<p>The email address of the owner to assign to the new member account. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address.</p>",
      }),
    ]),
    AccountName: Type.Intersect([
      CreateAccountNameSchema,
      Type.Any({ description: 'The friendly name of the member account.' }),
    ]),
    RoleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            '<p>The name of an IAM role that Organizations automatically preconfigures in the new member account. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> </p> </li> <li> <p>Steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide</i> </p> </li> </ul> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
        }),
      ]),
    ),
    IamUserAccessToBilling: Type.Optional(
      Type.Intersect([
        IAMUserAccessToBillingSchema,
        Type.Any({
          description:
            '<p>If set to <code>ALLOW</code>, the new account enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>.</p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the newly created account. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccountRequest' },
)

export type CreateAccountRequest = Static<typeof CreateAccountRequestSchema>

export const FinalizingOrganizationExceptionSchema = Type.Any({
  ref: 'FinalizingOrganizationException',
})

export type FinalizingOrganizationException = Static<typeof FinalizingOrganizationExceptionSchema>

export const CreateGovCloudAccountResponseSchema = Type.Object(
  { CreateAccountStatus: Type.Optional(CreateAccountStatusSchema) },
  { ref: 'CreateGovCloudAccountResponse' },
)

export type CreateGovCloudAccountResponse = Static<typeof CreateGovCloudAccountResponseSchema>

export const CreateGovCloudAccountRequestSchema = Type.Object(
  {
    Email: Type.Intersect([
      EmailSchema,
      Type.Any({
        description:
          "<p>Specifies the email address of the owner to assign to the new member account in the commercial Region. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address. Like all request parameters for <code>CreateGovCloudAccount</code>, the request for the email address for the Amazon Web Services GovCloud (US) account originates from the commercial Region, not from the Amazon Web Services GovCloud (US) Region.</p>",
      }),
    ]),
    AccountName: Type.Intersect([
      CreateAccountNameSchema,
      Type.Any({
        description:
          "<p>The friendly name of the member account. </p> <p>The account name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.) You can't separate characters with a dash (–).</p>",
      }),
    ]),
    RoleName: Type.Optional(
      Type.Intersect([
        RoleNameSchema,
        Type.Any({
          description:
            '<p>(Optional)</p> <p>The name of an IAM role that Organizations automatically preconfigures in the new member accounts in both the Amazon Web Services GovCloud (US) Region and in the commercial Region. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> and steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide.</i> </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
        }),
      ]),
    ),
    IamUserAccessToBilling: Type.Optional(
      Type.Intersect([
        IAMUserAccessToBillingSchema,
        Type.Any({
          description:
            '<p>If set to <code>ALLOW</code>, the new linked account in the commercial Region enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide.</i> </p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the newly created account. These tags are attached to the commercial account associated with the GovCloud account, and not to the GovCloud account itself. To add tags to the actual GovCloud account, call the <a>TagResource</a> operation in the GovCloud region after the new GovCloud account exists.</p> <p>For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateGovCloudAccountRequest' },
)

export type CreateGovCloudAccountRequest = Static<typeof CreateGovCloudAccountRequestSchema>

export const OrganizationIdSchema = Type.String({
  ref: 'OrganizationId',
  pattern: '^o-[a-z0-9]{10,32}$',
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const OrganizationArnSchema = Type.String({
  ref: 'OrganizationArn',
  pattern: '^arn:aws:organizations::\\d{12}:organization\\/o-[a-z0-9]{10,32}',
})

export type OrganizationArn = Static<typeof OrganizationArnSchema>

export const OrganizationFeatureSetSchema = Type.Union(
  [Type.Literal('ALL'), Type.Literal('CONSOLIDATED_BILLING')],
  { ref: 'OrganizationFeatureSet' },
)

export type OrganizationFeatureSet = Static<typeof OrganizationFeatureSetSchema>

export const AccountArnSchema = Type.String({
  ref: 'AccountArn',
  pattern: '^arn:aws:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}',
})

export type AccountArn = Static<typeof AccountArnSchema>

export const PolicyTypeSchema = Type.Union(
  [
    Type.Literal('SERVICE_CONTROL_POLICY'),
    Type.Literal('TAG_POLICY'),
    Type.Literal('BACKUP_POLICY'),
    Type.Literal('AISERVICES_OPT_OUT_POLICY'),
  ],
  { ref: 'PolicyType' },
)

export type PolicyType = Static<typeof PolicyTypeSchema>

export const PolicyTypeStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('PENDING_ENABLE'), Type.Literal('PENDING_DISABLE')],
  { ref: 'PolicyTypeStatus' },
)

export type PolicyTypeStatus = Static<typeof PolicyTypeStatusSchema>

export const PolicyTypeSummarySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([PolicyTypeSchema, Type.Any({ description: 'The name of the policy type.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PolicyTypeStatusSchema,
        Type.Any({
          description:
            'The status of the policy type as it relates to the associated root. To attach a policy of the specified type to a root or to an OU or account in that root, it must be available in the organization and enabled for that root.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicyTypeSummary',
    description: 'Contains information about a policy type and its status in the associated root.',
  },
)

export type PolicyTypeSummary = Static<typeof PolicyTypeSummarySchema>

export const PolicyTypesSchema = Type.Array(PolicyTypeSummarySchema, { ref: 'PolicyTypes' })

export type PolicyTypes = Static<typeof PolicyTypesSchema>

export const OrganizationSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organization ID string requires "o-" followed by from 10 to 32 lowercase letters or digits.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        OrganizationArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    FeatureSet: Type.Optional(
      Type.Intersect([
        OrganizationFeatureSetSchema,
        Type.Any({
          description:
            'Specifies the functionality that currently is available to the organization. If set to "ALL", then all features are enabled and policies can be applied to accounts in the organization. If set to "CONSOLIDATED_BILLING", then only consolidated billing functionality is available. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">Enabling All Features in Your Organization</a> in the <i>Organizations User Guide</i>.',
        }),
      ]),
    ),
    MasterAccountArn: Type.Optional(
      Type.Intersect([
        AccountArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the account that is designated as the management account for the organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    MasterAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of the management account of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
        }),
      ]),
    ),
    MasterAccountEmail: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            'The email address that is associated with the Amazon Web Services account that is designated as the management account for the organization.',
        }),
      ]),
    ),
    AvailablePolicyTypes: Type.Optional(
      Type.Intersect([
        PolicyTypesSchema,
        Type.Any({
          description:
            "<important> <p>Do not use. This field is deprecated and doesn't provide complete information about the policies in your organization.</p> </important> <p>To determine the policies that are enabled and available for use in your organization, use the <a>ListRoots</a> operation instead.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'Organization',
    description:
      'Contains details about an organization. An organization is a collection of accounts that are centrally managed together using consolidated billing, organized hierarchically with organizational units (OUs), and controlled with policies .',
  },
)

export type Organization = Static<typeof OrganizationSchema>

export const CreateOrganizationResponseSchema = Type.Object(
  {
    Organization: Type.Optional(
      Type.Intersect([
        OrganizationSchema,
        Type.Any({
          description: 'A structure that contains details about the newly created organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateOrganizationResponse',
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
  },
)

export type CreateOrganizationResponse = Static<typeof CreateOrganizationResponseSchema>

export const CreateOrganizationRequestSchema = Type.Object(
  {
    FeatureSet: Type.Optional(
      Type.Intersect([
        OrganizationFeatureSetSchema,
        Type.Any({
          description:
            '<p>Specifies the feature set supported by the new organization. Each feature set supports different levels of functionality.</p> <ul> <li> <p> <code>CONSOLIDATED_BILLING</code>: All member accounts have their bills consolidated to and paid by the management account. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-cb-only">Consolidated billing</a> in the <i>Organizations User Guide.</i> </p> <p> The consolidated billing feature subset isn\'t available for organizations in the Amazon Web Services GovCloud (US) Region.</p> </li> <li> <p> <code>ALL</code>: In addition to all the features supported by the consolidated billing feature set, the management account can also apply any policy type to any member account in the organization. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-all">All features</a> in the <i>Organizations User Guide.</i> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateOrganizationRequest' },
)

export type CreateOrganizationRequest = Static<typeof CreateOrganizationRequestSchema>

export const AlreadyInOrganizationExceptionSchema = Type.Any({
  ref: 'AlreadyInOrganizationException',
})

export type AlreadyInOrganizationException = Static<typeof AlreadyInOrganizationExceptionSchema>

export const OrganizationalUnitIdSchema = Type.String({
  ref: 'OrganizationalUnitId',
  pattern: '^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$',
  maxLength: 68,
})

export type OrganizationalUnitId = Static<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitArnSchema = Type.String({
  ref: 'OrganizationalUnitArn',
  pattern:
    '^arn:aws:organizations::\\d{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}',
})

export type OrganizationalUnitArn = Static<typeof OrganizationalUnitArnSchema>

export const OrganizationalUnitNameSchema = Type.String({
  ref: 'OrganizationalUnitName',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 128,
})

export type OrganizationalUnitName = Static<typeof OrganizationalUnitNameSchema>

export const OrganizationalUnitSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        OrganizationalUnitIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) associated with this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        OrganizationalUnitArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of this OU.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        OrganizationalUnitNameSchema,
        Type.Any({
          description:
            '<p>The friendly name of this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationalUnit',
    description:
      'Contains details about an organizational unit (OU). An OU is a container of Amazon Web Services accounts within a root of an organization. Policies that are attached to an OU apply to all accounts contained in that OU and in any child OUs.',
  },
)

export type OrganizationalUnit = Static<typeof OrganizationalUnitSchema>

export const CreateOrganizationalUnitResponseSchema = Type.Object(
  {
    OrganizationalUnit: Type.Optional(
      Type.Intersect([
        OrganizationalUnitSchema,
        Type.Any({ description: 'A structure that contains details about the newly created OU.' }),
      ]),
    ),
  },
  {
    ref: 'CreateOrganizationalUnitResponse',
    examples: [
      {
        OrganizationalUnit: {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'AccountingOU',
        },
      },
    ],
  },
)

export type CreateOrganizationalUnitResponse = Static<typeof CreateOrganizationalUnitResponseSchema>

export const ParentIdSchema = Type.String({
  ref: 'ParentId',
  pattern: '^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$',
  maxLength: 100,
})

export type ParentId = Static<typeof ParentIdSchema>

export const CreateOrganizationalUnitRequestSchema = Type.Object(
  {
    ParentId: Type.Intersect([
      ParentIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the parent root or OU that you want to create the new OU in.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
    Name: Type.Intersect([
      OrganizationalUnitNameSchema,
      Type.Any({ description: 'The friendly name to assign to the new OU.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the newly created OU. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an OU, then the entire request fails and the OU is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreateOrganizationalUnitRequest' },
)

export type CreateOrganizationalUnitRequest = Static<typeof CreateOrganizationalUnitRequestSchema>

export const DuplicateOrganizationalUnitExceptionSchema = Type.Any({
  ref: 'DuplicateOrganizationalUnitException',
})

export type DuplicateOrganizationalUnitException = Static<
  typeof DuplicateOrganizationalUnitExceptionSchema
>

export const ParentNotFoundExceptionSchema = Type.Any({ ref: 'ParentNotFoundException' })

export type ParentNotFoundException = Static<typeof ParentNotFoundExceptionSchema>

export const PolicyArnSchema = Type.String({
  ref: 'PolicyArn',
  pattern:
    '^(arn:aws:organizations::\\d{12}:policy\\/o-[a-z0-9]{10,32}\\/[0-9a-z_]+\\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\\/[0-9a-z_]+\\/p-[0-9a-zA-Z_]{10,128})',
})

export type PolicyArn = Static<typeof PolicyArnSchema>

export const PolicyNameSchema = Type.String({
  ref: 'PolicyName',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 128,
})

export type PolicyName = Static<typeof PolicyNameSchema>

export const PolicyDescriptionSchema = Type.String({
  ref: 'PolicyDescription',
  pattern: '[\\s\\S]*',
  maxLength: 512,
})

export type PolicyDescription = Static<typeof PolicyDescriptionSchema>

export const AwsManagedPolicySchema = Type.Boolean({ ref: 'AwsManagedPolicy' })

export type AwsManagedPolicy = Static<typeof AwsManagedPolicySchema>

export const PolicySummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        PolicyIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        PolicyArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the policy.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description:
            '<p>The friendly name of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionSchema,
        Type.Any({ description: 'The description of the policy.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([PolicyTypeSchema, Type.Any({ description: 'The type of policy.' })]),
    ),
    AwsManaged: Type.Optional(
      Type.Intersect([
        AwsManagedPolicySchema,
        Type.Any({
          description:
            'A boolean value that indicates whether the specified policy is an Amazon Web Services managed policy. If true, then you can attach the policy to roots, OUs, or accounts, but you cannot edit it.',
        }),
      ]),
    ),
  },
  {
    ref: 'PolicySummary',
    description:
      'Contains information about a policy, but does not include the content. To see the content of a policy, see <a>DescribePolicy</a>.',
  },
)

export type PolicySummary = Static<typeof PolicySummarySchema>

export const PolicyContentSchema = Type.String({
  ref: 'PolicyContent',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 1000000,
})

export type PolicyContent = Static<typeof PolicyContentSchema>

export const PolicySchema = Type.Object(
  {
    PolicySummary: Type.Optional(
      Type.Intersect([
        PolicySummarySchema,
        Type.Any({ description: 'A structure that contains additional details about the policy.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        PolicyContentSchema,
        Type.Any({ description: 'The text content of the policy.' }),
      ]),
    ),
  },
  {
    ref: 'Policy',
    description:
      'Contains rules to be applied to the affected accounts. Policies can be attached directly to accounts, or to roots and OUs to affect all accounts in those hierarchies.',
  },
)

export type Policy = Static<typeof PolicySchema>

export const CreatePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description: 'A structure that contains details about the newly created policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreatePolicyResponse',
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
  },
)

export type CreatePolicyResponse = Static<typeof CreatePolicyResponseSchema>

export const CreatePolicyRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      PolicyContentSchema,
      Type.Any({
        description:
          'The policy text content to add to the new policy. The text that you supply must adhere to the rules of the policy type you specify in the <code>Type</code> parameter.',
      }),
    ]),
    Description: Type.Intersect([
      PolicyDescriptionSchema,
      Type.Any({ description: 'An optional description to assign to the policy.' }),
    ]),
    Name: Type.Intersect([
      PolicyNameSchema,
      Type.Any({
        description:
          '<p>The friendly name to assign to the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
      }),
    ]),
    Type: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          '<p>The type of policy to create. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the newly created policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for a policy, then the entire request fails and the policy is not created.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CreatePolicyRequest' },
)

export type CreatePolicyRequest = Static<typeof CreatePolicyRequestSchema>

export const DuplicatePolicyExceptionSchema = Type.Any({ ref: 'DuplicatePolicyException' })

export type DuplicatePolicyException = Static<typeof DuplicatePolicyExceptionSchema>

export const MalformedPolicyDocumentExceptionSchema = Type.Any({
  ref: 'MalformedPolicyDocumentException',
})

export type MalformedPolicyDocumentException = Static<typeof MalformedPolicyDocumentExceptionSchema>

export const PolicyTypeNotAvailableForOrganizationExceptionSchema = Type.Any({
  ref: 'PolicyTypeNotAvailableForOrganizationException',
})

export type PolicyTypeNotAvailableForOrganizationException = Static<
  typeof PolicyTypeNotAvailableForOrganizationExceptionSchema
>

export const DeclineHandshakeResponseSchema = Type.Object(
  {
    Handshake: Type.Optional(
      Type.Intersect([
        HandshakeSchema,
        Type.Any({
          description:
            'A structure that contains details about the declined handshake. The state is updated to show the value <code>DECLINED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeclineHandshakeResponse',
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
  },
)

export type DeclineHandshakeResponse = Static<typeof DeclineHandshakeResponseSchema>

export const DeclineHandshakeRequestSchema = Type.Object(
  {
    HandshakeId: Type.Intersect([
      HandshakeIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the handshake that you want to decline. You can get the ID from the <a>ListHandshakesForAccount</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'DeclineHandshakeRequest' },
)

export type DeclineHandshakeRequest = Static<typeof DeclineHandshakeRequestSchema>

export const OrganizationNotEmptyExceptionSchema = Type.Any({
  ref: 'OrganizationNotEmptyException',
})

export type OrganizationNotEmptyException = Static<typeof OrganizationNotEmptyExceptionSchema>

export const DeleteOrganizationalUnitRequestSchema = Type.Object(
  {
    OrganizationalUnitId: Type.Intersect([
      OrganizationalUnitIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the organizational unit that you want to delete. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'DeleteOrganizationalUnitRequest' },
)

export type DeleteOrganizationalUnitRequest = Static<typeof DeleteOrganizationalUnitRequestSchema>

export const OrganizationalUnitNotEmptyExceptionSchema = Type.Any({
  ref: 'OrganizationalUnitNotEmptyException',
})

export type OrganizationalUnitNotEmptyException = Static<
  typeof OrganizationalUnitNotEmptyExceptionSchema
>

export const OrganizationalUnitNotFoundExceptionSchema = Type.Any({
  ref: 'OrganizationalUnitNotFoundException',
})

export type OrganizationalUnitNotFoundException = Static<
  typeof OrganizationalUnitNotFoundExceptionSchema
>

export const DeletePolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the policy that you want to delete. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
    ]),
  },
  { ref: 'DeletePolicyRequest' },
)

export type DeletePolicyRequest = Static<typeof DeletePolicyRequestSchema>

export const PolicyInUseExceptionSchema = Type.Any({ ref: 'PolicyInUseException' })

export type PolicyInUseException = Static<typeof PolicyInUseExceptionSchema>

export const ResourcePolicyNotFoundExceptionSchema = Type.Any({
  ref: 'ResourcePolicyNotFoundException',
})

export type ResourcePolicyNotFoundException = Static<typeof ResourcePolicyNotFoundExceptionSchema>

export const ServicePrincipalSchema = Type.String({
  ref: 'ServicePrincipal',
  pattern: '[\\w+=,.@-]*',
  minLength: 1,
  maxLength: 128,
})

export type ServicePrincipal = Static<typeof ServicePrincipalSchema>

export const DeregisterDelegatedAdministratorRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The account ID number of the member account in the organization that you want to deregister as a delegated administrator.',
      }),
    ]),
    ServicePrincipal: Type.Intersect([
      ServicePrincipalSchema,
      Type.Any({
        description:
          '<p>The service principal name of an Amazon Web Services service for which the account is a delegated administrator.</p> <p>Delegated administrator privileges are revoked for only the specified Amazon Web Services service from the member account. If the specified service is the only service for which the member account is a delegated administrator, the operation also revokes Organizations read action permissions.</p>',
      }),
    ]),
  },
  { ref: 'DeregisterDelegatedAdministratorRequest' },
)

export type DeregisterDelegatedAdministratorRequest = Static<
  typeof DeregisterDelegatedAdministratorRequestSchema
>

export const AccountNotRegisteredExceptionSchema = Type.Any({
  ref: 'AccountNotRegisteredException',
})

export type AccountNotRegisteredException = Static<typeof AccountNotRegisteredExceptionSchema>

export const AccountNameSchema = Type.String({
  ref: 'AccountName',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 128,
})

export type AccountName = Static<typeof AccountNameSchema>

export const AccountStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('SUSPENDED'), Type.Literal('PENDING_CLOSURE')],
  { ref: 'AccountStatus' },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const AccountJoinedMethodSchema = Type.Union(
  [Type.Literal('INVITED'), Type.Literal('CREATED')],
  { ref: 'AccountJoinedMethod' },
)

export type AccountJoinedMethod = Static<typeof AccountJoinedMethodSchema>

export const AccountSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        AccountArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the account.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            '<p>The email address associated with the Amazon Web Services account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for this parameter is a string of characters that represents a standard internet email address.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AccountNameSchema,
        Type.Any({
          description:
            '<p>The friendly name of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AccountStatusSchema,
        Type.Any({ description: 'The status of the account in the organization.' }),
      ]),
    ),
    JoinedMethod: Type.Optional(
      Type.Intersect([
        AccountJoinedMethodSchema,
        Type.Any({ description: 'The method by which the account joined the organization.' }),
      ]),
    ),
    JoinedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the account became a part of the organization.' }),
      ]),
    ),
  },
  {
    ref: 'Account',
    description:
      'Contains information about an Amazon Web Services account that is a member of an organization.',
  },
)

export type Account = Static<typeof AccountSchema>

export const DescribeAccountResponseSchema = Type.Object(
  {
    Account: Type.Optional(
      Type.Intersect([
        AccountSchema,
        Type.Any({
          description: 'A structure that contains information about the requested account.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeAccountResponse',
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
  },
)

export type DescribeAccountResponse = Static<typeof DescribeAccountResponseSchema>

export const DescribeAccountRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the Amazon Web Services account that you want information about. You can get the ID from the <a>ListAccounts</a> or <a>ListAccountsForParent</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
      }),
    ]),
  },
  { ref: 'DescribeAccountRequest' },
)

export type DescribeAccountRequest = Static<typeof DescribeAccountRequestSchema>

export const DescribeCreateAccountStatusResponseSchema = Type.Object(
  {
    CreateAccountStatus: Type.Optional(
      Type.Intersect([
        CreateAccountStatusSchema,
        Type.Any({
          description:
            'A structure that contains the current status of an account creation request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCreateAccountStatusResponse',
    examples: [
      {
        CreateAccountStatus: {
          AccountId: '333333333333',
          Id: 'car-exampleaccountcreationrequestid',
          State: 'SUCCEEDED',
        },
      },
    ],
  },
)

export type DescribeCreateAccountStatusResponse = Static<
  typeof DescribeCreateAccountStatusResponseSchema
>

export const DescribeCreateAccountStatusRequestSchema = Type.Object(
  {
    CreateAccountRequestId: Type.Intersect([
      CreateAccountRequestIdSchema,
      Type.Any({
        description:
          '<p>Specifies the <code>Id</code> value that uniquely identifies the <code>CreateAccount</code> request. You can get the value from the <code>CreateAccountStatus.Id</code> response in an earlier <a>CreateAccount</a> request, or from the <a>ListCreateAccountStatus</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'DescribeCreateAccountStatusRequest' },
)

export type DescribeCreateAccountStatusRequest = Static<
  typeof DescribeCreateAccountStatusRequestSchema
>

export const CreateAccountStatusNotFoundExceptionSchema = Type.Any({
  ref: 'CreateAccountStatusNotFoundException',
})

export type CreateAccountStatusNotFoundException = Static<
  typeof CreateAccountStatusNotFoundExceptionSchema
>

export const EffectivePolicyTypeSchema = Type.Union(
  [
    Type.Literal('TAG_POLICY'),
    Type.Literal('BACKUP_POLICY'),
    Type.Literal('AISERVICES_OPT_OUT_POLICY'),
  ],
  { ref: 'EffectivePolicyType' },
)

export type EffectivePolicyType = Static<typeof EffectivePolicyTypeSchema>

export const EffectivePolicySchema = Type.Object(
  {
    PolicyContent: Type.Optional(
      Type.Intersect([
        PolicyContentSchema,
        Type.Any({ description: 'The text content of the policy.' }),
      ]),
    ),
    LastUpdatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time of the last update to this policy.' }),
      ]),
    ),
    TargetId: Type.Optional(
      Type.Intersect([
        PolicyTargetIdSchema,
        Type.Any({ description: 'The account ID of the policy target. ' }),
      ]),
    ),
    PolicyType: Type.Optional(
      Type.Intersect([EffectivePolicyTypeSchema, Type.Any({ description: 'The policy type.' })]),
    ),
  },
  {
    ref: 'EffectivePolicy',
    description:
      'Contains rules to be applied to the affected accounts. The effective policy is the aggregation of any policies the account inherits, plus any policy directly attached to the account.',
  },
)

export type EffectivePolicy = Static<typeof EffectivePolicySchema>

export const DescribeEffectivePolicyResponseSchema = Type.Object(
  {
    EffectivePolicy: Type.Optional(
      Type.Intersect([
        EffectivePolicySchema,
        Type.Any({ description: 'The contents of the effective policy.' }),
      ]),
    ),
  },
  { ref: 'DescribeEffectivePolicyResponse' },
)

export type DescribeEffectivePolicyResponse = Static<typeof DescribeEffectivePolicyResponseSchema>

export const DescribeEffectivePolicyRequestSchema = Type.Object(
  {
    PolicyType: Type.Intersect([
      EffectivePolicyTypeSchema,
      Type.Any({
        description:
          '<p>The type of policy that you want information about. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
    ]),
    TargetId: Type.Optional(
      Type.Intersect([
        PolicyTargetIdSchema,
        Type.Any({
          description:
            "When you're signed in as the management account, specify the ID of the account that you want details about. Specifying an organization root or organizational unit (OU) as the target is not supported.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeEffectivePolicyRequest' },
)

export type DescribeEffectivePolicyRequest = Static<typeof DescribeEffectivePolicyRequestSchema>

export const EffectivePolicyNotFoundExceptionSchema = Type.Any({
  ref: 'EffectivePolicyNotFoundException',
})

export type EffectivePolicyNotFoundException = Static<typeof EffectivePolicyNotFoundExceptionSchema>

export const DescribeHandshakeResponseSchema = Type.Object(
  {
    Handshake: Type.Optional(
      Type.Intersect([
        HandshakeSchema,
        Type.Any({
          description: 'A structure that contains information about the specified handshake.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeHandshakeResponse',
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
  },
)

export type DescribeHandshakeResponse = Static<typeof DescribeHandshakeResponseSchema>

export const DescribeHandshakeRequestSchema = Type.Object(
  {
    HandshakeId: Type.Intersect([
      HandshakeIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the handshake that you want information about. You can get the ID from the original call to <a>InviteAccountToOrganization</a>, or from a call to <a>ListHandshakesForAccount</a> or <a>ListHandshakesForOrganization</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'DescribeHandshakeRequest' },
)

export type DescribeHandshakeRequest = Static<typeof DescribeHandshakeRequestSchema>

export const DescribeOrganizationResponseSchema = Type.Object(
  {
    Organization: Type.Optional(
      Type.Intersect([
        OrganizationSchema,
        Type.Any({
          description:
            "<p>A structure that contains information about the organization.</p> <important> <p>The <code>AvailablePolicyTypes</code> part of the response is deprecated, and you shouldn't use it in your apps. It doesn't include any policy type supported by Organizations other than SCPs. To determine which policy types are enabled in your organization, use the <code> <a>ListRoots</a> </code> operation.</p> </important>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeOrganizationResponse',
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
  },
)

export type DescribeOrganizationResponse = Static<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationalUnitResponseSchema = Type.Object(
  {
    OrganizationalUnit: Type.Optional(
      Type.Intersect([
        OrganizationalUnitSchema,
        Type.Any({ description: 'A structure that contains details about the specified OU.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeOrganizationalUnitResponse',
    examples: [
      {
        OrganizationalUnit: {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'Accounting Group',
        },
      },
    ],
  },
)

export type DescribeOrganizationalUnitResponse = Static<
  typeof DescribeOrganizationalUnitResponseSchema
>

export const DescribeOrganizationalUnitRequestSchema = Type.Object(
  {
    OrganizationalUnitId: Type.Intersect([
      OrganizationalUnitIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the organizational unit that you want details about. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
      }),
    ]),
  },
  { ref: 'DescribeOrganizationalUnitRequest' },
)

export type DescribeOrganizationalUnitRequest = Static<
  typeof DescribeOrganizationalUnitRequestSchema
>

export const DescribePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({ description: 'A structure that contains details about the specified policy.' }),
      ]),
    ),
  },
  {
    ref: 'DescribePolicyResponse',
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
  },
)

export type DescribePolicyResponse = Static<typeof DescribePolicyResponseSchema>

export const DescribePolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the policy that you want details about. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
    ]),
  },
  { ref: 'DescribePolicyRequest' },
)

export type DescribePolicyRequest = Static<typeof DescribePolicyRequestSchema>

export const ResourcePolicyIdSchema = Type.String({
  ref: 'ResourcePolicyId',
  pattern: '^rp-[0-9a-zA-Z_]{4,128}$',
  maxLength: 131,
})

export type ResourcePolicyId = Static<typeof ResourcePolicyIdSchema>

export const ResourcePolicyArnSchema = Type.String({
  ref: 'ResourcePolicyArn',
  pattern:
    '^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\\d{12}:resourcepolicy\\/o-[a-z0-9]{10,32}\\/rp-[0-9a-zA-Z_]{4,128}',
})

export type ResourcePolicyArn = Static<typeof ResourcePolicyArnSchema>

export const ResourcePolicySummarySchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourcePolicyIdSchema,
        Type.Any({ description: 'The unique identifier (ID) of the resource policy.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ResourcePolicyArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource policy.' }),
      ]),
    ),
  },
  {
    ref: 'ResourcePolicySummary',
    description: 'A structure that contains resource policy ID and Amazon Resource Name (ARN).',
  },
)

export type ResourcePolicySummary = Static<typeof ResourcePolicySummarySchema>

export const ResourcePolicyContentSchema = Type.String({
  ref: 'ResourcePolicyContent',
  pattern: '[\\s\\S]*',
  minLength: 1,
  maxLength: 40000,
})

export type ResourcePolicyContent = Static<typeof ResourcePolicyContentSchema>

export const ResourcePolicySchema = Type.Object(
  {
    ResourcePolicySummary: Type.Optional(
      Type.Intersect([
        ResourcePolicySummarySchema,
        Type.Any({
          description:
            'A structure that contains resource policy ID and Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        ResourcePolicyContentSchema,
        Type.Any({ description: 'The policy text of the resource policy.' }),
      ]),
    ),
  },
  {
    ref: 'ResourcePolicy',
    description: 'A structure that contains details about a resource policy.',
  },
)

export type ResourcePolicy = Static<typeof ResourcePolicySchema>

export const DescribeResourcePolicyResponseSchema = Type.Object(
  {
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({ description: 'A structure that contains details about the resource policy.' }),
      ]),
    ),
  },
  { ref: 'DescribeResourcePolicyResponse' },
)

export type DescribeResourcePolicyResponse = Static<typeof DescribeResourcePolicyResponseSchema>

export const DetachPolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the policy you want to detach. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
    ]),
    TargetId: Type.Intersect([
      PolicyTargetIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root, OU, or account that you want to detach the policy from. You can get the ID from the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DetachPolicyRequest' },
)

export type DetachPolicyRequest = Static<typeof DetachPolicyRequestSchema>

export const PolicyNotAttachedExceptionSchema = Type.Any({ ref: 'PolicyNotAttachedException' })

export type PolicyNotAttachedException = Static<typeof PolicyNotAttachedExceptionSchema>

export const DisableAWSServiceAccessRequestSchema = Type.Object(
  {
    ServicePrincipal: Type.Intersect([
      ServicePrincipalSchema,
      Type.Any({
        description:
          'The service principal name of the Amazon Web Services service for which you want to disable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
      }),
    ]),
  },
  { ref: 'DisableAWSServiceAccessRequest' },
)

export type DisableAWSServiceAccessRequest = Static<typeof DisableAWSServiceAccessRequestSchema>

export const RootIdSchema = Type.String({
  ref: 'RootId',
  pattern: '^r-[0-9a-z]{4,32}$',
  maxLength: 34,
})

export type RootId = Static<typeof RootIdSchema>

export const RootArnSchema = Type.String({
  ref: 'RootArn',
  pattern: '^arn:aws:organizations::\\d{12}:root\\/o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}',
})

export type RootArn = Static<typeof RootArnSchema>

export const RootNameSchema = Type.String({ ref: 'RootName', minLength: 1, maxLength: 128 })

export type RootName = Static<typeof RootNameSchema>

export const RootSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        RootIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) for the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        RootArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the root.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        RootNameSchema,
        Type.Any({
          description:
            '<p>The friendly name of the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
    PolicyTypes: Type.Optional(
      Type.Intersect([
        PolicyTypesSchema,
        Type.Any({
          description:
            '<p>The types of policies that are currently enabled for the root and therefore can be attached to the root or to its OUs or accounts.</p> <note> <p>Even if a policy type is shown as available in the organization, you can separately enable and disable them at the root level by using <a>EnablePolicyType</a> and <a>DisablePolicyType</a>. Use <a>DescribeOrganization</a> to see the availability of the policy types in that organization.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'Root',
    description:
      'Contains details about a root. A root is a top-level parent node in the hierarchy of an organization that can contain organizational units (OUs) and accounts. The root contains every Amazon Web Services account in the organization.',
  },
)

export type Root = Static<typeof RootSchema>

export const DisablePolicyTypeResponseSchema = Type.Object(
  {
    Root: Type.Optional(
      Type.Intersect([
        RootSchema,
        Type.Any({
          description:
            'A structure that shows the root with the updated list of enabled policy types.',
        }),
      ]),
    ),
  },
  {
    ref: 'DisablePolicyTypeResponse',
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
  },
)

export type DisablePolicyTypeResponse = Static<typeof DisablePolicyTypeResponseSchema>

export const DisablePolicyTypeRequestSchema = Type.Object(
  {
    RootId: Type.Intersect([
      RootIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root in which you want to disable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
      }),
    ]),
    PolicyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          '<p>The policy type that you want to disable in this root. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'DisablePolicyTypeRequest' },
)

export type DisablePolicyTypeRequest = Static<typeof DisablePolicyTypeRequestSchema>

export const RootNotFoundExceptionSchema = Type.Any({ ref: 'RootNotFoundException' })

export type RootNotFoundException = Static<typeof RootNotFoundExceptionSchema>

export const EnableAWSServiceAccessRequestSchema = Type.Object(
  {
    ServicePrincipal: Type.Intersect([
      ServicePrincipalSchema,
      Type.Any({
        description:
          'The service principal name of the Amazon Web Services service for which you want to enable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
      }),
    ]),
  },
  { ref: 'EnableAWSServiceAccessRequest' },
)

export type EnableAWSServiceAccessRequest = Static<typeof EnableAWSServiceAccessRequestSchema>

export const EnableAllFeaturesResponseSchema = Type.Object(
  {
    Handshake: Type.Optional(
      Type.Intersect([
        HandshakeSchema,
        Type.Any({
          description:
            'A structure that contains details about the handshake created to support this request to enable all features in the organization.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnableAllFeaturesResponse',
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
  },
)

export type EnableAllFeaturesResponse = Static<typeof EnableAllFeaturesResponseSchema>

export const EnableAllFeaturesRequestSchema = Type.Object({}, { ref: 'EnableAllFeaturesRequest' })

export type EnableAllFeaturesRequest = Static<typeof EnableAllFeaturesRequestSchema>

export const EnablePolicyTypeResponseSchema = Type.Object(
  {
    Root: Type.Optional(
      Type.Intersect([
        RootSchema,
        Type.Any({
          description:
            'A structure that shows the root with the updated list of enabled policy types.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnablePolicyTypeResponse',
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
  },
)

export type EnablePolicyTypeResponse = Static<typeof EnablePolicyTypeResponseSchema>

export const EnablePolicyTypeRequestSchema = Type.Object(
  {
    RootId: Type.Intersect([
      RootIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root in which you want to enable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
      }),
    ]),
    PolicyType: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          '<p>The policy type that you want to enable. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'EnablePolicyTypeRequest' },
)

export type EnablePolicyTypeRequest = Static<typeof EnablePolicyTypeRequestSchema>

export const PolicyTypeAlreadyEnabledExceptionSchema = Type.Any({
  ref: 'PolicyTypeAlreadyEnabledException',
})

export type PolicyTypeAlreadyEnabledException = Static<
  typeof PolicyTypeAlreadyEnabledExceptionSchema
>

export const InviteAccountToOrganizationResponseSchema = Type.Object(
  {
    Handshake: Type.Optional(
      Type.Intersect([
        HandshakeSchema,
        Type.Any({
          description:
            'A structure that contains details about the handshake that is created to support this invitation request.',
        }),
      ]),
    ),
  },
  {
    ref: 'InviteAccountToOrganizationResponse',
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
  },
)

export type InviteAccountToOrganizationResponse = Static<
  typeof InviteAccountToOrganizationResponseSchema
>

export const HandshakeNotesSchema = Type.String({
  ref: 'HandshakeNotes',
  pattern: '[\\s\\S]*',
  maxLength: 1024,
})

export type HandshakeNotes = Static<typeof HandshakeNotesSchema>

export const InviteAccountToOrganizationRequestSchema = Type.Object(
  {
    Target: Type.Intersect([
      HandshakePartySchema,
      Type.Any({
        description:
          '<p>The identifier (ID) of the Amazon Web Services account that you want to invite to join your organization. This is a JSON object that contains the following elements:</p> <p> <code>{ "Type": "ACCOUNT", "Id": "&lt;<i> <b>account id number</b> </i>&gt;" }</code> </p> <p>If you use the CLI, you can submit this as a single string, similar to the following example:</p> <p> <code>--target Id=123456789012,Type=ACCOUNT</code> </p> <p>If you specify <code>"Type": "ACCOUNT"</code>, you must provide the Amazon Web Services account ID number as the <code>Id</code>. If you specify <code>"Type": "EMAIL"</code>, you must specify the email address that is associated with the account.</p> <p> <code>--target Id=diego@example.com,Type=EMAIL</code> </p>',
      }),
    ]),
    Notes: Type.Optional(
      Type.Intersect([
        HandshakeNotesSchema,
        Type.Any({
          description:
            'Additional information that you want to include in the generated email to the recipient account owner.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the account when it becomes a member of the organization. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <important> <p>Any tags in the request are checked for compliance with any applicable tag policies when the request is made. The request is rejected if the tags in the request don\'t match the requirements of the policy at that time. Tag policy compliance is <i> <b>not</b> </i> checked again when the invitation is accepted and the tags are actually attached to the account. That means that if the tag policy changes between the invitation and the acceptance, then that tags could potentially be non-compliant.</p> </important> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an account, then the entire request fails and invitations are not sent.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'InviteAccountToOrganizationRequest' },
)

export type InviteAccountToOrganizationRequest = Static<
  typeof InviteAccountToOrganizationRequestSchema
>

export const AccountOwnerNotVerifiedExceptionSchema = Type.Any({
  ref: 'AccountOwnerNotVerifiedException',
})

export type AccountOwnerNotVerifiedException = Static<typeof AccountOwnerNotVerifiedExceptionSchema>

export const DuplicateHandshakeExceptionSchema = Type.Any({ ref: 'DuplicateHandshakeException' })

export type DuplicateHandshakeException = Static<typeof DuplicateHandshakeExceptionSchema>

export const MasterCannotLeaveOrganizationExceptionSchema = Type.Any({
  ref: 'MasterCannotLeaveOrganizationException',
})

export type MasterCannotLeaveOrganizationException = Static<
  typeof MasterCannotLeaveOrganizationExceptionSchema
>

export const EnabledServicePrincipalSchema = Type.Object(
  {
    ServicePrincipal: Type.Optional(
      Type.Intersect([
        ServicePrincipalSchema,
        Type.Any({
          description:
            'The name of the service principal. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
        }),
      ]),
    ),
    DateEnabled: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the service principal was enabled for integration with Organizations.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnabledServicePrincipal',
    description:
      'A structure that contains details of a service principal that represents an Amazon Web Services service that is enabled to integrate with Organizations.',
  },
)

export type EnabledServicePrincipal = Static<typeof EnabledServicePrincipalSchema>

export const EnabledServicePrincipalsSchema = Type.Array(EnabledServicePrincipalSchema, {
  ref: 'EnabledServicePrincipals',
})

export type EnabledServicePrincipals = Static<typeof EnabledServicePrincipalsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\s\\S]*',
  maxLength: 100000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListAWSServiceAccessForOrganizationResponseSchema = Type.Object(
  {
    EnabledServicePrincipals: Type.Optional(
      Type.Intersect([
        EnabledServicePrincipalsSchema,
        Type.Any({
          description:
            'A list of the service principals for the services that are enabled to integrate with your organization. Each principal is a structure that includes the name and the date that it was enabled for integration with Organizations.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListAWSServiceAccessForOrganizationResponse' },
)

export type ListAWSServiceAccessForOrganizationResponse = Static<
  typeof ListAWSServiceAccessForOrganizationResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 20 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAWSServiceAccessForOrganizationRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAWSServiceAccessForOrganizationRequest' },
)

export type ListAWSServiceAccessForOrganizationRequest = Static<
  typeof ListAWSServiceAccessForOrganizationRequestSchema
>

export const AccountsSchema = Type.Array(AccountSchema, { ref: 'Accounts' })

export type Accounts = Static<typeof AccountsSchema>

export const ListAccountsResponseSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountsSchema,
        Type.Any({ description: 'A list of objects in the organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAccountsResponse',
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
  },
)

export type ListAccountsResponse = Static<typeof ListAccountsResponseSchema>

export const ListAccountsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAccountsRequest' },
)

export type ListAccountsRequest = Static<typeof ListAccountsRequestSchema>

export const ListAccountsForParentResponseSchema = Type.Object(
  {
    Accounts: Type.Optional(
      Type.Intersect([
        AccountsSchema,
        Type.Any({ description: 'A list of the accounts in the specified root or OU.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListAccountsForParentResponse',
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
  },
)

export type ListAccountsForParentResponse = Static<typeof ListAccountsForParentResponseSchema>

export const ListAccountsForParentRequestSchema = Type.Object(
  {
    ParentId: Type.Intersect([
      ParentIdSchema,
      Type.Any({
        description:
          'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListAccountsForParentRequest' },
)

export type ListAccountsForParentRequest = Static<typeof ListAccountsForParentRequestSchema>

export const ChildIdSchema = Type.String({
  ref: 'ChildId',
  pattern: '^(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$',
  maxLength: 100,
})

export type ChildId = Static<typeof ChildIdSchema>

export const ChildTypeSchema = Type.Union(
  [Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATIONAL_UNIT')],
  { ref: 'ChildType' },
)

export type ChildType = Static<typeof ChildTypeSchema>

export const ChildSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ChildIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of this child entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ChildTypeSchema,
        Type.Any({ description: 'The type of this child entity.' }),
      ]),
    ),
  },
  { ref: 'Child', description: 'Contains a list of child entities, either OUs or accounts.' },
)

export type Child = Static<typeof ChildSchema>

export const ChildrenSchema = Type.Array(ChildSchema, { ref: 'Children' })

export type Children = Static<typeof ChildrenSchema>

export const ListChildrenResponseSchema = Type.Object(
  {
    Children: Type.Optional(
      Type.Intersect([
        ChildrenSchema,
        Type.Any({ description: 'The list of children of the specified parent container.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListChildrenResponse',
    examples: [
      {
        Children: [
          { Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' },
          { Id: 'ou-examplerootid111-exampleouid222', Type: 'ORGANIZATIONAL_UNIT' },
        ],
      },
    ],
  },
)

export type ListChildrenResponse = Static<typeof ListChildrenResponseSchema>

export const ListChildrenRequestSchema = Type.Object(
  {
    ParentId: Type.Intersect([
      ParentIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) for the parent root or OU whose children you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
    ChildType: Type.Intersect([
      ChildTypeSchema,
      Type.Any({ description: 'Filters the output to include only the specified child type.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListChildrenRequest' },
)

export type ListChildrenRequest = Static<typeof ListChildrenRequestSchema>

export const CreateAccountStatusesSchema = Type.Array(CreateAccountStatusSchema, {
  ref: 'CreateAccountStatuses',
})

export type CreateAccountStatuses = Static<typeof CreateAccountStatusesSchema>

export const ListCreateAccountStatusResponseSchema = Type.Object(
  {
    CreateAccountStatuses: Type.Optional(
      Type.Intersect([
        CreateAccountStatusesSchema,
        Type.Any({
          description:
            'A list of objects with details about the requests. Certain elements, such as the accountId number, are present in the output only after the account has been successfully created.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListCreateAccountStatusResponse',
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
  },
)

export type ListCreateAccountStatusResponse = Static<typeof ListCreateAccountStatusResponseSchema>

export const CreateAccountStatesSchema = Type.Array(CreateAccountStateSchema, {
  ref: 'CreateAccountStates',
})

export type CreateAccountStates = Static<typeof CreateAccountStatesSchema>

export const ListCreateAccountStatusRequestSchema = Type.Object(
  {
    States: Type.Optional(
      Type.Intersect([
        CreateAccountStatesSchema,
        Type.Any({
          description:
            "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListCreateAccountStatusRequest' },
)

export type ListCreateAccountStatusRequest = Static<typeof ListCreateAccountStatusRequestSchema>

export const DelegatedAdministratorSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: "The unique identifier (ID) of the delegated administrator's account.",
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        AccountArnSchema,
        Type.Any({
          description: "The Amazon Resource Name (ARN) of the delegated administrator's account.",
        }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            "The email address that is associated with the delegated administrator's Amazon Web Services account.",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        AccountNameSchema,
        Type.Any({ description: "The friendly name of the delegated administrator's account." }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AccountStatusSchema,
        Type.Any({
          description: "The status of the delegated administrator's account in the organization.",
        }),
      ]),
    ),
    JoinedMethod: Type.Optional(
      Type.Intersect([
        AccountJoinedMethodSchema,
        Type.Any({
          description:
            "The method by which the delegated administrator's account joined the organization.",
        }),
      ]),
    ),
    JoinedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            "The date when the delegated administrator's account became a part of the organization.",
        }),
      ]),
    ),
    DelegationEnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the account was made a delegated administrator.' }),
      ]),
    ),
  },
  {
    ref: 'DelegatedAdministrator',
    description: 'Contains information about the delegated administrator.',
  },
)

export type DelegatedAdministrator = Static<typeof DelegatedAdministratorSchema>

export const DelegatedAdministratorsSchema = Type.Array(DelegatedAdministratorSchema, {
  ref: 'DelegatedAdministrators',
})

export type DelegatedAdministrators = Static<typeof DelegatedAdministratorsSchema>

export const ListDelegatedAdministratorsResponseSchema = Type.Object(
  {
    DelegatedAdministrators: Type.Optional(
      Type.Intersect([
        DelegatedAdministratorsSchema,
        Type.Any({ description: 'The list of delegated administrators in your organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListDelegatedAdministratorsResponse' },
)

export type ListDelegatedAdministratorsResponse = Static<
  typeof ListDelegatedAdministratorsResponseSchema
>

export const ListDelegatedAdministratorsRequestSchema = Type.Object(
  {
    ServicePrincipal: Type.Optional(
      Type.Intersect([
        ServicePrincipalSchema,
        Type.Any({
          description:
            "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDelegatedAdministratorsRequest' },
)

export type ListDelegatedAdministratorsRequest = Static<
  typeof ListDelegatedAdministratorsRequestSchema
>

export const DelegatedServiceSchema = Type.Object(
  {
    ServicePrincipal: Type.Optional(
      Type.Intersect([
        ServicePrincipalSchema,
        Type.Any({
          description:
            'The name of an Amazon Web Services service that can request an operation for the specified service. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
        }),
      ]),
    ),
    DelegationEnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date that the account became a delegated administrator for this service. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DelegatedService',
    description:
      'Contains information about the Amazon Web Services service for which the account is a delegated administrator.',
  },
)

export type DelegatedService = Static<typeof DelegatedServiceSchema>

export const DelegatedServicesSchema = Type.Array(DelegatedServiceSchema, {
  ref: 'DelegatedServices',
})

export type DelegatedServices = Static<typeof DelegatedServicesSchema>

export const ListDelegatedServicesForAccountResponseSchema = Type.Object(
  {
    DelegatedServices: Type.Optional(
      Type.Intersect([
        DelegatedServicesSchema,
        Type.Any({
          description: 'The services for which the account is a delegated administrator.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListDelegatedServicesForAccountResponse' },
)

export type ListDelegatedServicesForAccountResponse = Static<
  typeof ListDelegatedServicesForAccountResponseSchema
>

export const ListDelegatedServicesForAccountRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The account ID number of a delegated administrator account in the organization.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDelegatedServicesForAccountRequest' },
)

export type ListDelegatedServicesForAccountRequest = Static<
  typeof ListDelegatedServicesForAccountRequestSchema
>

export const HandshakesSchema = Type.Array(HandshakeSchema, { ref: 'Handshakes' })

export type Handshakes = Static<typeof HandshakesSchema>

export const ListHandshakesForAccountResponseSchema = Type.Object(
  {
    Handshakes: Type.Optional(
      Type.Intersect([
        HandshakesSchema,
        Type.Any({
          description:
            'A list of <a>Handshake</a> objects with details about each of the handshakes that is associated with the specified account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListHandshakesForAccountResponse',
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
  },
)

export type ListHandshakesForAccountResponse = Static<typeof ListHandshakesForAccountResponseSchema>

export const HandshakeFilterSchema = Type.Object(
  {
    ActionType: Type.Optional(
      Type.Intersect([
        ActionTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the type of handshake action.</p> <p>If you specify <code>ActionType</code>, you cannot also specify <code>ParentHandshakeId</code>.</p>',
        }),
      ]),
    ),
    ParentHandshakeId: Type.Optional(
      Type.Intersect([
        HandshakeIdSchema,
        Type.Any({
          description:
            '<p>Specifies the parent handshake. Only used for handshake types that are a child of another type.</p> <p>If you specify <code>ParentHandshakeId</code>, you cannot also specify <code>ActionType</code>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HandshakeFilter',
    description: 'Specifies the criteria that are used to select the handshakes for the operation.',
  },
)

export type HandshakeFilter = Static<typeof HandshakeFilterSchema>

export const ListHandshakesForAccountRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        HandshakeFilterSchema,
        Type.Any({
          description:
            'Filters the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE_ALL_FEATURES</code>, or <code>APPROVE_ALL_FEATURES</code>. Alternatively, for the <code>ENABLE_ALL_FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListHandshakesForAccountRequest' },
)

export type ListHandshakesForAccountRequest = Static<typeof ListHandshakesForAccountRequestSchema>

export const ListHandshakesForOrganizationResponseSchema = Type.Object(
  {
    Handshakes: Type.Optional(
      Type.Intersect([
        HandshakesSchema,
        Type.Any({
          description:
            'A list of <a>Handshake</a> objects with details about each of the handshakes that are associated with an organization.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListHandshakesForOrganizationResponse',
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
  },
)

export type ListHandshakesForOrganizationResponse = Static<
  typeof ListHandshakesForOrganizationResponseSchema
>

export const ListHandshakesForOrganizationRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        HandshakeFilterSchema,
        Type.Any({
          description:
            'A filter of the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE-ALL-FEATURES</code>, or <code>APPROVE-ALL-FEATURES</code>. Alternatively, for the <code>ENABLE-ALL-FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify the <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListHandshakesForOrganizationRequest' },
)

export type ListHandshakesForOrganizationRequest = Static<
  typeof ListHandshakesForOrganizationRequestSchema
>

export const OrganizationalUnitsSchema = Type.Array(OrganizationalUnitSchema, {
  ref: 'OrganizationalUnits',
})

export type OrganizationalUnits = Static<typeof OrganizationalUnitsSchema>

export const ListOrganizationalUnitsForParentResponseSchema = Type.Object(
  {
    OrganizationalUnits: Type.Optional(
      Type.Intersect([
        OrganizationalUnitsSchema,
        Type.Any({ description: 'A list of the OUs in the specified root or parent OU.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOrganizationalUnitsForParentResponse',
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
  },
)

export type ListOrganizationalUnitsForParentResponse = Static<
  typeof ListOrganizationalUnitsForParentResponseSchema
>

export const ListOrganizationalUnitsForParentRequestSchema = Type.Object(
  {
    ParentId: Type.Intersect([
      ParentIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root or OU whose child OUs you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationalUnitsForParentRequest' },
)

export type ListOrganizationalUnitsForParentRequest = Static<
  typeof ListOrganizationalUnitsForParentRequestSchema
>

export const ParentTypeSchema = Type.Union(
  [Type.Literal('ROOT'), Type.Literal('ORGANIZATIONAL_UNIT')],
  { ref: 'ParentType' },
)

export type ParentType = Static<typeof ParentTypeSchema>

export const ParentSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ParentIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of the parent entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ParentTypeSchema,
        Type.Any({ description: 'The type of the parent entity.' }),
      ]),
    ),
  },
  {
    ref: 'Parent',
    description:
      'Contains information about either a root or an organizational unit (OU) that can contain OUs or accounts in an organization.',
  },
)

export type Parent = Static<typeof ParentSchema>

export const ParentsSchema = Type.Array(ParentSchema, { ref: 'Parents' })

export type Parents = Static<typeof ParentsSchema>

export const ListParentsResponseSchema = Type.Object(
  {
    Parents: Type.Optional(
      Type.Intersect([
        ParentsSchema,
        Type.Any({ description: 'A list of parents for the specified child account or OU.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListParentsResponse',
    examples: [
      { Parents: [{ Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' }] },
    ],
  },
)

export type ListParentsResponse = Static<typeof ListParentsResponseSchema>

export const ListParentsRequestSchema = Type.Object(
  {
    ChildId: Type.Intersect([
      ChildIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the OU or account whose parent containers you want to list. Don\'t specify a root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListParentsRequest' },
)

export type ListParentsRequest = Static<typeof ListParentsRequestSchema>

export const ChildNotFoundExceptionSchema = Type.Any({ ref: 'ChildNotFoundException' })

export type ChildNotFoundException = Static<typeof ChildNotFoundExceptionSchema>

export const PoliciesSchema = Type.Array(PolicySummarySchema, { ref: 'Policies' })

export type Policies = Static<typeof PoliciesSchema>

export const ListPoliciesResponseSchema = Type.Object(
  {
    Policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({
          description:
            "A list of policies that match the filter criteria in the request. The output list doesn't include the policy contents. To see the content for a policy, see <a>DescribePolicy</a>.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPoliciesResponse',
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
  },
)

export type ListPoliciesResponse = Static<typeof ListPoliciesResponseSchema>

export const ListPoliciesRequestSchema = Type.Object(
  {
    Filter: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          '<p>Specifies the type of policy that you want to include in the response. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPoliciesRequest' },
)

export type ListPoliciesRequest = Static<typeof ListPoliciesRequestSchema>

export const ListPoliciesForTargetResponseSchema = Type.Object(
  {
    Policies: Type.Optional(
      Type.Intersect([
        PoliciesSchema,
        Type.Any({ description: 'The list of policies that match the criteria in the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListPoliciesForTargetResponse',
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
  },
)

export type ListPoliciesForTargetResponse = Static<typeof ListPoliciesForTargetResponseSchema>

export const ListPoliciesForTargetRequestSchema = Type.Object(
  {
    TargetId: Type.Intersect([
      PolicyTargetIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root, organizational unit, or account whose policies you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
    Filter: Type.Intersect([
      PolicyTypeSchema,
      Type.Any({
        description:
          '<p>The type of policy that you want to include in the returned list. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListPoliciesForTargetRequest' },
)

export type ListPoliciesForTargetRequest = Static<typeof ListPoliciesForTargetRequestSchema>

export const RootsSchema = Type.Array(RootSchema, { ref: 'Roots' })

export type Roots = Static<typeof RootsSchema>

export const ListRootsResponseSchema = Type.Object(
  {
    Roots: Type.Optional(
      Type.Intersect([
        RootsSchema,
        Type.Any({ description: 'A list of roots that are defined in an organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListRootsResponse',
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
  },
)

export type ListRootsResponse = Static<typeof ListRootsResponseSchema>

export const ListRootsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRootsRequest' },
)

export type ListRootsRequest = Static<typeof ListRootsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags that are assigned to the resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceIdSchema = Type.String({
  ref: 'TaggableResourceId',
  pattern:
    '^(r-[0-9a-z]{4,32})|(\\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})$',
  maxLength: 130,
})

export type TaggableResourceId = Static<typeof TaggableResourceIdSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      TaggableResourceIdSchema,
      Type.Any({
        description:
          '<p>The ID of the resource with the tags to list.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const GenericArnSchema = Type.String({
  ref: 'GenericArn',
  pattern: '^arn:aws:organizations::.+:.+',
})

export type GenericArn = Static<typeof GenericArnSchema>

export const TargetNameSchema = Type.String({ ref: 'TargetName', minLength: 1, maxLength: 128 })

export type TargetName = Static<typeof TargetNameSchema>

export const TargetTypeSchema = Type.Union(
  [Type.Literal('ACCOUNT'), Type.Literal('ORGANIZATIONAL_UNIT'), Type.Literal('ROOT')],
  { ref: 'TargetType' },
)

export type TargetType = Static<typeof TargetTypeSchema>

export const PolicyTargetSummarySchema = Type.Object(
  {
    TargetId: Type.Optional(
      Type.Intersect([
        PolicyTargetIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier (ID) of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        GenericArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the policy target.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TargetNameSchema,
        Type.Any({
          description:
            '<p>The friendly name of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TargetTypeSchema,
        Type.Any({ description: 'The type of the policy target.' }),
      ]),
    ),
  },
  {
    ref: 'PolicyTargetSummary',
    description: 'Contains information about a root, OU, or account that a policy is attached to.',
  },
)

export type PolicyTargetSummary = Static<typeof PolicyTargetSummarySchema>

export const PolicyTargetsSchema = Type.Array(PolicyTargetSummarySchema, { ref: 'PolicyTargets' })

export type PolicyTargets = Static<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = Type.Object(
  {
    Targets: Type.Optional(
      Type.Intersect([
        PolicyTargetsSchema,
        Type.Any({
          description:
            'A list of structures, each of which contains details about one of the entities to which the specified policy is attached.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTargetsForPolicyResponse',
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
  },
)

export type ListTargetsForPolicyResponse = Static<typeof ListTargetsForPolicyResponseSchema>

export const ListTargetsForPolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
        }),
      ]),
    ),
  },
  { ref: 'ListTargetsForPolicyRequest' },
)

export type ListTargetsForPolicyRequest = Static<typeof ListTargetsForPolicyRequestSchema>

export const MoveAccountRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the account that you want to move.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
      }),
    ]),
    SourceParentId: Type.Intersect([
      ParentIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account from.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
    DestinationParentId: Type.Intersect([
      ParentIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account to.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'MoveAccountRequest' },
)

export type MoveAccountRequest = Static<typeof MoveAccountRequestSchema>

export const SourceParentNotFoundExceptionSchema = Type.Any({
  ref: 'SourceParentNotFoundException',
})

export type SourceParentNotFoundException = Static<typeof SourceParentNotFoundExceptionSchema>

export const DestinationParentNotFoundExceptionSchema = Type.Any({
  ref: 'DestinationParentNotFoundException',
})

export type DestinationParentNotFoundException = Static<
  typeof DestinationParentNotFoundExceptionSchema
>

export const DuplicateAccountExceptionSchema = Type.Any({ ref: 'DuplicateAccountException' })

export type DuplicateAccountException = Static<typeof DuplicateAccountExceptionSchema>

export const PutResourcePolicyResponseSchema = Type.Object(
  {
    ResourcePolicy: Type.Optional(
      Type.Intersect([
        ResourcePolicySchema,
        Type.Any({ description: 'A structure that contains details about the resource policy.' }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyResponse' },
)

export type PutResourcePolicyResponse = Static<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = Type.Object(
  {
    Content: Type.Intersect([
      ResourcePolicyContentSchema,
      Type.Any({
        description:
          'If provided, the new content for the resource policy. The text must be correctly formatted JSON that complies with the syntax for the resource policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>A list of tags that you want to attach to the newly created resource policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>Calls with tags apply to the initial creation of the resource policy, otherwise an exception is thrown. If any one of the tags is not valid or if you exceed the allowed number of tags for the resource policy, then the entire request fails and the resource policy is not created. </p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'PutResourcePolicyRequest' },
)

export type PutResourcePolicyRequest = Static<typeof PutResourcePolicyRequestSchema>

export const RegisterDelegatedAdministratorRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The account ID number of the member account in the organization to register as a delegated administrator.',
      }),
    ]),
    ServicePrincipal: Type.Intersect([
      ServicePrincipalSchema,
      Type.Any({
        description:
          'The service principal of the Amazon Web Services service for which you want to make the member account a delegated administrator.',
      }),
    ]),
  },
  { ref: 'RegisterDelegatedAdministratorRequest' },
)

export type RegisterDelegatedAdministratorRequest = Static<
  typeof RegisterDelegatedAdministratorRequestSchema
>

export const AccountAlreadyRegisteredExceptionSchema = Type.Any({
  ref: 'AccountAlreadyRegisteredException',
})

export type AccountAlreadyRegisteredException = Static<
  typeof AccountAlreadyRegisteredExceptionSchema
>

export const RemoveAccountFromOrganizationRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the member account that you want to remove from the organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
      }),
    ]),
  },
  { ref: 'RemoveAccountFromOrganizationRequest' },
)

export type RemoveAccountFromOrganizationRequest = Static<
  typeof RemoveAccountFromOrganizationRequestSchema
>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      TaggableResourceIdSchema,
      Type.Any({
        description:
          '<p>The ID of the resource to add a tag to.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
      }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          "<p>A list of tags to add to the specified resource.</p> <p>For each tag in the list, you must specify both a tag key and a value. The value can be an empty string, but you can't set it to <code>null</code>.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for a resource, then the entire request fails.</p> </note>",
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      TaggableResourceIdSchema,
      Type.Any({
        description:
          '<p>The ID of the resource to remove a tag from.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'The list of keys for tags to remove from the specified resource.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateOrganizationalUnitResponseSchema = Type.Object(
  {
    OrganizationalUnit: Type.Optional(
      Type.Intersect([
        OrganizationalUnitSchema,
        Type.Any({
          description:
            'A structure that contains the details about the specified OU, including its new name.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateOrganizationalUnitResponse',
    examples: [
      {
        OrganizationalUnit: {
          Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
          Id: 'ou-examplerootid111-exampleouid111',
          Name: 'AccountingOU',
        },
      },
    ],
  },
)

export type UpdateOrganizationalUnitResponse = Static<typeof UpdateOrganizationalUnitResponseSchema>

export const UpdateOrganizationalUnitRequestSchema = Type.Object(
  {
    OrganizationalUnitId: Type.Intersect([
      OrganizationalUnitIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the OU that you want to rename. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        OrganizationalUnitNameSchema,
        Type.Any({
          description:
            '<p>The new name that you want to assign to the OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateOrganizationalUnitRequest' },
)

export type UpdateOrganizationalUnitRequest = Static<typeof UpdateOrganizationalUnitRequestSchema>

export const UpdatePolicyResponseSchema = Type.Object(
  {
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            'A structure that contains details about the updated policy, showing the requested changes.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdatePolicyResponse',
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
  },
)

export type UpdatePolicyResponse = Static<typeof UpdatePolicyResponseSchema>

export const UpdatePolicyRequestSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({
        description:
          '<p>The unique identifier (ID) of the policy that you want to update.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        PolicyNameSchema,
        Type.Any({
          description:
            '<p>If provided, the new name for the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionSchema,
        Type.Any({ description: 'If provided, the new description for the policy.' }),
      ]),
    ),
    Content: Type.Optional(
      Type.Intersect([
        PolicyContentSchema,
        Type.Any({
          description:
            'If provided, the new content for the policy. The text must be correctly formatted JSON that complies with the syntax for the policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
        }),
      ]),
    ),
  },
  { ref: 'UpdatePolicyRequest' },
)

export type UpdatePolicyRequest = Static<typeof UpdatePolicyRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
