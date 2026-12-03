import * as v from 'valibot'

export const ActionCombineSchema = v.pipe(
  v.pipe(
    v.looseObject({
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      createdBy: v.string(),
      id: v.string(),
      list: v.optional(v.array(v.string())),
      name: v.string(),
      owner: v.string(),
    }),
    v.check((input) => ['output', 'config'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'ActionCombine' }),
)

export type ActionCombine = v.InferOutput<typeof ActionCombineSchema>

export const ActionSendSchema = v.pipe(
  v.object({
    config: v.object({
      html: v.optional(v.string()),
      subject: v.string(),
      text: v.optional(v.string()),
      type: v.string(),
    }),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    id: v.string(),
    name: v.string(),
    output: v.string(),
    owner: v.string(),
  }),
  v.metadata({ ref: 'ActionSend' }),
)

export type ActionSend = v.InferOutput<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = v.pipe(
  v.object({
    config: v.partial(v.object({ alias: v.string(), type: v.literal('alias') })),
    name: v.string(),
    type: v.literal('mailscript-email'),
  }),
  v.metadata({ ref: 'AddActionAliasRequest' }),
)

export type AddActionAliasRequest = v.InferOutput<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = v.pipe(
  v.object({ list: v.array(v.string()), name: v.string() }),
  v.metadata({ ref: 'AddActionCombineRequest' }),
)

export type AddActionCombineRequest = v.InferOutput<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = v.pipe(
  v.object({
    config: v.object({ body: v.string(), daemon: v.optional(v.string()) }),
    name: v.string(),
    type: v.literal('daemon'),
  }),
  v.metadata({ ref: 'AddActionDaemonRequest' }),
)

export type AddActionDaemonRequest = v.InferOutput<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = v.pipe(
  v.object({
    config: v.object({
      forward: v.string(),
      from: v.string(),
      key: v.string(),
      type: v.literal('forward'),
    }),
    name: v.string(),
    type: v.literal('mailscript-email'),
  }),
  v.metadata({ ref: 'AddActionForwardRequest' }),
)

export type AddActionForwardRequest = v.InferOutput<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = v.pipe(
  v.object({
    config: v.object({
      from: v.string(),
      html: v.optional(v.string()),
      key: v.string(),
      text: v.optional(v.string()),
      type: v.literal('replyAll'),
    }),
    name: v.string(),
    type: v.literal('mailscript-email'),
  }),
  v.metadata({ ref: 'AddActionReplyAllRequest' }),
)

export type AddActionReplyAllRequest = v.InferOutput<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = v.pipe(
  v.object({
    config: v.object({
      from: v.string(),
      html: v.optional(v.string()),
      key: v.string(),
      text: v.optional(v.string()),
      type: v.literal('reply'),
    }),
    name: v.string(),
    type: v.literal('mailscript-email'),
  }),
  v.metadata({ ref: 'AddActionReplyRequest' }),
)

export type AddActionReplyRequest = v.InferOutput<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'AddActionResponse' }),
)

export type AddActionResponse = v.InferOutput<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = v.pipe(
  v.object({
    config: v.pipe(
      v.looseObject({
        from: v.string(),
        html: v.optional(v.string()),
        key: v.string(),
        subject: v.string(),
        text: v.optional(v.string()),
        to: v.optional(v.string()),
        type: v.optional(v.literal('send')),
      }),
      v.check((input) => ['send'].every((key) => key in input)),
    ),
    name: v.string(),
    type: v.literal('mailscript-email'),
  }),
  v.metadata({ ref: 'AddActionSendRequest' }),
)

export type AddActionSendRequest = v.InferOutput<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = v.pipe(
  v.object({
    config: v.object({ number: v.string(), text: v.string() }),
    name: v.string(),
    type: v.literal('sms'),
  }),
  v.metadata({ ref: 'AddActionSmsRequest' }),
)

export type AddActionSmsRequest = v.InferOutput<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = v.pipe(
  v.object({
    config: v.object({
      body: v.string(),
      opts: v.object({ headers: v.object({}), method: v.picklist(['POST', 'GET', 'DELETE']) }),
      url: v.string(),
    }),
    name: v.string(),
    type: v.literal('webhook'),
  }),
  v.metadata({ ref: 'AddActionWebhookRequest' }),
)

export type AddActionWebhookRequest = v.InferOutput<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = v.pipe(
  v.object({ address: v.string() }),
  v.metadata({ ref: 'AddAddressRequest' }),
)

export type AddAddressRequest = v.InferOutput<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = v.pipe(
  v.object({ domain: v.string() }),
  v.metadata({ ref: 'AddDomainRequest' }),
)

export type AddDomainRequest = v.InferOutput<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = v.pipe(
  v.object({ email: v.string(), type: v.literal('email') }),
  v.metadata({ ref: 'AddEmailVerificationRequest' }),
)

export type AddEmailVerificationRequest = v.InferOutput<typeof AddEmailVerificationRequestSchema>

export const AddKeyRequestSchema = v.pipe(
  v.object({ name: v.string(), read: v.boolean(), write: v.boolean() }),
  v.metadata({ ref: 'AddKeyRequest' }),
)

export type AddKeyRequest = v.InferOutput<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = v.pipe(
  v.partial(v.object({ id: v.string() })),
  v.metadata({ ref: 'AddKeyResponse' }),
)

export type AddKeyResponse = v.InferOutput<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = v.pipe(
  v.object({ sms: v.string(), type: v.literal('sms') }),
  v.metadata({ ref: 'AddSmsVerificationRequest' }),
)

export type AddSmsVerificationRequest = v.InferOutput<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        domain: v.string(),
        from: v.string(),
        hasAttachments: v.boolean(),
        hasTheWords: v.string(),
        sentTo: v.string(),
        subjectContains: v.string(),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.metadata({ ref: 'Criteria' }),
)

export type Criteria = v.InferOutput<typeof CriteriaSchema>

export const CriteriaOperandSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ and: v.array(v.string()), or: v.array(v.string()) })),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.metadata({ ref: 'CriteriaOperand' }),
)

export type CriteriaOperand = v.InferOutput<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = v.pipe(
  v.object({ criteria: v.union([CriteriaSchema, CriteriaOperandSchema]), name: v.string() }),
  v.metadata({ ref: 'AddTriggerRequest' }),
)

export type AddTriggerRequest = v.InferOutput<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'AddTriggerResponse' }),
)

export type AddTriggerResponse = v.InferOutput<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ ref: 'AddVerificationResponse' }),
)

export type AddVerificationResponse = v.InferOutput<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = v.pipe(
  v.object({
    action: v.string(),
    active: v.optional(v.boolean()),
    input: v.string(),
    name: v.string(),
    trigger: v.optional(v.string()),
  }),
  v.metadata({ ref: 'AddWorkflowRequest' }),
)

export type AddWorkflowRequest = v.InferOutput<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = v.pipe(
  v.object({ workspace: v.string() }),
  v.metadata({ ref: 'AddWorkspaceRequest' }),
)

export type AddWorkspaceRequest = v.InferOutput<typeof AddWorkspaceRequestSchema>

export const AddressSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    displayName: v.optional(v.string()),
    id: v.string(),
    owner: v.string(),
  }),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CheckDomainVerifySchema = v.pipe(
  v.object({ domain: v.string(), success: v.boolean() }),
  v.metadata({ ref: 'CheckDomainVerify' }),
)

export type CheckDomainVerify = v.InferOutput<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = v.pipe(
  v.object({
    domain: v.string(),
    records: v.array(v.object({ name: v.string(), type: v.string(), value: v.string() })),
  }),
  v.metadata({ ref: 'DomainResponse' }),
)

export type DomainResponse = v.InferOutput<typeof DomainResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({ error: v.string() }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([ActionSendSchema, ActionCombineSchema])) }),
  v.metadata({ ref: 'GetAllActionsResponse' }),
)

export type GetAllActionsResponse = v.InferOutput<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([AddressSchema])) }),
  v.metadata({ ref: 'GetAllAddressesResponse' }),
)

export type GetAllAddressesResponse = v.InferOutput<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = v.pipe(
  v.pipe(
    v.looseObject({ id: v.optional(v.array(v.string())) }),
    v.check((input) => ['list'].every((key) => key in input)),
  ),
  v.metadata({ ref: 'GetAllDomainsResponse' }),
)

export type GetAllDomainsResponse = v.InferOutput<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = v.pipe(
  v.object({
    address: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    id: v.string(),
    name: v.string(),
    owner: v.string(),
    type: v.literal('mailescript-email'),
  }),
  v.metadata({ ref: 'MailscriptEmailInput' }),
)

export type MailscriptEmailInput = v.InferOutput<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([MailscriptEmailInputSchema])) }),
  v.metadata({ ref: 'GetAllInputsResponse' }),
)

export type GetAllInputsResponse = v.InferOutput<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    type: v.literal('google'),
  }),
  v.metadata({ ref: 'Integration' }),
)

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([IntegrationSchema])) }),
  v.metadata({ ref: 'GetAllIntegrationsResponse' }),
)

export type GetAllIntegrationsResponse = v.InferOutput<typeof GetAllIntegrationsResponseSchema>

export const KeySchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    id: v.string(),
    name: v.string(),
    read: v.boolean(),
    write: v.boolean(),
  }),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const GetAllKeysResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([KeySchema])) }),
  v.metadata({ ref: 'GetAllKeysResponse' }),
)

export type GetAllKeysResponse = v.InferOutput<typeof GetAllKeysResponseSchema>

export const TriggerSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    criteria: CriteriaSchema,
    displayName: v.optional(v.string()),
    id: v.string(),
    name: v.string(),
    owner: v.string(),
  }),
  v.metadata({ ref: 'Trigger' }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([TriggerSchema])) }),
  v.metadata({ ref: 'GetAllTriggersResponse' }),
)

export type GetAllTriggersResponse = v.InferOutput<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      id: v.string(),
      type: v.literal('email'),
      verified: v.boolean(),
      verifiedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      verifiedBy: v.string(),
    }),
  ),
  v.metadata({ ref: 'VerificationEmail' }),
)

export type VerificationEmail = v.InferOutput<typeof VerificationEmailSchema>

export const VerificationSmsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      sms: v.string(),
      type: v.literal('sms'),
      verified: v.boolean(),
      verifiedAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      verifiedBy: v.string(),
    }),
  ),
  v.metadata({ ref: 'VerificationSms' }),
)

export type VerificationSms = v.InferOutput<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([VerificationEmailSchema, VerificationSmsSchema])) }),
  v.metadata({ ref: 'GetAllVerificationsResponse' }),
)

export type GetAllVerificationsResponse = v.InferOutput<typeof GetAllVerificationsResponseSchema>

export const WorkflowSchema = v.pipe(
  v.object({
    action: v.string(),
    active: v.optional(v.boolean()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    id: v.string(),
    input: v.string(),
    name: v.string(),
    owner: v.string(),
    trigger: v.string(),
  }),
  v.metadata({ ref: 'Workflow' }),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([WorkflowSchema])) }),
  v.metadata({ ref: 'GetAllWorkflowsResponse' }),
)

export type GetAllWorkflowsResponse = v.InferOutput<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.string(),
    id: v.string(),
    owner: v.string(),
  }),
  v.metadata({ ref: 'Workspace' }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = v.pipe(
  v.object({ list: v.array(v.union([WorkspaceSchema])) }),
  v.metadata({ ref: 'GetAllWorkspacesResponse' }),
)

export type GetAllWorkspacesResponse = v.InferOutput<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = v.pipe(
  v.object({ key: v.string(), value: v.string() }),
  v.metadata({ ref: 'KeyValuePair' }),
)

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const SendRequestSchema = v.pipe(
  v.object({
    from: v.string(),
    html: v.optional(v.string()),
    subject: v.string(),
    text: v.optional(v.string()),
    to: v.string(),
  }),
  v.metadata({ ref: 'SendRequest' }),
)

export type SendRequest = v.InferOutput<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = v.pipe(
  v.partial(v.object({ id: v.string(), pairs: v.array(v.union([KeyValuePairSchema])) })),
  v.metadata({ ref: 'SetWorkflowRequest' }),
)

export type SetWorkflowRequest = v.InferOutput<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = v.pipe(
  v.object({ name: v.string(), read: v.boolean(), write: v.boolean() }),
  v.metadata({ ref: 'UpdateKeyRequest' }),
)

export type UpdateKeyRequest = v.InferOutput<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = v.pipe(
  v.object({ displayName: v.string() }),
  v.metadata({ ref: 'UpdateUserRequest' }),
)

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const UserSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    displayName: v.string(),
    email: v.string(),
    id: v.string(),
    photoURL: v.optional(v.string()),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const VerifyEmailRequestSchema = v.pipe(
  v.object({ code: v.string(), email: v.string() }),
  v.metadata({ ref: 'VerifyEmailRequest' }),
)

export type VerifyEmailRequest = v.InferOutput<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = v.pipe(
  v.object({ code: v.string(), sms: v.string() }),
  v.metadata({ ref: 'VerifySmsRequest' }),
)

export type VerifySmsRequest = v.InferOutput<typeof VerifySmsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
