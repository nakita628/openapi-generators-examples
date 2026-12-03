import { Type, type Static } from 'typebox'

export const ActionCombineSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    id: Type.String(),
    list: Type.Optional(Type.Array(Type.String())),
    name: Type.String(),
    owner: Type.String(),
    output: Type.Unknown(),
    config: Type.Unknown(),
  },
  { ref: 'ActionCombine' },
)

export type ActionCombine = Static<typeof ActionCombineSchema>

export const ActionSendSchema = Type.Object(
  {
    config: Type.Object({
      html: Type.Optional(Type.String()),
      subject: Type.String(),
      text: Type.Optional(Type.String()),
      type: Type.String(),
    }),
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    id: Type.String(),
    name: Type.String(),
    output: Type.String(),
    owner: Type.String(),
  },
  { ref: 'ActionSend' },
)

export type ActionSend = Static<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = Type.Object(
  {
    config: Type.Object({
      alias: Type.Optional(Type.String()),
      type: Type.Optional(Type.Literal('alias')),
    }),
    name: Type.String(),
    type: Type.Literal('mailscript-email'),
  },
  { ref: 'AddActionAliasRequest' },
)

export type AddActionAliasRequest = Static<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = Type.Object(
  { list: Type.Array(Type.String()), name: Type.String() },
  { ref: 'AddActionCombineRequest' },
)

export type AddActionCombineRequest = Static<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = Type.Object(
  {
    config: Type.Object({ body: Type.String(), daemon: Type.Optional(Type.String()) }),
    name: Type.String(),
    type: Type.Literal('daemon'),
  },
  { ref: 'AddActionDaemonRequest' },
)

export type AddActionDaemonRequest = Static<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = Type.Object(
  {
    config: Type.Object({
      forward: Type.String(),
      from: Type.String(),
      key: Type.String(),
      type: Type.Literal('forward'),
    }),
    name: Type.String(),
    type: Type.Literal('mailscript-email'),
  },
  { ref: 'AddActionForwardRequest' },
)

export type AddActionForwardRequest = Static<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = Type.Object(
  {
    config: Type.Object({
      from: Type.String(),
      html: Type.Optional(Type.String()),
      key: Type.String(),
      text: Type.Optional(Type.String()),
      type: Type.Literal('replyAll'),
    }),
    name: Type.String(),
    type: Type.Literal('mailscript-email'),
  },
  { ref: 'AddActionReplyAllRequest' },
)

export type AddActionReplyAllRequest = Static<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = Type.Object(
  {
    config: Type.Object({
      from: Type.String(),
      html: Type.Optional(Type.String()),
      key: Type.String(),
      text: Type.Optional(Type.String()),
      type: Type.Literal('reply'),
    }),
    name: Type.String(),
    type: Type.Literal('mailscript-email'),
  },
  { ref: 'AddActionReplyRequest' },
)

export type AddActionReplyRequest = Static<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = Type.Object(
  { id: Type.String() },
  { ref: 'AddActionResponse' },
)

export type AddActionResponse = Static<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = Type.Object(
  {
    config: Type.Object({
      from: Type.String(),
      html: Type.Optional(Type.String()),
      key: Type.String(),
      subject: Type.String(),
      text: Type.Optional(Type.String()),
      to: Type.Optional(Type.String()),
      type: Type.Optional(Type.Literal('send')),
      send: Type.Unknown(),
    }),
    name: Type.String(),
    type: Type.Literal('mailscript-email'),
  },
  { ref: 'AddActionSendRequest' },
)

export type AddActionSendRequest = Static<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = Type.Object(
  {
    config: Type.Object({ number: Type.String(), text: Type.String() }),
    name: Type.String(),
    type: Type.Literal('sms'),
  },
  { ref: 'AddActionSmsRequest' },
)

export type AddActionSmsRequest = Static<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = Type.Object(
  {
    config: Type.Object({
      body: Type.String(),
      opts: Type.Object({
        headers: Type.Object({}),
        method: Type.Union([Type.Literal('POST'), Type.Literal('GET'), Type.Literal('DELETE')]),
      }),
      url: Type.String(),
    }),
    name: Type.String(),
    type: Type.Literal('webhook'),
  },
  { ref: 'AddActionWebhookRequest' },
)

export type AddActionWebhookRequest = Static<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = Type.Object(
  { address: Type.String() },
  { ref: 'AddAddressRequest' },
)

export type AddAddressRequest = Static<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = Type.Object(
  { domain: Type.String() },
  { ref: 'AddDomainRequest' },
)

export type AddDomainRequest = Static<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = Type.Object(
  { email: Type.String(), type: Type.Literal('email') },
  { ref: 'AddEmailVerificationRequest' },
)

export type AddEmailVerificationRequest = Static<typeof AddEmailVerificationRequestSchema>

export const AddKeyRequestSchema = Type.Object(
  { name: Type.String(), read: Type.Boolean(), write: Type.Boolean() },
  { ref: 'AddKeyRequest' },
)

export type AddKeyRequest = Static<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = Type.Object(
  { id: Type.Optional(Type.String()) },
  { ref: 'AddKeyResponse' },
)

export type AddKeyResponse = Static<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = Type.Object(
  { sms: Type.String(), type: Type.Literal('sms') },
  { ref: 'AddSmsVerificationRequest' },
)

export type AddSmsVerificationRequest = Static<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = Type.Object(
  {
    domain: Type.Optional(Type.String()),
    from: Type.Optional(Type.String()),
    hasAttachments: Type.Optional(Type.Boolean()),
    hasTheWords: Type.Optional(Type.String()),
    sentTo: Type.Optional(Type.String()),
    subjectContains: Type.Optional(Type.String()),
  },
  { ref: 'Criteria', minProperties: 1 },
)

export type Criteria = Static<typeof CriteriaSchema>

export const CriteriaOperandSchema = Type.Object(
  { and: Type.Optional(Type.Array(Type.String())), or: Type.Optional(Type.Array(Type.String())) },
  { ref: 'CriteriaOperand', minProperties: 1 },
)

export type CriteriaOperand = Static<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = Type.Object(
  { criteria: Type.Union([CriteriaSchema, CriteriaOperandSchema]), name: Type.String() },
  { ref: 'AddTriggerRequest' },
)

export type AddTriggerRequest = Static<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = Type.Object(
  { id: Type.String() },
  { ref: 'AddTriggerResponse' },
)

export type AddTriggerResponse = Static<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = Type.Object(
  { id: Type.String() },
  { ref: 'AddVerificationResponse' },
)

export type AddVerificationResponse = Static<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = Type.Object(
  {
    action: Type.String(),
    active: Type.Optional(Type.Boolean()),
    input: Type.String(),
    name: Type.String(),
    trigger: Type.Optional(Type.String()),
  },
  { ref: 'AddWorkflowRequest' },
)

export type AddWorkflowRequest = Static<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = Type.Object(
  { workspace: Type.String() },
  { ref: 'AddWorkspaceRequest' },
)

export type AddWorkspaceRequest = Static<typeof AddWorkspaceRequestSchema>

export const AddressSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    displayName: Type.Optional(Type.String()),
    id: Type.String(),
    owner: Type.String(),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const CheckDomainVerifySchema = Type.Object(
  { domain: Type.String(), success: Type.Boolean() },
  { ref: 'CheckDomainVerify' },
)

export type CheckDomainVerify = Static<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = Type.Object(
  {
    domain: Type.String(),
    records: Type.Array(
      Type.Object({ name: Type.String(), type: Type.String(), value: Type.String() }),
    ),
  },
  { ref: 'DomainResponse' },
)

export type DomainResponse = Static<typeof DomainResponseSchema>

export const ErrorResponseSchema = Type.Object({ error: Type.String() }, { ref: 'ErrorResponse' })

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([ActionSendSchema, ActionCombineSchema])) },
  { ref: 'GetAllActionsResponse' },
)

export type GetAllActionsResponse = Static<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([AddressSchema])) },
  { ref: 'GetAllAddressesResponse' },
)

export type GetAllAddressesResponse = Static<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = Type.Object(
  { id: Type.Optional(Type.Array(Type.String())), list: Type.Unknown() },
  { ref: 'GetAllDomainsResponse' },
)

export type GetAllDomainsResponse = Static<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = Type.Object(
  {
    address: Type.String(),
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    id: Type.String(),
    name: Type.String(),
    owner: Type.String(),
    type: Type.Literal('mailescript-email'),
  },
  { ref: 'MailscriptEmailInput' },
)

export type MailscriptEmailInput = Static<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([MailscriptEmailInputSchema])) },
  { ref: 'GetAllInputsResponse' },
)

export type GetAllInputsResponse = Static<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    id: Type.String(),
    type: Type.Literal('google'),
  },
  { ref: 'Integration' },
)

export type Integration = Static<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([IntegrationSchema])) },
  { ref: 'GetAllIntegrationsResponse' },
)

export type GetAllIntegrationsResponse = Static<typeof GetAllIntegrationsResponseSchema>

export const KeySchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    id: Type.String(),
    name: Type.String(),
    read: Type.Boolean(),
    write: Type.Boolean(),
  },
  { ref: 'Key' },
)

export type Key = Static<typeof KeySchema>

export const GetAllKeysResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([KeySchema])) },
  { ref: 'GetAllKeysResponse' },
)

export type GetAllKeysResponse = Static<typeof GetAllKeysResponseSchema>

export const TriggerSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    criteria: CriteriaSchema,
    displayName: Type.Optional(Type.String()),
    id: Type.String(),
    name: Type.String(),
    owner: Type.String(),
  },
  { ref: 'Trigger' },
)

export type Trigger = Static<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([TriggerSchema])) },
  { ref: 'GetAllTriggersResponse' },
)

export type GetAllTriggersResponse = Static<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('email')),
    verified: Type.Optional(Type.Boolean()),
    verifiedAt: Type.Optional(Type.String({ format: 'date-time' })),
    verifiedBy: Type.Optional(Type.String()),
  },
  { ref: 'VerificationEmail' },
)

export type VerificationEmail = Static<typeof VerificationEmailSchema>

export const VerificationSmsSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    sms: Type.Optional(Type.String()),
    type: Type.Optional(Type.Literal('sms')),
    verified: Type.Optional(Type.Boolean()),
    verifiedAt: Type.Optional(Type.String({ format: 'date-time' })),
    verifiedBy: Type.Optional(Type.String()),
  },
  { ref: 'VerificationSms' },
)

export type VerificationSms = Static<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([VerificationEmailSchema, VerificationSmsSchema])) },
  { ref: 'GetAllVerificationsResponse' },
)

export type GetAllVerificationsResponse = Static<typeof GetAllVerificationsResponseSchema>

export const WorkflowSchema = Type.Object(
  {
    action: Type.String(),
    active: Type.Optional(Type.Boolean()),
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    id: Type.String(),
    input: Type.String(),
    name: Type.String(),
    owner: Type.String(),
    trigger: Type.String(),
  },
  { ref: 'Workflow' },
)

export type Workflow = Static<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([WorkflowSchema])) },
  { ref: 'GetAllWorkflowsResponse' },
)

export type GetAllWorkflowsResponse = Static<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    createdBy: Type.String(),
    id: Type.String(),
    owner: Type.String(),
  },
  { ref: 'Workspace' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = Type.Object(
  { list: Type.Array(Type.Union([WorkspaceSchema])) },
  { ref: 'GetAllWorkspacesResponse' },
)

export type GetAllWorkspacesResponse = Static<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = Type.Object(
  { key: Type.String(), value: Type.String() },
  { ref: 'KeyValuePair' },
)

export type KeyValuePair = Static<typeof KeyValuePairSchema>

export const SendRequestSchema = Type.Object(
  {
    from: Type.String(),
    html: Type.Optional(Type.String()),
    subject: Type.String(),
    text: Type.Optional(Type.String()),
    to: Type.String(),
  },
  { ref: 'SendRequest' },
)

export type SendRequest = Static<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    pairs: Type.Optional(Type.Array(Type.Union([KeyValuePairSchema]))),
  },
  { ref: 'SetWorkflowRequest' },
)

export type SetWorkflowRequest = Static<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = Type.Object(
  { name: Type.String(), read: Type.Boolean(), write: Type.Boolean() },
  { ref: 'UpdateKeyRequest' },
)

export type UpdateKeyRequest = Static<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = Type.Object(
  { displayName: Type.String() },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

export const UserSchema = Type.Object(
  {
    createdAt: Type.String({ format: 'date-time' }),
    displayName: Type.String(),
    email: Type.String(),
    id: Type.String(),
    photoURL: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const VerifyEmailRequestSchema = Type.Object(
  { code: Type.String(), email: Type.String() },
  { ref: 'VerifyEmailRequest' },
)

export type VerifyEmailRequest = Static<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = Type.Object(
  { code: Type.String(), sms: Type.String() },
  { ref: 'VerifySmsRequest' },
)

export type VerifySmsRequest = Static<typeof VerifySmsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
