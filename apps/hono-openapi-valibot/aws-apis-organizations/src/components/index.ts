import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const HandshakeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^h-[0-9a-z]{8,32}$/), v.maxCodePoints(34)),
  v.metadata({ ref: 'HandshakeId' }),
)

export type HandshakeId = v.InferOutput<typeof HandshakeIdSchema>

export const HandshakeArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws:organizations::\d{12}:handshake\/o-[a-z0-9]{10,32}\/[a-z_]{1,32}\/h-[0-9a-z]{8,32}/,
    ),
  ),
  v.metadata({ ref: 'HandshakeArn' }),
)

export type HandshakeArn = v.InferOutput<typeof HandshakeArnSchema>

export const HandshakePartyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'HandshakePartyId' }),
)

export type HandshakePartyId = v.InferOutput<typeof HandshakePartyIdSchema>

export const HandshakePartyTypeSchema = v.pipe(
  v.picklist(['ACCOUNT', 'ORGANIZATION', 'EMAIL']),
  v.metadata({ ref: 'HandshakePartyType' }),
)

export type HandshakePartyType = v.InferOutput<typeof HandshakePartyTypeSchema>

export const HandshakePartySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        HandshakePartyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier (ID) for the party.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
          ),
        ),
      ]),
      Type: v.intersect([
        HandshakePartyTypeSchema,
        v.pipe(v.any(), v.description('The type of party.')),
      ]),
    }),
    v.description('Identifies a participant in a handshake.'),
  ),
  v.metadata({ ref: 'HandshakeParty' }),
)

export type HandshakeParty = v.InferOutput<typeof HandshakePartySchema>

export const HandshakePartiesSchema = v.pipe(
  v.array(HandshakePartySchema),
  v.metadata({ ref: 'HandshakeParties' }),
)

export type HandshakeParties = v.InferOutput<typeof HandshakePartiesSchema>

export const HandshakeStateSchema = v.pipe(
  v.picklist(['REQUESTED', 'OPEN', 'CANCELED', 'ACCEPTED', 'DECLINED', 'EXPIRED']),
  v.metadata({ ref: 'HandshakeState' }),
)

export type HandshakeState = v.InferOutput<typeof HandshakeStateSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ActionTypeSchema = v.pipe(
  v.picklist([
    'INVITE',
    'ENABLE_ALL_FEATURES',
    'APPROVE_ALL_FEATURES',
    'ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE',
  ]),
  v.metadata({ ref: 'ActionType' }),
)

export type ActionType = v.InferOutput<typeof ActionTypeSchema>

export const HandshakeResourceValueSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'HandshakeResourceValue' }),
)

export type HandshakeResourceValue = v.InferOutput<typeof HandshakeResourceValueSchema>

export const HandshakeResourceTypeSchema = v.pipe(
  v.picklist([
    'ACCOUNT',
    'ORGANIZATION',
    'ORGANIZATION_FEATURE_SET',
    'EMAIL',
    'MASTER_EMAIL',
    'MASTER_NAME',
    'NOTES',
    'PARENT_HANDSHAKE',
  ]),
  v.metadata({ ref: 'HandshakeResourceType' }),
)

export type HandshakeResourceType = v.InferOutput<typeof HandshakeResourceTypeSchema>

type HandshakeResourcesType = v.InferOutput<typeof HandshakeResourceSchema>[]

export const HandshakeResourcesSchema: v.GenericSchema<HandshakeResourcesType> = v.pipe(
  v.array(v.lazy(() => HandshakeResourceSchema)),
  v.metadata({ ref: 'HandshakeResources' }),
)

export type HandshakeResources = v.InferOutput<typeof HandshakeResourcesSchema>

type HandshakeResourceType2 = {
  Value?:
    | (v.InferOutput<typeof HandshakeResourceValueSchema> & { [key: string]: unknown })
    | undefined
  Type?:
    | (v.InferOutput<typeof HandshakeResourceTypeSchema> & { [key: string]: unknown })
    | undefined
  Resources?:
    | (v.InferOutput<typeof HandshakeResourcesSchema> & { [key: string]: unknown })
    | undefined
}

export const HandshakeResourceSchema: v.GenericSchema<HandshakeResourceType2> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Value: v.intersect([
          HandshakeResourceValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'The information that is passed to the other party in the handshake. The format of the value string must match the requirements of the specified type.',
            ),
          ),
        ]),
        Type: v.intersect([
          HandshakeResourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of information being passed, specifying how the value is to be interpreted by the other party:</p> <ul> <li> <p> <code>ACCOUNT</code> - Specifies an Amazon Web Services account ID number.</p> </li> <li> <p> <code>ORGANIZATION</code> - Specifies an organization ID number.</p> </li> <li> <p> <code>EMAIL</code> - Specifies the email address that is associated with the account that receives the handshake. </p> </li> <li> <p> <code>OWNER_EMAIL</code> - Specifies the email address associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>OWNER_NAME</code> - Specifies the name associated with the management account. Included as information about an organization. </p> </li> <li> <p> <code>NOTES</code> - Additional text provided by the handshake initiator and intended for the recipient to read.</p> </li> </ul>',
            ),
          ),
        ]),
        Resources: v.intersect([
          v.lazy(() => HandshakeResourcesSchema),
          v.pipe(
            v.any(),
            v.description(
              'When needed, contains an additional array of <code>HandshakeResource</code> objects.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Contains additional data that is needed to process a handshake.'),
  ),
  v.metadata({ ref: 'HandshakeResource' }),
)

export type HandshakeResource = v.InferOutput<typeof HandshakeResourceSchema>

export const HandshakeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          HandshakeIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of a handshake. The originating account creates the ID when it initiates the handshake.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          HandshakeArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of a handshake.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        Parties: v.intersect([
          HandshakePartiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the two accounts that are participating in the handshake.',
            ),
          ),
        ]),
        State: v.intersect([
          HandshakeStateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The current state of the handshake. Use the state to trace the flow of the handshake through the process from its creation to its acceptance. The meaning of each of the valid values is as follows:</p> <ul> <li> <p> <b>REQUESTED</b>: This handshake was sent to multiple recipients (applicable to only some handshake types) and not all recipients have responded yet. The request stays in this state until all recipients respond.</p> </li> <li> <p> <b>OPEN</b>: This handshake was sent to multiple recipients (applicable to only some policy types) and all recipients have responded, allowing the originator to complete the handshake action.</p> </li> <li> <p> <b>CANCELED</b>: This handshake is no longer active because it was canceled by the originating account.</p> </li> <li> <p> <b>ACCEPTED</b>: This handshake is complete because it has been accepted by the recipient.</p> </li> <li> <p> <b>DECLINED</b>: This handshake is no longer active because it was declined by the recipient account.</p> </li> <li> <p> <b>EXPIRED</b>: This handshake is no longer active because the originator did not receive a response of any kind from the recipient before the expiration time (15 days).</p> </li> </ul>',
            ),
          ),
        ]),
        RequestedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the handshake request was made.')),
        ]),
        ExpirationTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the handshake expires. If the recipient of the handshake request fails to respond before the specified date and time, the handshake becomes inactive and is no longer valid.',
            ),
          ),
        ]),
        Action: v.intersect([
          ActionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of handshake, indicating what action occurs when the recipient accepts the handshake. The following handshake types are supported:</p> <ul> <li> <p> <b>INVITE</b>: This type of handshake represents a request to join an organization. It is always sent from the management account to only non-member accounts.</p> </li> <li> <p> <b>ENABLE_ALL_FEATURES</b>: This type of handshake represents a request to enable all features in an organization. It is always sent from the management account to only <i>invited</i> member accounts. Created accounts do not receive this because those accounts were created by the organization's management account and approval is inferred.</p> </li> <li> <p> <b>APPROVE_ALL_FEATURES</b>: This type of handshake is sent from the Organizations service when all member accounts have approved the <code>ENABLE_ALL_FEATURES</code> invitation. It is sent only to the management account and signals the master that it can finalize the process to enable all features.</p> </li> </ul>",
            ),
          ),
        ]),
        Resources: v.intersect([
          HandshakeResourcesSchema,
          v.pipe(
            v.any(),
            v.description('Additional information that is needed to process the handshake.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Contains information that must be exchanged to securely establish a relationship between two accounts (an <i>originator</i> and a <i>recipient</i>). For example, when a management account (the originator) invites another account (the recipient) to join its organization, the two accounts exchange information as a series of handshake requests and responses.</p> <p> <b>Note:</b> Handshakes that are <code>CANCELED</code>, <code>ACCEPTED</code>, <code>DECLINED</code>, or <code>EXPIRED</code> show up in lists for only 30 days after entering that state After that they are deleted.</p>',
    ),
  ),
  v.metadata({ ref: 'Handshake' }),
)

export type Handshake = v.InferOutput<typeof HandshakeSchema>

export const AcceptHandshakeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshake: v.intersect([
          HandshakeSchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains details about the accepted handshake.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'AcceptHandshakeResponse' }),
)

export type AcceptHandshakeResponse = v.InferOutput<typeof AcceptHandshakeResponseSchema>

export const AcceptHandshakeRequestSchema = v.pipe(
  v.object({
    HandshakeId: v.intersect([
      HandshakeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the handshake that you want to accept.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AcceptHandshakeRequest' }),
)

export type AcceptHandshakeRequest = v.InferOutput<typeof AcceptHandshakeRequestSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const AWSOrganizationsNotInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AWSOrganizationsNotInUseException' }),
)

export type AWSOrganizationsNotInUseException = v.InferOutput<
  typeof AWSOrganizationsNotInUseExceptionSchema
>

export const HandshakeConstraintViolationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HandshakeConstraintViolationException' }),
)

export type HandshakeConstraintViolationException = v.InferOutput<
  typeof HandshakeConstraintViolationExceptionSchema
>

export const HandshakeNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HandshakeNotFoundException' }),
)

export type HandshakeNotFoundException = v.InferOutput<typeof HandshakeNotFoundExceptionSchema>

export const InvalidHandshakeTransitionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidHandshakeTransitionException' }),
)

export type InvalidHandshakeTransitionException = v.InferOutput<
  typeof InvalidHandshakeTransitionExceptionSchema
>

export const HandshakeAlreadyInStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HandshakeAlreadyInStateException' }),
)

export type HandshakeAlreadyInStateException = v.InferOutput<
  typeof HandshakeAlreadyInStateExceptionSchema
>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const ServiceExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ServiceException' }))

export type ServiceException = v.InferOutput<typeof ServiceExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const AccessDeniedForDependencyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedForDependencyException' }),
)

export type AccessDeniedForDependencyException = v.InferOutput<
  typeof AccessDeniedForDependencyExceptionSchema
>

export const PolicyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^p-[0-9a-zA-Z_]{8,128}$/), v.maxCodePoints(130)),
  v.metadata({ ref: 'PolicyId' }),
)

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const PolicyTargetIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(r-[0-9a-z]{4,32})|(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'PolicyTargetId' }),
)

export type PolicyTargetId = v.InferOutput<typeof PolicyTargetIdSchema>

export const AttachPolicyRequestSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the policy that you want to attach to the target. You can get the ID for the policy by calling the <a>ListPolicies</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        ),
      ),
    ]),
    TargetId: v.intersect([
      PolicyTargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root, OU, or account that you want to attach the policy to. You can get the ID by calling the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AttachPolicyRequest' }),
)

export type AttachPolicyRequest = v.InferOutput<typeof AttachPolicyRequestSchema>

export const ConstraintViolationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConstraintViolationException' }),
)

export type ConstraintViolationException = v.InferOutput<typeof ConstraintViolationExceptionSchema>

export const DuplicatePolicyAttachmentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicatePolicyAttachmentException' }),
)

export type DuplicatePolicyAttachmentException = v.InferOutput<
  typeof DuplicatePolicyAttachmentExceptionSchema
>

export const PolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyNotFoundException' }),
)

export type PolicyNotFoundException = v.InferOutput<typeof PolicyNotFoundExceptionSchema>

export const PolicyTypeNotEnabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyTypeNotEnabledException' }),
)

export type PolicyTypeNotEnabledException = v.InferOutput<
  typeof PolicyTypeNotEnabledExceptionSchema
>

export const TargetNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TargetNotFoundException' }),
)

export type TargetNotFoundException = v.InferOutput<typeof TargetNotFoundExceptionSchema>

export const UnsupportedAPIEndpointExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedAPIEndpointException' }),
)

export type UnsupportedAPIEndpointException = v.InferOutput<
  typeof UnsupportedAPIEndpointExceptionSchema
>

export const PolicyChangesInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyChangesInProgressException' }),
)

export type PolicyChangesInProgressException = v.InferOutput<
  typeof PolicyChangesInProgressExceptionSchema
>

export const CancelHandshakeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshake: v.intersect([
          HandshakeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the handshake that you canceled.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CancelHandshakeResponse' }),
)

export type CancelHandshakeResponse = v.InferOutput<typeof CancelHandshakeResponseSchema>

export const CancelHandshakeRequestSchema = v.pipe(
  v.object({
    HandshakeId: v.intersect([
      HandshakeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the handshake that you want to cancel. You can get the ID from the <a>ListHandshakesForOrganization</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CancelHandshakeRequest' }),
)

export type CancelHandshakeRequest = v.InferOutput<typeof CancelHandshakeRequestSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{12}$/), v.maxCodePoints(12)),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const CloseAccountRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Retrieves the Amazon Web Services account Id for the current <code>CloseAccount</code> API request. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CloseAccountRequest' }),
)

export type CloseAccountRequest = v.InferOutput<typeof CloseAccountRequestSchema>

export const AccountAlreadyClosedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountAlreadyClosedException' }),
)

export type AccountAlreadyClosedException = v.InferOutput<
  typeof AccountAlreadyClosedExceptionSchema
>

export const AccountNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountNotFoundException' }),
)

export type AccountNotFoundException = v.InferOutput<typeof AccountNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const CreateAccountRequestIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^car-[a-z0-9]{8,32}$/), v.maxCodePoints(36)),
  v.metadata({ ref: 'CreateAccountRequestId' }),
)

export type CreateAccountRequestId = v.InferOutput<typeof CreateAccountRequestIdSchema>

export const CreateAccountNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\u0020-\u007E]+/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'CreateAccountName' }),
)

export type CreateAccountName = v.InferOutput<typeof CreateAccountNameSchema>

export const CreateAccountStateSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED']),
  v.metadata({ ref: 'CreateAccountState' }),
)

export type CreateAccountState = v.InferOutput<typeof CreateAccountStateSchema>

export const CreateAccountFailureReasonSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CreateAccountFailureReason' }),
)

export type CreateAccountFailureReason = v.InferOutput<typeof CreateAccountFailureReasonSchema>

export const CreateAccountStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          CreateAccountRequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) that references this request. You get this value from the response of the initial <a>CreateAccount</a> request to create the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
            ),
          ),
        ]),
        AccountName: v.intersect([
          CreateAccountNameSchema,
          v.pipe(
            v.any(),
            v.description('The account name given to the account when it was created.'),
          ),
        ]),
        State: v.intersect([
          CreateAccountStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the asynchronous request to create an Amazon Web Services account.',
            ),
          ),
        ]),
        RequestedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that the request was made for the account creation.'),
          ),
        ]),
        CompletedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time that the account was created and the request completed.',
            ),
          ),
        ]),
        AccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the account was created successfully, the unique identifier (ID) of the new account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
            ),
          ),
        ]),
        GovCloudAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the account was created successfully, the unique identifier (ID) of the new account in the Amazon Web Services GovCloud (US) Region.',
            ),
          ),
        ]),
        FailureReason: v.intersect([
          CreateAccountFailureReasonSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If the request failed, a description of the reason for the failure.</p> <ul> <li> <p>ACCOUNT_LIMIT_EXCEEDED: The account couldn't be created because you reached the limit on the number of accounts in your organization.</p> </li> <li> <p>CONCURRENT_ACCOUNT_MODIFICATION: You already submitted a request with the same information.</p> </li> <li> <p>EMAIL_ALREADY_EXISTS: The account could not be created because another Amazon Web Services account with that email address already exists.</p> </li> <li> <p>FAILED_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization failed to receive business license validation.</p> </li> <li> <p>GOVCLOUD_ACCOUNT_ALREADY_EXISTS: The account in the Amazon Web Services GovCloud (US) Region could not be created because this Region already includes an account with that email address.</p> </li> <li> <p>IDENTITY_INVALID_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization can't complete business license validation because it doesn't have valid identity data.</p> </li> <li> <p>INVALID_ADDRESS: The account could not be created because the address you provided is not valid.</p> </li> <li> <p>INVALID_EMAIL: The account could not be created because the email address you provided is not valid.</p> </li> <li> <p>INVALID_PAYMENT_INSTRUMENT: The Amazon Web Services account that owns your organization does not have a supported payment method associated with the account. Amazon Web Services does not support cards issued by financial institutions in Russia or Belarus. For more information, see <a href=\"https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-general.html\">Managing your Amazon Web Services payments</a>.</p> </li> <li> <p>INTERNAL_FAILURE: The account could not be created because of an internal failure. Try again later. If the problem persists, contact Amazon Web Services Customer Support.</p> </li> <li> <p>MISSING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has not received Business Validation.</p> </li> <li> <p> MISSING_PAYMENT_INSTRUMENT: You must configure the management account with a valid payment method, such as a credit card.</p> </li> <li> <p>PENDING_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization is still in the process of completing business license validation.</p> </li> <li> <p>UNKNOWN_BUSINESS_VALIDATION: The Amazon Web Services account that owns your organization has an unknown issue with business license validation.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the status about a <a>CreateAccount</a> or <a>CreateGovCloudAccount</a> request to create an Amazon Web Services account or an Amazon Web Services GovCloud (US) account in an organization.',
    ),
  ),
  v.metadata({ ref: 'CreateAccountStatus' }),
)

export type CreateAccountStatus = v.InferOutput<typeof CreateAccountStatusSchema>

export const CreateAccountResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreateAccountStatus: v.intersect([
          CreateAccountStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the request to create an account. This response structure might not be fully populated when you first receive it because account creation is an asynchronous process. You can pass the returned <code>CreateAccountStatus</code> ID as a parameter to <a>DescribeCreateAccountStatus</a> to get status about the progress of the request at later times. You can also check the CloudTrail log for the <code>CreateAccountResult</code> event. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_monitoring.html">Monitoring the Activity in Your Organization</a> in the <i>Organizations User Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          CreateAccountStatus: { Id: 'car-examplecreateaccountrequestid111', State: 'IN_PROGRESS' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateAccountResponse' }),
)

export type CreateAccountResponse = v.InferOutput<typeof CreateAccountResponseSchema>

export const EmailSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^\s@]+@[^\s@]+\.[^\s@]+/), v.minCodePoints(6), v.maxCodePoints(64)),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const RoleNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=,.@-]{1,64}/), v.maxCodePoints(64)),
  v.metadata({ ref: 'RoleName' }),
)

export type RoleName = v.InferOutput<typeof RoleNameSchema>

export const IAMUserAccessToBillingSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY']),
  v.metadata({ ref: 'IAMUserAccessToBilling' }),
)

export type IAMUserAccessToBilling = v.InferOutput<typeof IAMUserAccessToBillingSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key identifier, or name, of the tag.')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A custom key-value pair associated with a resource within your organization.</p> <p>You can attach tags to any of the following organization resources.</p> <ul> <li> <p>Amazon Web Services account</p> </li> <li> <p>Organizational unit (OU)</p> </li> <li> <p>Organization root</p> </li> <li> <p>Policy</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAccountRequestSchema = v.pipe(
  v.object({
    Email: v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The email address of the owner to assign to the new member account. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address.</p>",
        ),
      ),
    ]),
    AccountName: v.intersect([
      CreateAccountNameSchema,
      v.pipe(v.any(), v.description('The friendly name of the member account.')),
    ]),
    RoleName: v.optional(
      v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of an IAM role that Organizations automatically preconfigures in the new member account. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see the following links:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> </p> </li> <li> <p>Steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide</i> </p> </li> </ul> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
          ),
        ),
      ]),
    ),
    IamUserAccessToBilling: v.optional(
      v.intersect([
        IAMUserAccessToBillingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set to <code>ALLOW</code>, the new account enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide</i>.</p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags that you want to attach to the newly created account. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAccountRequest' }),
)

export type CreateAccountRequest = v.InferOutput<typeof CreateAccountRequestSchema>

export const FinalizingOrganizationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FinalizingOrganizationException' }),
)

export type FinalizingOrganizationException = v.InferOutput<
  typeof FinalizingOrganizationExceptionSchema
>

export const CreateGovCloudAccountResponseSchema = v.pipe(
  v.partial(v.object({ CreateAccountStatus: CreateAccountStatusSchema })),
  v.metadata({ ref: 'CreateGovCloudAccountResponse' }),
)

export type CreateGovCloudAccountResponse = v.InferOutput<
  typeof CreateGovCloudAccountResponseSchema
>

export const CreateGovCloudAccountRequestSchema = v.pipe(
  v.object({
    Email: v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the email address of the owner to assign to the new member account in the commercial Region. This email address must not already be associated with another Amazon Web Services account. You must use a valid email address to complete account creation.</p> <p>The rules for a valid email address:</p> <ul> <li> <p>The address must be a minimum of 6 and a maximum of 64 characters long.</p> </li> <li> <p>All characters must be 7-bit ASCII characters.</p> </li> <li> <p>There must be one and only one @ symbol, which separates the local name from the domain name.</p> </li> <li> <p>The local name can't contain any of the following characters:</p> <p>whitespace, \" ' ( ) &lt; &gt; [ ] : ; , \\ | % &amp;</p> </li> <li> <p>The local name can't begin with a dot (.)</p> </li> <li> <p>The domain name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.)</p> </li> <li> <p>The domain name can't begin or end with a hyphen (-) or dot (.)</p> </li> <li> <p>The domain name must contain at least one dot</p> </li> </ul> <p>You can't access the root user of the account or remove an account that was created with an invalid email address. Like all request parameters for <code>CreateGovCloudAccount</code>, the request for the email address for the Amazon Web Services GovCloud (US) account originates from the commercial Region, not from the Amazon Web Services GovCloud (US) Region.</p>",
        ),
      ),
    ]),
    AccountName: v.intersect([
      CreateAccountNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The friendly name of the member account. </p> <p>The account name can consist of only the characters [a-z],[A-Z],[0-9], hyphen (-), or dot (.) You can't separate characters with a dash (–).</p>",
        ),
      ),
    ]),
    RoleName: v.optional(
      v.intersect([
        RoleNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Optional)</p> <p>The name of an IAM role that Organizations automatically preconfigures in the new member accounts in both the Amazon Web Services GovCloud (US) Region and in the commercial Region. This role trusts the management account, allowing users in the management account to assume the role, as permitted by the management account administrator. The role has administrator permissions in the new member account.</p> <p>If you don\'t specify this parameter, the role name defaults to <code>OrganizationAccountAccessRole</code>.</p> <p>For more information about how to use this role to access the member account, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts_access.html#orgs_manage_accounts_create-cross-account-role">Accessing and Administering the Member Accounts in Your Organization</a> in the <i>Organizations User Guide</i> and steps 2 and 3 in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/tutorial_cross-account-with-roles.html">Tutorial: Delegate Access Across Amazon Web Services accounts Using IAM Roles</a> in the <i>IAM User Guide.</i> </p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter. The pattern can include uppercase letters, lowercase letters, digits with no spaces, and any of the following characters: =,.@-</p>',
          ),
        ),
      ]),
    ),
    IamUserAccessToBilling: v.optional(
      v.intersect([
        IAMUserAccessToBillingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If set to <code>ALLOW</code>, the new linked account in the commercial Region enables IAM users to access account billing information <i>if</i> they have the required permissions. If set to <code>DENY</code>, only the root user of the new account can access account billing information. For more information, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/grantaccess.html#ControllingAccessWebsite-Activate">Activating Access to the Billing and Cost Management Console</a> in the <i>Amazon Web Services Billing and Cost Management User Guide.</i> </p> <p>If you don\'t specify this parameter, the value defaults to <code>ALLOW</code>, and IAM users and roles with the required permissions can access billing information for the new account.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags that you want to attach to the newly created account. These tags are attached to the commercial account associated with the GovCloud account, and not to the GovCloud account itself. To add tags to the actual GovCloud account, call the <a>TagResource</a> operation in the GovCloud region after the new GovCloud account exists.</p> <p>For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for an account, then the entire request fails and the account is not created.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateGovCloudAccountRequest' }),
)

export type CreateGovCloudAccountRequest = v.InferOutput<typeof CreateGovCloudAccountRequestSchema>

export const OrganizationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^o-[a-z0-9]{10,32}$/)),
  v.metadata({ ref: 'OrganizationId' }),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const OrganizationArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws:organizations::\d{12}:organization\/o-[a-z0-9]{10,32}/)),
  v.metadata({ ref: 'OrganizationArn' }),
)

export type OrganizationArn = v.InferOutput<typeof OrganizationArnSchema>

export const OrganizationFeatureSetSchema = v.pipe(
  v.picklist(['ALL', 'CONSOLIDATED_BILLING']),
  v.metadata({ ref: 'OrganizationFeatureSet' }),
)

export type OrganizationFeatureSet = v.InferOutput<typeof OrganizationFeatureSetSchema>

export const AccountArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws:organizations::\d{12}:account\/o-[a-z0-9]{10,32}\/\d{12}/)),
  v.metadata({ ref: 'AccountArn' }),
)

export type AccountArn = v.InferOutput<typeof AccountArnSchema>

export const PolicyTypeSchema = v.pipe(
  v.picklist([
    'SERVICE_CONTROL_POLICY',
    'TAG_POLICY',
    'BACKUP_POLICY',
    'AISERVICES_OPT_OUT_POLICY',
  ]),
  v.metadata({ ref: 'PolicyType' }),
)

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const PolicyTypeStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'PENDING_ENABLE', 'PENDING_DISABLE']),
  v.metadata({ ref: 'PolicyTypeStatus' }),
)

export type PolicyTypeStatus = v.InferOutput<typeof PolicyTypeStatusSchema>

export const PolicyTypeSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          PolicyTypeSchema,
          v.pipe(v.any(), v.description('The name of the policy type.')),
        ]),
        Status: v.intersect([
          PolicyTypeStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of the policy type as it relates to the associated root. To attach a policy of the specified type to a root or to an OU or account in that root, it must be available in the organization and enabled for that root.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about a policy type and its status in the associated root.',
    ),
  ),
  v.metadata({ ref: 'PolicyTypeSummary' }),
)

export type PolicyTypeSummary = v.InferOutput<typeof PolicyTypeSummarySchema>

export const PolicyTypesSchema = v.pipe(
  v.array(PolicyTypeSummarySchema),
  v.metadata({ ref: 'PolicyTypes' }),
)

export type PolicyTypes = v.InferOutput<typeof PolicyTypesSchema>

export const OrganizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organization ID string requires "o-" followed by from 10 to 32 lowercase letters or digits.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          OrganizationArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of an organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        FeatureSet: v.intersect([
          OrganizationFeatureSetSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the functionality that currently is available to the organization. If set to "ALL", then all features are enabled and policies can be applied to accounts in the organization. If set to "CONSOLIDATED_BILLING", then only consolidated billing functionality is available. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">Enabling All Features in Your Organization</a> in the <i>Organizations User Guide</i>.',
            ),
          ),
        ]),
        MasterAccountArn: v.intersect([
          AccountArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the account that is designated as the management account for the organization.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        MasterAccountId: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of the management account of an organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
            ),
          ),
        ]),
        MasterAccountEmail: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address that is associated with the Amazon Web Services account that is designated as the management account for the organization.',
            ),
          ),
        ]),
        AvailablePolicyTypes: v.intersect([
          PolicyTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              "<important> <p>Do not use. This field is deprecated and doesn't provide complete information about the policies in your organization.</p> </important> <p>To determine the policies that are enabled and available for use in your organization, use the <a>ListRoots</a> operation instead.</p>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains details about an organization. An organization is a collection of accounts that are centrally managed together using consolidated billing, organized hierarchically with organizational units (OUs), and controlled with policies .',
    ),
  ),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const CreateOrganizationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Organization: v.intersect([
          OrganizationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the newly created organization.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateOrganizationResponse' }),
)

export type CreateOrganizationResponse = v.InferOutput<typeof CreateOrganizationResponseSchema>

export const CreateOrganizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      FeatureSet: v.intersect([
        OrganizationFeatureSetSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the feature set supported by the new organization. Each feature set supports different levels of functionality.</p> <ul> <li> <p> <code>CONSOLIDATED_BILLING</code>: All member accounts have their bills consolidated to and paid by the management account. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-cb-only">Consolidated billing</a> in the <i>Organizations User Guide.</i> </p> <p> The consolidated billing feature subset isn\'t available for organizations in the Amazon Web Services GovCloud (US) Region.</p> </li> <li> <p> <code>ALL</code>: In addition to all the features supported by the consolidated billing feature set, the management account can also apply any policy type to any member account in the organization. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html#feature-set-all">All features</a> in the <i>Organizations User Guide.</i> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateOrganizationRequest' }),
)

export type CreateOrganizationRequest = v.InferOutput<typeof CreateOrganizationRequestSchema>

export const AlreadyInOrganizationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AlreadyInOrganizationException' }),
)

export type AlreadyInOrganizationException = v.InferOutput<
  typeof AlreadyInOrganizationExceptionSchema
>

export const OrganizationalUnitIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$/), v.maxCodePoints(68)),
  v.metadata({ ref: 'OrganizationalUnitId' }),
)

export type OrganizationalUnitId = v.InferOutput<typeof OrganizationalUnitIdSchema>

export const OrganizationalUnitArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws:organizations::\d{12}:ou\/o-[a-z0-9]{10,32}\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}/,
    ),
  ),
  v.metadata({ ref: 'OrganizationalUnitArn' }),
)

export type OrganizationalUnitArn = v.InferOutput<typeof OrganizationalUnitArnSchema>

export const OrganizationalUnitNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OrganizationalUnitName' }),
)

export type OrganizationalUnitName = v.InferOutput<typeof OrganizationalUnitNameSchema>

export const OrganizationalUnitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          OrganizationalUnitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) associated with this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          OrganizationalUnitArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of this OU.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        Name: v.intersect([
          OrganizationalUnitNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The friendly name of this OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains details about an organizational unit (OU). An OU is a container of Amazon Web Services accounts within a root of an organization. Policies that are attached to an OU apply to all accounts contained in that OU and in any child OUs.',
    ),
  ),
  v.metadata({ ref: 'OrganizationalUnit' }),
)

export type OrganizationalUnit = v.InferOutput<typeof OrganizationalUnitSchema>

export const CreateOrganizationalUnitResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrganizationalUnit: v.intersect([
          OrganizationalUnitSchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains details about the newly created OU.'),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          OrganizationalUnit: {
            Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
            Id: 'ou-examplerootid111-exampleouid111',
            Name: 'AccountingOU',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateOrganizationalUnitResponse' }),
)

export type CreateOrganizationalUnitResponse = v.InferOutput<
  typeof CreateOrganizationalUnitResponseSchema
>

export const ParentIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ParentId' }),
)

export type ParentId = v.InferOutput<typeof ParentIdSchema>

export const CreateOrganizationalUnitRequestSchema = v.pipe(
  v.object({
    ParentId: v.intersect([
      ParentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the parent root or OU that you want to create the new OU in.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
    Name: v.intersect([
      OrganizationalUnitNameSchema,
      v.pipe(v.any(), v.description('The friendly name to assign to the new OU.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags that you want to attach to the newly created OU. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an OU, then the entire request fails and the OU is not created.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateOrganizationalUnitRequest' }),
)

export type CreateOrganizationalUnitRequest = v.InferOutput<
  typeof CreateOrganizationalUnitRequestSchema
>

export const DuplicateOrganizationalUnitExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateOrganizationalUnitException' }),
)

export type DuplicateOrganizationalUnitException = v.InferOutput<
  typeof DuplicateOrganizationalUnitExceptionSchema
>

export const ParentNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ParentNotFoundException' }),
)

export type ParentNotFoundException = v.InferOutput<typeof ParentNotFoundExceptionSchema>

export const PolicyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(arn:aws:organizations::\d{12}:policy\/o-[a-z0-9]{10,32}\/[0-9a-z_]+\/p-[0-9a-z]{10,32})|(arn:aws:organizations::aws:policy\/[0-9a-z_]+\/p-[0-9a-zA-Z_]{10,128})/,
    ),
  ),
  v.metadata({ ref: 'PolicyArn' }),
)

export type PolicyArn = v.InferOutput<typeof PolicyArnSchema>

export const PolicyNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'PolicyName' }),
)

export type PolicyName = v.InferOutput<typeof PolicyNameSchema>

export const PolicyDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(512)),
  v.metadata({ ref: 'PolicyDescription' }),
)

export type PolicyDescription = v.InferOutput<typeof PolicyDescriptionSchema>

export const AwsManagedPolicySchema = v.pipe(v.boolean(), v.metadata({ ref: 'AwsManagedPolicy' }))

export type AwsManagedPolicy = v.InferOutput<typeof AwsManagedPolicySchema>

export const PolicySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          PolicyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          PolicyArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the policy.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        Name: v.intersect([
          PolicyNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The friendly name of the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
            ),
          ),
        ]),
        Description: v.intersect([
          PolicyDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the policy.')),
        ]),
        Type: v.intersect([
          PolicyTypeSchema,
          v.pipe(v.any(), v.description('The type of policy.')),
        ]),
        AwsManaged: v.intersect([
          AwsManagedPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value that indicates whether the specified policy is an Amazon Web Services managed policy. If true, then you can attach the policy to roots, OUs, or accounts, but you cannot edit it.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about a policy, but does not include the content. To see the content of a policy, see <a>DescribePolicy</a>.',
    ),
  ),
  v.metadata({ ref: 'PolicySummary' }),
)

export type PolicySummary = v.InferOutput<typeof PolicySummarySchema>

export const PolicyContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(1000000)),
  v.metadata({ ref: 'PolicyContent' }),
)

export type PolicyContent = v.InferOutput<typeof PolicyContentSchema>

export const PolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicySummary: v.intersect([
          PolicySummarySchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains additional details about the policy.'),
          ),
        ]),
        Content: v.intersect([
          PolicyContentSchema,
          v.pipe(v.any(), v.description('The text content of the policy.')),
        ]),
      }),
    ),
    v.description(
      'Contains rules to be applied to the affected accounts. Policies can be attached directly to accounts, or to roots and OUs to affect all accounts in those hierarchies.',
    ),
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const CreatePolicyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Policy: v.intersect([
          PolicySchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains details about the newly created policy.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreatePolicyResponse' }),
)

export type CreatePolicyResponse = v.InferOutput<typeof CreatePolicyResponseSchema>

export const CreatePolicyRequestSchema = v.pipe(
  v.object({
    Content: v.intersect([
      PolicyContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The policy text content to add to the new policy. The text that you supply must adhere to the rules of the policy type you specify in the <code>Type</code> parameter.',
        ),
      ),
    ]),
    Description: v.intersect([
      PolicyDescriptionSchema,
      v.pipe(v.any(), v.description('An optional description to assign to the policy.')),
    ]),
    Name: v.intersect([
      PolicyNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The friendly name to assign to the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
        ),
      ),
    ]),
    Type: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of policy to create. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags that you want to attach to the newly created policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for a policy, then the entire request fails and the policy is not created.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreatePolicyRequest' }),
)

export type CreatePolicyRequest = v.InferOutput<typeof CreatePolicyRequestSchema>

export const DuplicatePolicyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicatePolicyException' }),
)

export type DuplicatePolicyException = v.InferOutput<typeof DuplicatePolicyExceptionSchema>

export const MalformedPolicyDocumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MalformedPolicyDocumentException' }),
)

export type MalformedPolicyDocumentException = v.InferOutput<
  typeof MalformedPolicyDocumentExceptionSchema
>

export const PolicyTypeNotAvailableForOrganizationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyTypeNotAvailableForOrganizationException' }),
)

export type PolicyTypeNotAvailableForOrganizationException = v.InferOutput<
  typeof PolicyTypeNotAvailableForOrganizationExceptionSchema
>

export const DeclineHandshakeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshake: v.intersect([
          HandshakeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the declined handshake. The state is updated to show the value <code>DECLINED</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DeclineHandshakeResponse' }),
)

export type DeclineHandshakeResponse = v.InferOutput<typeof DeclineHandshakeResponseSchema>

export const DeclineHandshakeRequestSchema = v.pipe(
  v.object({
    HandshakeId: v.intersect([
      HandshakeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the handshake that you want to decline. You can get the ID from the <a>ListHandshakesForAccount</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeclineHandshakeRequest' }),
)

export type DeclineHandshakeRequest = v.InferOutput<typeof DeclineHandshakeRequestSchema>

export const OrganizationNotEmptyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationNotEmptyException' }),
)

export type OrganizationNotEmptyException = v.InferOutput<
  typeof OrganizationNotEmptyExceptionSchema
>

export const DeleteOrganizationalUnitRequestSchema = v.pipe(
  v.object({
    OrganizationalUnitId: v.intersect([
      OrganizationalUnitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the organizational unit that you want to delete. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteOrganizationalUnitRequest' }),
)

export type DeleteOrganizationalUnitRequest = v.InferOutput<
  typeof DeleteOrganizationalUnitRequestSchema
>

export const OrganizationalUnitNotEmptyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationalUnitNotEmptyException' }),
)

export type OrganizationalUnitNotEmptyException = v.InferOutput<
  typeof OrganizationalUnitNotEmptyExceptionSchema
>

export const OrganizationalUnitNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OrganizationalUnitNotFoundException' }),
)

export type OrganizationalUnitNotFoundException = v.InferOutput<
  typeof OrganizationalUnitNotFoundExceptionSchema
>

export const DeletePolicyRequestSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the policy that you want to delete. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeletePolicyRequest' }),
)

export type DeletePolicyRequest = v.InferOutput<typeof DeletePolicyRequestSchema>

export const PolicyInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyInUseException' }),
)

export type PolicyInUseException = v.InferOutput<typeof PolicyInUseExceptionSchema>

export const ResourcePolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourcePolicyNotFoundException' }),
)

export type ResourcePolicyNotFoundException = v.InferOutput<
  typeof ResourcePolicyNotFoundExceptionSchema
>

export const ServicePrincipalSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=,.@-]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ServicePrincipal' }),
)

export type ServicePrincipal = v.InferOutput<typeof ServicePrincipalSchema>

export const DeregisterDelegatedAdministratorRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account ID number of the member account in the organization that you want to deregister as a delegated administrator.',
        ),
      ),
    ]),
    ServicePrincipal: v.intersect([
      ServicePrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The service principal name of an Amazon Web Services service for which the account is a delegated administrator.</p> <p>Delegated administrator privileges are revoked for only the specified Amazon Web Services service from the member account. If the specified service is the only service for which the member account is a delegated administrator, the operation also revokes Organizations read action permissions.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeregisterDelegatedAdministratorRequest' }),
)

export type DeregisterDelegatedAdministratorRequest = v.InferOutput<
  typeof DeregisterDelegatedAdministratorRequestSchema
>

export const AccountNotRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountNotRegisteredException' }),
)

export type AccountNotRegisteredException = v.InferOutput<
  typeof AccountNotRegisteredExceptionSchema
>

export const AccountNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'AccountName' }),
)

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'SUSPENDED', 'PENDING_CLOSURE']),
  v.metadata({ ref: 'AccountStatus' }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const AccountJoinedMethodSchema = v.pipe(
  v.picklist(['INVITED', 'CREATED']),
  v.metadata({ ref: 'AccountJoinedMethod' }),
)

export type AccountJoinedMethod = v.InferOutput<typeof AccountJoinedMethodSchema>

export const AccountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          AccountArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the account.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        Email: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The email address associated with the Amazon Web Services account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for this parameter is a string of characters that represents a standard internet email address.</p>',
            ),
          ),
        ]),
        Name: v.intersect([
          AccountNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The friendly name of the account.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
            ),
          ),
        ]),
        Status: v.intersect([
          AccountStatusSchema,
          v.pipe(v.any(), v.description('The status of the account in the organization.')),
        ]),
        JoinedMethod: v.intersect([
          AccountJoinedMethodSchema,
          v.pipe(
            v.any(),
            v.description('The method by which the account joined the organization.'),
          ),
        ]),
        JoinedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date the account became a part of the organization.')),
        ]),
      }),
    ),
    v.description(
      'Contains information about an Amazon Web Services account that is a member of an organization.',
    ),
  ),
  v.metadata({ ref: 'Account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const DescribeAccountResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Account: v.intersect([
          AccountSchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains information about the requested account.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeAccountResponse' }),
)

export type DescribeAccountResponse = v.InferOutput<typeof DescribeAccountResponseSchema>

export const DescribeAccountRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the Amazon Web Services account that you want information about. You can get the ID from the <a>ListAccounts</a> or <a>ListAccountsForParent</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAccountRequest' }),
)

export type DescribeAccountRequest = v.InferOutput<typeof DescribeAccountRequestSchema>

export const DescribeCreateAccountStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreateAccountStatus: v.intersect([
          CreateAccountStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains the current status of an account creation request.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          CreateAccountStatus: {
            AccountId: '333333333333',
            Id: 'car-exampleaccountcreationrequestid',
            State: 'SUCCEEDED',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DescribeCreateAccountStatusResponse' }),
)

export type DescribeCreateAccountStatusResponse = v.InferOutput<
  typeof DescribeCreateAccountStatusResponseSchema
>

export const DescribeCreateAccountStatusRequestSchema = v.pipe(
  v.object({
    CreateAccountRequestId: v.intersect([
      CreateAccountRequestIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the <code>Id</code> value that uniquely identifies the <code>CreateAccount</code> request. You can get the value from the <code>CreateAccountStatus.Id</code> response in an earlier <a>CreateAccount</a> request, or from the <a>ListCreateAccountStatus</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a create account request ID string requires "car-" followed by from 8 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeCreateAccountStatusRequest' }),
)

export type DescribeCreateAccountStatusRequest = v.InferOutput<
  typeof DescribeCreateAccountStatusRequestSchema
>

export const CreateAccountStatusNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CreateAccountStatusNotFoundException' }),
)

export type CreateAccountStatusNotFoundException = v.InferOutput<
  typeof CreateAccountStatusNotFoundExceptionSchema
>

export const EffectivePolicyTypeSchema = v.pipe(
  v.picklist(['TAG_POLICY', 'BACKUP_POLICY', 'AISERVICES_OPT_OUT_POLICY']),
  v.metadata({ ref: 'EffectivePolicyType' }),
)

export type EffectivePolicyType = v.InferOutput<typeof EffectivePolicyTypeSchema>

export const EffectivePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PolicyContent: v.intersect([
          PolicyContentSchema,
          v.pipe(v.any(), v.description('The text content of the policy.')),
        ]),
        LastUpdatedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time of the last update to this policy.')),
        ]),
        TargetId: v.intersect([
          PolicyTargetIdSchema,
          v.pipe(v.any(), v.description('The account ID of the policy target. ')),
        ]),
        PolicyType: v.intersect([
          EffectivePolicyTypeSchema,
          v.pipe(v.any(), v.description('The policy type.')),
        ]),
      }),
    ),
    v.description(
      'Contains rules to be applied to the affected accounts. The effective policy is the aggregation of any policies the account inherits, plus any policy directly attached to the account.',
    ),
  ),
  v.metadata({ ref: 'EffectivePolicy' }),
)

export type EffectivePolicy = v.InferOutput<typeof EffectivePolicySchema>

export const DescribeEffectivePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      EffectivePolicy: v.intersect([
        EffectivePolicySchema,
        v.pipe(v.any(), v.description('The contents of the effective policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEffectivePolicyResponse' }),
)

export type DescribeEffectivePolicyResponse = v.InferOutput<
  typeof DescribeEffectivePolicyResponseSchema
>

export const DescribeEffectivePolicyRequestSchema = v.pipe(
  v.object({
    PolicyType: v.intersect([
      EffectivePolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of policy that you want information about. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
        ),
      ),
    ]),
    TargetId: v.optional(
      v.intersect([
        PolicyTargetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "When you're signed in as the management account, specify the ID of the account that you want details about. Specifying an organization root or organizational unit (OU) as the target is not supported.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeEffectivePolicyRequest' }),
)

export type DescribeEffectivePolicyRequest = v.InferOutput<
  typeof DescribeEffectivePolicyRequestSchema
>

export const EffectivePolicyNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EffectivePolicyNotFoundException' }),
)

export type EffectivePolicyNotFoundException = v.InferOutput<
  typeof EffectivePolicyNotFoundExceptionSchema
>

export const DescribeHandshakeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshake: v.intersect([
          HandshakeSchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains information about the specified handshake.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeHandshakeResponse' }),
)

export type DescribeHandshakeResponse = v.InferOutput<typeof DescribeHandshakeResponseSchema>

export const DescribeHandshakeRequestSchema = v.pipe(
  v.object({
    HandshakeId: v.intersect([
      HandshakeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the handshake that you want information about. You can get the ID from the original call to <a>InviteAccountToOrganization</a>, or from a call to <a>ListHandshakesForAccount</a> or <a>ListHandshakesForOrganization</a>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeHandshakeRequest' }),
)

export type DescribeHandshakeRequest = v.InferOutput<typeof DescribeHandshakeRequestSchema>

export const DescribeOrganizationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Organization: v.intersect([
          OrganizationSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A structure that contains information about the organization.</p> <important> <p>The <code>AvailablePolicyTypes</code> part of the response is deprecated, and you shouldn't use it in your apps. It doesn't include any policy type supported by Organizations other than SCPs. To determine which policy types are enabled in your organization, use the <code> <a>ListRoots</a> </code> operation.</p> </important>",
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationResponse' }),
)

export type DescribeOrganizationResponse = v.InferOutput<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationalUnitResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrganizationalUnit: v.intersect([
          OrganizationalUnitSchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains details about the specified OU.'),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          OrganizationalUnit: {
            Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
            Id: 'ou-examplerootid111-exampleouid111',
            Name: 'Accounting Group',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DescribeOrganizationalUnitResponse' }),
)

export type DescribeOrganizationalUnitResponse = v.InferOutput<
  typeof DescribeOrganizationalUnitResponseSchema
>

export const DescribeOrganizationalUnitRequestSchema = v.pipe(
  v.object({
    OrganizationalUnitId: v.intersect([
      OrganizationalUnitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the organizational unit that you want details about. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeOrganizationalUnitRequest' }),
)

export type DescribeOrganizationalUnitRequest = v.InferOutput<
  typeof DescribeOrganizationalUnitRequestSchema
>

export const DescribePolicyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Policy: v.intersect([
          PolicySchema,
          v.pipe(
            v.any(),
            v.description('A structure that contains details about the specified policy.'),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribePolicyResponse' }),
)

export type DescribePolicyResponse = v.InferOutput<typeof DescribePolicyResponseSchema>

export const DescribePolicyRequestSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the policy that you want details about. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribePolicyRequest' }),
)

export type DescribePolicyRequest = v.InferOutput<typeof DescribePolicyRequestSchema>

export const ResourcePolicyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^rp-[0-9a-zA-Z_]{4,128}$/), v.maxCodePoints(131)),
  v.metadata({ ref: 'ResourcePolicyId' }),
)

export type ResourcePolicyId = v.InferOutput<typeof ResourcePolicyIdSchema>

export const ResourcePolicyArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:[a-z0-9][a-z0-9-.]{0,62}:organizations::\d{12}:resourcepolicy\/o-[a-z0-9]{10,32}\/rp-[0-9a-zA-Z_]{4,128}/,
    ),
  ),
  v.metadata({ ref: 'ResourcePolicyArn' }),
)

export type ResourcePolicyArn = v.InferOutput<typeof ResourcePolicyArnSchema>

export const ResourcePolicySummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ResourcePolicyIdSchema,
          v.pipe(v.any(), v.description('The unique identifier (ID) of the resource policy.')),
        ]),
        Arn: v.intersect([
          ResourcePolicyArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource policy.')),
        ]),
      }),
    ),
    v.description('A structure that contains resource policy ID and Amazon Resource Name (ARN).'),
  ),
  v.metadata({ ref: 'ResourcePolicySummary' }),
)

export type ResourcePolicySummary = v.InferOutput<typeof ResourcePolicySummarySchema>

export const ResourcePolicyContentSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(40000)),
  v.metadata({ ref: 'ResourcePolicyContent' }),
)

export type ResourcePolicyContent = v.InferOutput<typeof ResourcePolicyContentSchema>

export const ResourcePolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourcePolicySummary: v.intersect([
          ResourcePolicySummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains resource policy ID and Amazon Resource Name (ARN).',
            ),
          ),
        ]),
        Content: v.intersect([
          ResourcePolicyContentSchema,
          v.pipe(v.any(), v.description('The policy text of the resource policy.')),
        ]),
      }),
    ),
    v.description('A structure that contains details about a resource policy.'),
  ),
  v.metadata({ ref: 'ResourcePolicy' }),
)

export type ResourcePolicy = v.InferOutput<typeof ResourcePolicySchema>

export const DescribeResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourcePolicy: v.intersect([
        ResourcePolicySchema,
        v.pipe(
          v.any(),
          v.description('A structure that contains details about the resource policy.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeResourcePolicyResponse' }),
)

export type DescribeResourcePolicyResponse = v.InferOutput<
  typeof DescribeResourcePolicyResponseSchema
>

export const DetachPolicyRequestSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the policy you want to detach. You can get the ID from the <a>ListPolicies</a> or <a>ListPoliciesForTarget</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        ),
      ),
    ]),
    TargetId: v.intersect([
      PolicyTargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root, OU, or account that you want to detach the policy from. You can get the ID from the <a>ListRoots</a>, <a>ListOrganizationalUnitsForParent</a>, or <a>ListAccounts</a> operations.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DetachPolicyRequest' }),
)

export type DetachPolicyRequest = v.InferOutput<typeof DetachPolicyRequestSchema>

export const PolicyNotAttachedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyNotAttachedException' }),
)

export type PolicyNotAttachedException = v.InferOutput<typeof PolicyNotAttachedExceptionSchema>

export const DisableAWSServiceAccessRequestSchema = v.pipe(
  v.object({
    ServicePrincipal: v.intersect([
      ServicePrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service principal name of the Amazon Web Services service for which you want to disable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisableAWSServiceAccessRequest' }),
)

export type DisableAWSServiceAccessRequest = v.InferOutput<
  typeof DisableAWSServiceAccessRequestSchema
>

export const RootIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^r-[0-9a-z]{4,32}$/), v.maxCodePoints(34)),
  v.metadata({ ref: 'RootId' }),
)

export type RootId = v.InferOutput<typeof RootIdSchema>

export const RootArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:organizations::\d{12}:root\/o-[a-z0-9]{10,32}\/r-[0-9a-z]{4,32}/),
  ),
  v.metadata({ ref: 'RootArn' }),
)

export type RootArn = v.InferOutput<typeof RootArnSchema>

export const RootNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'RootName' }),
)

export type RootName = v.InferOutput<typeof RootNameSchema>

export const RootSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          RootIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) for the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
            ),
          ),
        ]),
        Arn: v.intersect([
          RootArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the root.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        Name: v.intersect([
          RootNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The friendly name of the root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
            ),
          ),
        ]),
        PolicyTypes: v.intersect([
          PolicyTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The types of policies that are currently enabled for the root and therefore can be attached to the root or to its OUs or accounts.</p> <note> <p>Even if a policy type is shown as available in the organization, you can separately enable and disable them at the root level by using <a>EnablePolicyType</a> and <a>DisablePolicyType</a>. Use <a>DescribeOrganization</a> to see the availability of the policy types in that organization.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains details about a root. A root is a top-level parent node in the hierarchy of an organization that can contain organizational units (OUs) and accounts. The root contains every Amazon Web Services account in the organization.',
    ),
  ),
  v.metadata({ ref: 'Root' }),
)

export type Root = v.InferOutput<typeof RootSchema>

export const DisablePolicyTypeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Root: v.intersect([
          RootSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that shows the root with the updated list of enabled policy types.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DisablePolicyTypeResponse' }),
)

export type DisablePolicyTypeResponse = v.InferOutput<typeof DisablePolicyTypeResponseSchema>

export const DisablePolicyTypeRequestSchema = v.pipe(
  v.object({
    RootId: v.intersect([
      RootIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root in which you want to disable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
    PolicyType: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy type that you want to disable in this root. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisablePolicyTypeRequest' }),
)

export type DisablePolicyTypeRequest = v.InferOutput<typeof DisablePolicyTypeRequestSchema>

export const RootNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RootNotFoundException' }),
)

export type RootNotFoundException = v.InferOutput<typeof RootNotFoundExceptionSchema>

export const EnableAWSServiceAccessRequestSchema = v.pipe(
  v.object({
    ServicePrincipal: v.intersect([
      ServicePrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service principal name of the Amazon Web Services service for which you want to enable integration with your organization. This is typically in the form of a URL, such as <code> <i>service-abbreviation</i>.amazonaws.com</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EnableAWSServiceAccessRequest' }),
)

export type EnableAWSServiceAccessRequest = v.InferOutput<
  typeof EnableAWSServiceAccessRequestSchema
>

export const EnableAllFeaturesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshake: v.intersect([
          HandshakeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the handshake created to support this request to enable all features in the organization.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'EnableAllFeaturesResponse' }),
)

export type EnableAllFeaturesResponse = v.InferOutput<typeof EnableAllFeaturesResponseSchema>

export const EnableAllFeaturesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'EnableAllFeaturesRequest' }),
)

export type EnableAllFeaturesRequest = v.InferOutput<typeof EnableAllFeaturesRequestSchema>

export const EnablePolicyTypeResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Root: v.intersect([
          RootSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that shows the root with the updated list of enabled policy types.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'EnablePolicyTypeResponse' }),
)

export type EnablePolicyTypeResponse = v.InferOutput<typeof EnablePolicyTypeResponseSchema>

export const EnablePolicyTypeRequestSchema = v.pipe(
  v.object({
    RootId: v.intersect([
      RootIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root in which you want to enable a policy type. You can get the ID from the <a>ListRoots</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a root ID string requires "r-" followed by from 4 to 32 lowercase letters or digits.</p>',
        ),
      ),
    ]),
    PolicyType: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The policy type that you want to enable. You can specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'EnablePolicyTypeRequest' }),
)

export type EnablePolicyTypeRequest = v.InferOutput<typeof EnablePolicyTypeRequestSchema>

export const PolicyTypeAlreadyEnabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PolicyTypeAlreadyEnabledException' }),
)

export type PolicyTypeAlreadyEnabledException = v.InferOutput<
  typeof PolicyTypeAlreadyEnabledExceptionSchema
>

export const InviteAccountToOrganizationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshake: v.intersect([
          HandshakeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the handshake that is created to support this invitation request.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'InviteAccountToOrganizationResponse' }),
)

export type InviteAccountToOrganizationResponse = v.InferOutput<
  typeof InviteAccountToOrganizationResponseSchema
>

export const HandshakeNotesSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'HandshakeNotes' }),
)

export type HandshakeNotes = v.InferOutput<typeof HandshakeNotesSchema>

export const InviteAccountToOrganizationRequestSchema = v.pipe(
  v.object({
    Target: v.intersect([
      HandshakePartySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier (ID) of the Amazon Web Services account that you want to invite to join your organization. This is a JSON object that contains the following elements:</p> <p> <code>{ "Type": "ACCOUNT", "Id": "&lt;<i> <b>account id number</b> </i>&gt;" }</code> </p> <p>If you use the CLI, you can submit this as a single string, similar to the following example:</p> <p> <code>--target Id=123456789012,Type=ACCOUNT</code> </p> <p>If you specify <code>"Type": "ACCOUNT"</code>, you must provide the Amazon Web Services account ID number as the <code>Id</code>. If you specify <code>"Type": "EMAIL"</code>, you must specify the email address that is associated with the account.</p> <p> <code>--target Id=diego@example.com,Type=EMAIL</code> </p>',
        ),
      ),
    ]),
    Notes: v.optional(
      v.intersect([
        HandshakeNotesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information that you want to include in the generated email to the recipient account owner.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags that you want to attach to the account when it becomes a member of the organization. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <important> <p>Any tags in the request are checked for compliance with any applicable tag policies when the request is made. The request is rejected if the tags in the request don\'t match the requirements of the policy at that time. Tag policy compliance is <i> <b>not</b> </i> checked again when the invitation is accepted and the tags are actually attached to the account. That means that if the tag policy changes between the invitation and the acceptance, then that tags could potentially be non-compliant.</p> </important> <note> <p>If any one of the tags is not valid or if you exceed the allowed number of tags for an account, then the entire request fails and invitations are not sent.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'InviteAccountToOrganizationRequest' }),
)

export type InviteAccountToOrganizationRequest = v.InferOutput<
  typeof InviteAccountToOrganizationRequestSchema
>

export const AccountOwnerNotVerifiedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountOwnerNotVerifiedException' }),
)

export type AccountOwnerNotVerifiedException = v.InferOutput<
  typeof AccountOwnerNotVerifiedExceptionSchema
>

export const DuplicateHandshakeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateHandshakeException' }),
)

export type DuplicateHandshakeException = v.InferOutput<typeof DuplicateHandshakeExceptionSchema>

export const MasterCannotLeaveOrganizationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MasterCannotLeaveOrganizationException' }),
)

export type MasterCannotLeaveOrganizationException = v.InferOutput<
  typeof MasterCannotLeaveOrganizationExceptionSchema
>

export const EnabledServicePrincipalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServicePrincipal: v.intersect([
          ServicePrincipalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service principal. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
            ),
          ),
        ]),
        DateEnabled: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date that the service principal was enabled for integration with Organizations.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure that contains details of a service principal that represents an Amazon Web Services service that is enabled to integrate with Organizations.',
    ),
  ),
  v.metadata({ ref: 'EnabledServicePrincipal' }),
)

export type EnabledServicePrincipal = v.InferOutput<typeof EnabledServicePrincipalSchema>

export const EnabledServicePrincipalsSchema = v.pipe(
  v.array(EnabledServicePrincipalSchema),
  v.metadata({ ref: 'EnabledServicePrincipals' }),
)

export type EnabledServicePrincipals = v.InferOutput<typeof EnabledServicePrincipalsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(100000)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAWSServiceAccessForOrganizationResponseSchema = v.pipe(
  v.partial(
    v.object({
      EnabledServicePrincipals: v.intersect([
        EnabledServicePrincipalsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the service principals for the services that are enabled to integrate with your organization. Each principal is a structure that includes the name and the date that it was enabled for integration with Organizations.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAWSServiceAccessForOrganizationResponse' }),
)

export type ListAWSServiceAccessForOrganizationResponse = v.InferOutput<
  typeof ListAWSServiceAccessForOrganizationResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAWSServiceAccessForOrganizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAWSServiceAccessForOrganizationRequest' }),
)

export type ListAWSServiceAccessForOrganizationRequest = v.InferOutput<
  typeof ListAWSServiceAccessForOrganizationRequestSchema
>

export const AccountsSchema = v.pipe(v.array(AccountSchema), v.metadata({ ref: 'Accounts' }))

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const ListAccountsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Accounts: v.intersect([
          AccountsSchema,
          v.pipe(v.any(), v.description('A list of objects in the organization.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListAccountsResponse' }),
)

export type ListAccountsResponse = v.InferOutput<typeof ListAccountsResponseSchema>

export const ListAccountsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAccountsRequest' }),
)

export type ListAccountsRequest = v.InferOutput<typeof ListAccountsRequestSchema>

export const ListAccountsForParentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Accounts: v.intersect([
          AccountsSchema,
          v.pipe(v.any(), v.description('A list of the accounts in the specified root or OU.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListAccountsForParentResponse' }),
)

export type ListAccountsForParentResponse = v.InferOutput<
  typeof ListAccountsForParentResponseSchema
>

export const ListAccountsForParentRequestSchema = v.pipe(
  v.object({
    ParentId: v.intersect([
      ParentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier (ID) for the parent root or organization unit (OU) whose accounts you want to list.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAccountsForParentRequest' }),
)

export type ListAccountsForParentRequest = v.InferOutput<typeof ListAccountsForParentRequestSchema>

export const ChildIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$/),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'ChildId' }),
)

export type ChildId = v.InferOutput<typeof ChildIdSchema>

export const ChildTypeSchema = v.pipe(
  v.picklist(['ACCOUNT', 'ORGANIZATIONAL_UNIT']),
  v.metadata({ ref: 'ChildType' }),
)

export type ChildType = v.InferOutput<typeof ChildTypeSchema>

export const ChildSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ChildIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of this child entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
            ),
          ),
        ]),
        Type: v.intersect([
          ChildTypeSchema,
          v.pipe(v.any(), v.description('The type of this child entity.')),
        ]),
      }),
    ),
    v.description('Contains a list of child entities, either OUs or accounts.'),
  ),
  v.metadata({ ref: 'Child' }),
)

export type Child = v.InferOutput<typeof ChildSchema>

export const ChildrenSchema = v.pipe(v.array(ChildSchema), v.metadata({ ref: 'Children' }))

export type Children = v.InferOutput<typeof ChildrenSchema>

export const ListChildrenResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Children: v.intersect([
          ChildrenSchema,
          v.pipe(v.any(), v.description('The list of children of the specified parent container.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          Children: [
            { Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' },
            { Id: 'ou-examplerootid111-exampleouid222', Type: 'ORGANIZATIONAL_UNIT' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListChildrenResponse' }),
)

export type ListChildrenResponse = v.InferOutput<typeof ListChildrenResponseSchema>

export const ListChildrenRequestSchema = v.pipe(
  v.object({
    ParentId: v.intersect([
      ParentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) for the parent root or OU whose children you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
    ChildType: v.intersect([
      ChildTypeSchema,
      v.pipe(
        v.any(),
        v.description('Filters the output to include only the specified child type.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListChildrenRequest' }),
)

export type ListChildrenRequest = v.InferOutput<typeof ListChildrenRequestSchema>

export const CreateAccountStatusesSchema = v.pipe(
  v.array(CreateAccountStatusSchema),
  v.metadata({ ref: 'CreateAccountStatuses' }),
)

export type CreateAccountStatuses = v.InferOutput<typeof CreateAccountStatusesSchema>

export const ListCreateAccountStatusResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreateAccountStatuses: v.intersect([
          CreateAccountStatusesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of objects with details about the requests. Certain elements, such as the accountId number, are present in the output only after the account has been successfully created.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListCreateAccountStatusResponse' }),
)

export type ListCreateAccountStatusResponse = v.InferOutput<
  typeof ListCreateAccountStatusResponseSchema
>

export const CreateAccountStatesSchema = v.pipe(
  v.array(CreateAccountStateSchema),
  v.metadata({ ref: 'CreateAccountStates' }),
)

export type CreateAccountStates = v.InferOutput<typeof CreateAccountStatesSchema>

export const ListCreateAccountStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      States: v.intersect([
        CreateAccountStatesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCreateAccountStatusRequest' }),
)

export type ListCreateAccountStatusRequest = v.InferOutput<
  typeof ListCreateAccountStatusRequestSchema
>

export const DelegatedAdministratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description("The unique identifier (ID) of the delegated administrator's account."),
          ),
        ]),
        Arn: v.intersect([
          AccountArnSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon Resource Name (ARN) of the delegated administrator's account.",
            ),
          ),
        ]),
        Email: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              "The email address that is associated with the delegated administrator's Amazon Web Services account.",
            ),
          ),
        ]),
        Name: v.intersect([
          AccountNameSchema,
          v.pipe(
            v.any(),
            v.description("The friendly name of the delegated administrator's account."),
          ),
        ]),
        Status: v.intersect([
          AccountStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "The status of the delegated administrator's account in the organization.",
            ),
          ),
        ]),
        JoinedMethod: v.intersect([
          AccountJoinedMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              "The method by which the delegated administrator's account joined the organization.",
            ),
          ),
        ]),
        JoinedTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              "The date when the delegated administrator's account became a part of the organization.",
            ),
          ),
        ]),
        DelegationEnabledDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date when the account was made a delegated administrator.'),
          ),
        ]),
      }),
    ),
    v.description('Contains information about the delegated administrator.'),
  ),
  v.metadata({ ref: 'DelegatedAdministrator' }),
)

export type DelegatedAdministrator = v.InferOutput<typeof DelegatedAdministratorSchema>

export const DelegatedAdministratorsSchema = v.pipe(
  v.array(DelegatedAdministratorSchema),
  v.metadata({ ref: 'DelegatedAdministrators' }),
)

export type DelegatedAdministrators = v.InferOutput<typeof DelegatedAdministratorsSchema>

export const ListDelegatedAdministratorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      DelegatedAdministrators: v.intersect([
        DelegatedAdministratorsSchema,
        v.pipe(
          v.any(),
          v.description('The list of delegated administrators in your organization.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDelegatedAdministratorsResponse' }),
)

export type ListDelegatedAdministratorsResponse = v.InferOutput<
  typeof ListDelegatedAdministratorsResponseSchema
>

export const ListDelegatedAdministratorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      ServicePrincipal: v.intersect([
        ServicePrincipalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDelegatedAdministratorsRequest' }),
)

export type ListDelegatedAdministratorsRequest = v.InferOutput<
  typeof ListDelegatedAdministratorsRequestSchema
>

export const DelegatedServiceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ServicePrincipal: v.intersect([
          ServicePrincipalSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of an Amazon Web Services service that can request an operation for the specified service. This is typically in the form of a URL, such as: <code> <i>servicename</i>.amazonaws.com</code>.',
            ),
          ),
        ]),
        DelegationEnabledDate: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date that the account became a delegated administrator for this service. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the Amazon Web Services service for which the account is a delegated administrator.',
    ),
  ),
  v.metadata({ ref: 'DelegatedService' }),
)

export type DelegatedService = v.InferOutput<typeof DelegatedServiceSchema>

export const DelegatedServicesSchema = v.pipe(
  v.array(DelegatedServiceSchema),
  v.metadata({ ref: 'DelegatedServices' }),
)

export type DelegatedServices = v.InferOutput<typeof DelegatedServicesSchema>

export const ListDelegatedServicesForAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      DelegatedServices: v.intersect([
        DelegatedServicesSchema,
        v.pipe(
          v.any(),
          v.description('The services for which the account is a delegated administrator.'),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDelegatedServicesForAccountResponse' }),
)

export type ListDelegatedServicesForAccountResponse = v.InferOutput<
  typeof ListDelegatedServicesForAccountResponseSchema
>

export const ListDelegatedServicesForAccountRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account ID number of a delegated administrator account in the organization.',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListDelegatedServicesForAccountRequest' }),
)

export type ListDelegatedServicesForAccountRequest = v.InferOutput<
  typeof ListDelegatedServicesForAccountRequestSchema
>

export const HandshakesSchema = v.pipe(v.array(HandshakeSchema), v.metadata({ ref: 'Handshakes' }))

export type Handshakes = v.InferOutput<typeof HandshakesSchema>

export const ListHandshakesForAccountResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshakes: v.intersect([
          HandshakesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <a>Handshake</a> objects with details about each of the handshakes that is associated with the specified account.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListHandshakesForAccountResponse' }),
)

export type ListHandshakesForAccountResponse = v.InferOutput<
  typeof ListHandshakesForAccountResponseSchema
>

export const HandshakeFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActionType: v.intersect([
          ActionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the type of handshake action.</p> <p>If you specify <code>ActionType</code>, you cannot also specify <code>ParentHandshakeId</code>.</p>',
            ),
          ),
        ]),
        ParentHandshakeId: v.intersect([
          HandshakeIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the parent handshake. Only used for handshake types that are a child of another type.</p> <p>If you specify <code>ParentHandshakeId</code>, you cannot also specify <code>ActionType</code>.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for handshake ID string requires "h-" followed by from 8 to 32 lowercase letters or digits.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the criteria that are used to select the handshakes for the operation.',
    ),
  ),
  v.metadata({ ref: 'HandshakeFilter' }),
)

export type HandshakeFilter = v.InferOutput<typeof HandshakeFilterSchema>

export const ListHandshakesForAccountRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        HandshakeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE_ALL_FEATURES</code>, or <code>APPROVE_ALL_FEATURES</code>. Alternatively, for the <code>ENABLE_ALL_FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListHandshakesForAccountRequest' }),
)

export type ListHandshakesForAccountRequest = v.InferOutput<
  typeof ListHandshakesForAccountRequestSchema
>

export const ListHandshakesForOrganizationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Handshakes: v.intersect([
          HandshakesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <a>Handshake</a> objects with details about each of the handshakes that are associated with an organization.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListHandshakesForOrganizationResponse' }),
)

export type ListHandshakesForOrganizationResponse = v.InferOutput<
  typeof ListHandshakesForOrganizationResponseSchema
>

export const ListHandshakesForOrganizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      Filter: v.intersect([
        HandshakeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A filter of the handshakes that you want included in the response. The default is all types. Use the <code>ActionType</code> element to limit the output to only a specified type, such as <code>INVITE</code>, <code>ENABLE-ALL-FEATURES</code>, or <code>APPROVE-ALL-FEATURES</code>. Alternatively, for the <code>ENABLE-ALL-FEATURES</code> handshake that generates a separate child handshake for each member account, you can specify the <code>ParentHandshakeId</code> to see only the handshakes that were generated by that parent request.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListHandshakesForOrganizationRequest' }),
)

export type ListHandshakesForOrganizationRequest = v.InferOutput<
  typeof ListHandshakesForOrganizationRequestSchema
>

export const OrganizationalUnitsSchema = v.pipe(
  v.array(OrganizationalUnitSchema),
  v.metadata({ ref: 'OrganizationalUnits' }),
)

export type OrganizationalUnits = v.InferOutput<typeof OrganizationalUnitsSchema>

export const ListOrganizationalUnitsForParentResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrganizationalUnits: v.intersect([
          OrganizationalUnitsSchema,
          v.pipe(v.any(), v.description('A list of the OUs in the specified root or parent OU.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListOrganizationalUnitsForParentResponse' }),
)

export type ListOrganizationalUnitsForParentResponse = v.InferOutput<
  typeof ListOrganizationalUnitsForParentResponseSchema
>

export const ListOrganizationalUnitsForParentRequestSchema = v.pipe(
  v.object({
    ParentId: v.intersect([
      ParentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root or OU whose child OUs you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListOrganizationalUnitsForParentRequest' }),
)

export type ListOrganizationalUnitsForParentRequest = v.InferOutput<
  typeof ListOrganizationalUnitsForParentRequestSchema
>

export const ParentTypeSchema = v.pipe(
  v.picklist(['ROOT', 'ORGANIZATIONAL_UNIT']),
  v.metadata({ ref: 'ParentType' }),
)

export type ParentType = v.InferOutput<typeof ParentTypeSchema>

export const ParentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Id: v.intersect([
          ParentIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of the parent entity.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
            ),
          ),
        ]),
        Type: v.intersect([
          ParentTypeSchema,
          v.pipe(v.any(), v.description('The type of the parent entity.')),
        ]),
      }),
    ),
    v.description(
      'Contains information about either a root or an organizational unit (OU) that can contain OUs or accounts in an organization.',
    ),
  ),
  v.metadata({ ref: 'Parent' }),
)

export type Parent = v.InferOutput<typeof ParentSchema>

export const ParentsSchema = v.pipe(v.array(ParentSchema), v.metadata({ ref: 'Parents' }))

export type Parents = v.InferOutput<typeof ParentsSchema>

export const ListParentsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Parents: v.intersect([
          ParentsSchema,
          v.pipe(
            v.any(),
            v.description('A list of parents for the specified child account or OU.'),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        { Parents: [{ Id: 'ou-examplerootid111-exampleouid111', Type: 'ORGANIZATIONAL_UNIT' }] },
      ],
    }),
  ),
  v.metadata({ ref: 'ListParentsResponse' }),
)

export type ListParentsResponse = v.InferOutput<typeof ListParentsResponseSchema>

export const ListParentsRequestSchema = v.pipe(
  v.object({
    ChildId: v.intersect([
      ChildIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the OU or account whose parent containers you want to list. Don\'t specify a root.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a child ID string requires one of the following:</p> <ul> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListParentsRequest' }),
)

export type ListParentsRequest = v.InferOutput<typeof ListParentsRequestSchema>

export const ChildNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ChildNotFoundException' }),
)

export type ChildNotFoundException = v.InferOutput<typeof ChildNotFoundExceptionSchema>

export const PoliciesSchema = v.pipe(v.array(PolicySummarySchema), v.metadata({ ref: 'Policies' }))

export type Policies = v.InferOutput<typeof PoliciesSchema>

export const ListPoliciesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Policies: v.intersect([
          PoliciesSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of policies that match the filter criteria in the request. The output list doesn't include the policy contents. To see the content for a policy, see <a>DescribePolicy</a>.",
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListPoliciesResponse' }),
)

export type ListPoliciesResponse = v.InferOutput<typeof ListPoliciesResponseSchema>

export const ListPoliciesRequestSchema = v.pipe(
  v.object({
    Filter: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the type of policy that you want to include in the response. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPoliciesRequest' }),
)

export type ListPoliciesRequest = v.InferOutput<typeof ListPoliciesRequestSchema>

export const ListPoliciesForTargetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Policies: v.intersect([
          PoliciesSchema,
          v.pipe(
            v.any(),
            v.description('The list of policies that match the criteria in the request.'),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListPoliciesForTargetResponse' }),
)

export type ListPoliciesForTargetResponse = v.InferOutput<
  typeof ListPoliciesForTargetResponseSchema
>

export const ListPoliciesForTargetRequestSchema = v.pipe(
  v.object({
    TargetId: v.intersect([
      PolicyTargetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root, organizational unit, or account whose policies you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
    Filter: v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of policy that you want to include in the returned list. You must specify one of the following values:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListPoliciesForTargetRequest' }),
)

export type ListPoliciesForTargetRequest = v.InferOutput<typeof ListPoliciesForTargetRequestSchema>

export const RootsSchema = v.pipe(v.array(RootSchema), v.metadata({ ref: 'Roots' }))

export type Roots = v.InferOutput<typeof RootsSchema>

export const ListRootsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Roots: v.intersect([
          RootsSchema,
          v.pipe(v.any(), v.description('A list of roots that are defined in an organization.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListRootsResponse' }),
)

export type ListRootsResponse = v.InferOutput<typeof ListRootsResponseSchema>

export const ListRootsRequestSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRootsRequest' }),
)

export type ListRootsRequest = v.InferOutput<typeof ListRootsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags that are assigned to the resource.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(r-[0-9a-z]{4,32})|(\d{12})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})|(^p-[0-9a-zA-Z_]{8,128})|(^rp-[0-9a-zA-Z_]{4,128})$/,
    ),
    v.maxCodePoints(130),
  ),
  v.metadata({ ref: 'TaggableResourceId' }),
)

export type TaggableResourceId = v.InferOutput<typeof TaggableResourceIdSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      TaggableResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the resource with the tags to list.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const GenericArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws:organizations::.+:.+/)),
  v.metadata({ ref: 'GenericArn' }),
)

export type GenericArn = v.InferOutput<typeof GenericArnSchema>

export const TargetNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TargetName' }),
)

export type TargetName = v.InferOutput<typeof TargetNameSchema>

export const TargetTypeSchema = v.pipe(
  v.picklist(['ACCOUNT', 'ORGANIZATIONAL_UNIT', 'ROOT']),
  v.metadata({ ref: 'TargetType' }),
)

export type TargetType = v.InferOutput<typeof TargetTypeSchema>

export const PolicyTargetSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TargetId: v.intersect([
          PolicyTargetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier (ID) of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a target ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Account</b> - A string that consists of exactly 12 digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
            ),
          ),
        ]),
        Arn: v.intersect([
          GenericArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the policy target.</p> <p>For more information about ARNs in Organizations, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsorganizations.html#awsorganizations-resources-for-iam-policies">ARN Formats Supported by Organizations</a> in the <i>Amazon Web Services Service Authorization Reference</i>.</p>',
            ),
          ),
        ]),
        Name: v.intersect([
          TargetNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The friendly name of the policy target.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
            ),
          ),
        ]),
        Type: v.intersect([
          TargetTypeSchema,
          v.pipe(v.any(), v.description('The type of the policy target.')),
        ]),
      }),
    ),
    v.description(
      'Contains information about a root, OU, or account that a policy is attached to.',
    ),
  ),
  v.metadata({ ref: 'PolicyTargetSummary' }),
)

export type PolicyTargetSummary = v.InferOutput<typeof PolicyTargetSummarySchema>

export const PolicyTargetsSchema = v.pipe(
  v.array(PolicyTargetSummarySchema),
  v.metadata({ ref: 'PolicyTargets' }),
)

export type PolicyTargets = v.InferOutput<typeof PolicyTargetsSchema>

export const ListTargetsForPolicyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Targets: v.intersect([
          PolicyTargetsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of structures, each of which contains details about one of the entities to which the specified policy is attached.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'If present, indicates that more output is available than is included in the current response. Use this value in the <code>NextToken</code> request parameter in a subsequent call to the operation to get the next part of the output. You should repeat this until the <code>NextToken</code> response element comes back as <code>null</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListTargetsForPolicyResponse' }),
)

export type ListTargetsForPolicyResponse = v.InferOutput<typeof ListTargetsForPolicyResponseSchema>

export const ListTargetsForPolicyRequestSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the policy whose attachments you want to know.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        ),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "The parameter for receiving additional results if you receive a <code>NextToken</code> response in a previous request. A <code>NextToken</code> response indicates that more output is available. Set this parameter to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from.",
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the maximum you specify, the <code>NextToken</code> response element is present and has a value (is not null). Include that value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that Organizations might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTargetsForPolicyRequest' }),
)

export type ListTargetsForPolicyRequest = v.InferOutput<typeof ListTargetsForPolicyRequestSchema>

export const MoveAccountRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the account that you want to move.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
        ),
      ),
    ]),
    SourceParentId: v.intersect([
      ParentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account from.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
    DestinationParentId: v.intersect([
      ParentIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the root or organizational unit that you want to move the account to.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'MoveAccountRequest' }),
)

export type MoveAccountRequest = v.InferOutput<typeof MoveAccountRequestSchema>

export const SourceParentNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SourceParentNotFoundException' }),
)

export type SourceParentNotFoundException = v.InferOutput<
  typeof SourceParentNotFoundExceptionSchema
>

export const DestinationParentNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DestinationParentNotFoundException' }),
)

export type DestinationParentNotFoundException = v.InferOutput<
  typeof DestinationParentNotFoundExceptionSchema
>

export const DuplicateAccountExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DuplicateAccountException' }),
)

export type DuplicateAccountException = v.InferOutput<typeof DuplicateAccountExceptionSchema>

export const PutResourcePolicyResponseSchema = v.pipe(
  v.partial(
    v.object({
      ResourcePolicy: v.intersect([
        ResourcePolicySchema,
        v.pipe(
          v.any(),
          v.description('A structure that contains details about the resource policy.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PutResourcePolicyResponse' }),
)

export type PutResourcePolicyResponse = v.InferOutput<typeof PutResourcePolicyResponseSchema>

export const PutResourcePolicyRequestSchema = v.pipe(
  v.object({
    Content: v.intersect([
      ResourcePolicyContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'If provided, the new content for the resource policy. The text must be correctly formatted JSON that complies with the syntax for the resource policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of tags that you want to attach to the newly created resource policy. For each tag in the list, you must specify both a tag key and a value. You can set the value to an empty string, but you can\'t set it to <code>null</code>. For more information about tagging, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_tagging.html">Tagging Organizations resources</a> in the Organizations User Guide.</p> <note> <p>Calls with tags apply to the initial creation of the resource policy, otherwise an exception is thrown. If any one of the tags is not valid or if you exceed the allowed number of tags for the resource policy, then the entire request fails and the resource policy is not created. </p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutResourcePolicyRequest' }),
)

export type PutResourcePolicyRequest = v.InferOutput<typeof PutResourcePolicyRequestSchema>

export const RegisterDelegatedAdministratorRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account ID number of the member account in the organization to register as a delegated administrator.',
        ),
      ),
    ]),
    ServicePrincipal: v.intersect([
      ServicePrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The service principal of the Amazon Web Services service for which you want to make the member account a delegated administrator.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RegisterDelegatedAdministratorRequest' }),
)

export type RegisterDelegatedAdministratorRequest = v.InferOutput<
  typeof RegisterDelegatedAdministratorRequestSchema
>

export const AccountAlreadyRegisteredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountAlreadyRegisteredException' }),
)

export type AccountAlreadyRegisteredException = v.InferOutput<
  typeof AccountAlreadyRegisteredExceptionSchema
>

export const RemoveAccountFromOrganizationRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the member account that you want to remove from the organization.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an account ID string requires exactly 12 digits.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RemoveAccountFromOrganizationRequest' }),
)

export type RemoveAccountFromOrganizationRequest = v.InferOutput<
  typeof RemoveAccountFromOrganizationRequestSchema
>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      TaggableResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the resource to add a tag to.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A list of tags to add to the specified resource.</p> <p>For each tag in the list, you must specify both a tag key and a value. The value can be an empty string, but you can't set it to <code>null</code>.</p> <note> <p>If any one of the tags is not valid or if you exceed the maximum allowed number of tags for a resource, then the entire request fails.</p> </note>",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceId: v.intersect([
      TaggableResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The ID of the resource to remove a tag from.</p> <p>You can specify any of the following taggable resources.</p> <ul> <li> <p>Amazon Web Services account – specify the account ID number.</p> </li> <li> <p>Organizational unit – specify the OU ID that begins with <code>ou-</code> and looks similar to: <code>ou-<i>1a2b-34uvwxyz</i> </code> </p> </li> <li> <p>Root – specify the root ID that begins with <code>r-</code> and looks similar to: <code>r-<i>1a2b</i> </code> </p> </li> <li> <p>Policy – specify the policy ID that begins with <code>p-</code> andlooks similar to: <code>p-<i>12abcdefg3</i> </code> </p> </li> </ul>',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(
        v.any(),
        v.description('The list of keys for tags to remove from the specified resource.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateOrganizationalUnitResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OrganizationalUnit: v.intersect([
          OrganizationalUnitSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains the details about the specified OU, including its new name.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
      examples: [
        {
          OrganizationalUnit: {
            Arn: 'arn:aws:organizations::111111111111:ou/o-exampleorgid/ou-examplerootid111-exampleouid111',
            Id: 'ou-examplerootid111-exampleouid111',
            Name: 'AccountingOU',
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UpdateOrganizationalUnitResponse' }),
)

export type UpdateOrganizationalUnitResponse = v.InferOutput<
  typeof UpdateOrganizationalUnitResponseSchema
>

export const UpdateOrganizationalUnitRequestSchema = v.pipe(
  v.object({
    OrganizationalUnitId: v.intersect([
      OrganizationalUnitIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the OU that you want to rename. You can get the ID from the <a>ListOrganizationalUnitsForParent</a> operation.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for an organizational unit ID string requires "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that contains the OU). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p>',
        ),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        OrganizationalUnitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new name that you want to assign to the OU.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateOrganizationalUnitRequest' }),
)

export type UpdateOrganizationalUnitRequest = v.InferOutput<
  typeof UpdateOrganizationalUnitRequestSchema
>

export const UpdatePolicyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Policy: v.intersect([
          PolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains details about the updated policy, showing the requested changes.',
            ),
          ),
        ]),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UpdatePolicyResponse' }),
)

export type UpdatePolicyResponse = v.InferOutput<typeof UpdatePolicyResponseSchema>

export const UpdatePolicyRequestSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier (ID) of the policy that you want to update.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a policy ID string requires "p-" followed by from 8 to 128 lowercase or uppercase letters, digits, or the underscore character (_).</p>',
        ),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        PolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If provided, the new name for the policy.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> that is used to validate this parameter is a string of any of the characters in the ASCII character range.</p>',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        PolicyDescriptionSchema,
        v.pipe(v.any(), v.description('If provided, the new description for the policy.')),
      ]),
    ),
    Content: v.optional(
      v.intersect([
        PolicyContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'If provided, the new content for the policy. The text must be correctly formatted JSON that complies with the syntax for the policy\'s type. For more information, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_reference_scp-syntax.html">Service Control Policy Syntax</a> in the <i>Organizations User Guide.</i> ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdatePolicyRequest' }),
)

export type UpdatePolicyRequest = v.InferOutput<typeof UpdatePolicyRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
