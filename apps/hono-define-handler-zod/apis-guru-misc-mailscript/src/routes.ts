import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionCombineSchema = z
  .looseObject({
    createdAt: z.iso.datetime({ offset: true }),
    createdBy: z.string(),
    id: z.string(),
    list: z.array(z.string()).exactOptional(),
    name: z.string(),
    owner: z.string(),
  })
  .refine((val) => ['output', 'config'].every((key) => key in val))

export type ActionCombine = z.infer<typeof ActionCombineSchema>

export const ActionSendSchema = z.object({
  config: z.object({
    html: z.string().exactOptional(),
    subject: z.string(),
    text: z.string().exactOptional(),
    type: z.string(),
  }),
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  name: z.string(),
  output: z.string(),
  owner: z.string(),
})

export type ActionSend = z.infer<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = z.object({
  config: z.object({ alias: z.string().exactOptional(), type: z.literal('alias').exactOptional() }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionAliasRequest = z.infer<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = z.object({
  list: z.array(z.string()),
  name: z.string(),
})

export type AddActionCombineRequest = z.infer<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = z.object({
  config: z.object({ body: z.string(), daemon: z.string().exactOptional() }),
  name: z.string(),
  type: z.literal('daemon'),
})

export type AddActionDaemonRequest = z.infer<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = z.object({
  config: z.object({
    forward: z.string(),
    from: z.string(),
    key: z.string(),
    type: z.literal('forward'),
  }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionForwardRequest = z.infer<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = z.object({
  config: z.object({
    from: z.string(),
    html: z.string().exactOptional(),
    key: z.string(),
    text: z.string().exactOptional(),
    type: z.literal('replyAll'),
  }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionReplyAllRequest = z.infer<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = z.object({
  config: z.object({
    from: z.string(),
    html: z.string().exactOptional(),
    key: z.string(),
    text: z.string().exactOptional(),
    type: z.literal('reply'),
  }),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionReplyRequest = z.infer<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = z.object({ id: z.string() })

export type AddActionResponse = z.infer<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = z.object({
  config: z
    .looseObject({
      from: z.string(),
      html: z.string().exactOptional(),
      key: z.string(),
      subject: z.string(),
      text: z.string().exactOptional(),
      to: z.string().exactOptional(),
      type: z.literal('send').exactOptional(),
    })
    .refine((val) => ['send'].every((key) => key in val)),
  name: z.string(),
  type: z.literal('mailscript-email'),
})

export type AddActionSendRequest = z.infer<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = z.object({
  config: z.object({ number: z.string(), text: z.string() }),
  name: z.string(),
  type: z.literal('sms'),
})

export type AddActionSmsRequest = z.infer<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = z.object({
  config: z.object({
    body: z.string(),
    opts: z.object({ headers: z.object({}), method: z.enum(['POST', 'GET', 'DELETE']) }),
    url: z.string(),
  }),
  name: z.string(),
  type: z.literal('webhook'),
})

export type AddActionWebhookRequest = z.infer<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = z.object({ address: z.string() })

export type AddAddressRequest = z.infer<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = z.object({ domain: z.string() })

export type AddDomainRequest = z.infer<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = z.object({
  email: z.string(),
  type: z.literal('email'),
})

export type AddEmailVerificationRequest = z.infer<typeof AddEmailVerificationRequestSchema>

export const AddKeyRequestSchema = z.object({
  name: z.string(),
  read: z.boolean(),
  write: z.boolean(),
})

export type AddKeyRequest = z.infer<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = z.object({ id: z.string().exactOptional() })

export type AddKeyResponse = z.infer<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = z.object({ sms: z.string(), type: z.literal('sms') })

export type AddSmsVerificationRequest = z.infer<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = z
  .looseObject({
    domain: z.string().exactOptional(),
    from: z.string().exactOptional(),
    hasAttachments: z.boolean().exactOptional(),
    hasTheWords: z.string().exactOptional(),
    sentTo: z.string().exactOptional(),
    subjectContains: z.string().exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type Criteria = z.infer<typeof CriteriaSchema>

export const CriteriaOperandSchema = z
  .looseObject({
    and: z.array(z.string()).exactOptional(),
    or: z.array(z.string()).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type CriteriaOperand = z.infer<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = z.object({
  criteria: z.xor([CriteriaSchema, CriteriaOperandSchema]),
  name: z.string(),
})

export type AddTriggerRequest = z.infer<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = z.object({ id: z.string() })

export type AddTriggerResponse = z.infer<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = z.object({ id: z.string() })

export type AddVerificationResponse = z.infer<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = z.object({
  action: z.string(),
  active: z.boolean().exactOptional(),
  input: z.string(),
  name: z.string(),
  trigger: z.string().exactOptional(),
})

export type AddWorkflowRequest = z.infer<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = z.object({ workspace: z.string() })

export type AddWorkspaceRequest = z.infer<typeof AddWorkspaceRequestSchema>

export const AddressSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  displayName: z.string().exactOptional(),
  id: z.string(),
  owner: z.string(),
})

export type Address = z.infer<typeof AddressSchema>

export const CheckDomainVerifySchema = z.object({ domain: z.string(), success: z.boolean() })

export type CheckDomainVerify = z.infer<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = z.object({
  domain: z.string(),
  records: z.array(z.object({ name: z.string(), type: z.string(), value: z.string() })),
})

export type DomainResponse = z.infer<typeof DomainResponseSchema>

export const ErrorResponseSchema = z.object({ error: z.string() })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = z.object({
  list: z.array(z.xor([ActionSendSchema, ActionCombineSchema])),
})

export type GetAllActionsResponse = z.infer<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = z.object({ list: z.array(z.xor([AddressSchema])) })

export type GetAllAddressesResponse = z.infer<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = z
  .looseObject({ id: z.array(z.string()).exactOptional() })
  .refine((val) => ['list'].every((key) => key in val))

export type GetAllDomainsResponse = z.infer<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = z.object({
  address: z.string(),
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  name: z.string(),
  owner: z.string(),
  type: z.literal('mailescript-email'),
})

export type MailscriptEmailInput = z.infer<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = z.object({
  list: z.array(z.xor([MailscriptEmailInputSchema])),
})

export type GetAllInputsResponse = z.infer<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  id: z.string(),
  type: z.literal('google'),
})

export type Integration = z.infer<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = z.object({
  list: z.array(z.xor([IntegrationSchema])),
})

export type GetAllIntegrationsResponse = z.infer<typeof GetAllIntegrationsResponseSchema>

export const KeySchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  name: z.string(),
  read: z.boolean(),
  write: z.boolean(),
})

export type Key = z.infer<typeof KeySchema>

export const GetAllKeysResponseSchema = z.object({ list: z.array(z.xor([KeySchema])) })

export type GetAllKeysResponse = z.infer<typeof GetAllKeysResponseSchema>

export const TriggerSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  criteria: CriteriaSchema,
  displayName: z.string().exactOptional(),
  id: z.string(),
  name: z.string(),
  owner: z.string(),
})

export type Trigger = z.infer<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = z.object({ list: z.array(z.xor([TriggerSchema])) })

export type GetAllTriggersResponse = z.infer<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = z.object({
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  type: z.literal('email').exactOptional(),
  verified: z.boolean().exactOptional(),
  verifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  verifiedBy: z.string().exactOptional(),
})

export type VerificationEmail = z.infer<typeof VerificationEmailSchema>

export const VerificationSmsSchema = z.object({
  id: z.string().exactOptional(),
  sms: z.string().exactOptional(),
  type: z.literal('sms').exactOptional(),
  verified: z.boolean().exactOptional(),
  verifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  verifiedBy: z.string().exactOptional(),
})

export type VerificationSms = z.infer<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = z.object({
  list: z.array(z.xor([VerificationEmailSchema, VerificationSmsSchema])),
})

export type GetAllVerificationsResponse = z.infer<typeof GetAllVerificationsResponseSchema>

export const WorkflowSchema = z.object({
  action: z.string(),
  active: z.boolean().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  input: z.string(),
  name: z.string(),
  owner: z.string(),
  trigger: z.string(),
})

export type Workflow = z.infer<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = z.object({ list: z.array(z.xor([WorkflowSchema])) })

export type GetAllWorkflowsResponse = z.infer<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  createdBy: z.string(),
  id: z.string(),
  owner: z.string(),
})

export type Workspace = z.infer<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = z.object({ list: z.array(z.xor([WorkspaceSchema])) })

export type GetAllWorkspacesResponse = z.infer<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = z.object({ key: z.string(), value: z.string() })

export type KeyValuePair = z.infer<typeof KeyValuePairSchema>

export const SendRequestSchema = z.object({
  from: z.string(),
  html: z.string().exactOptional(),
  subject: z.string(),
  text: z.string().exactOptional(),
  to: z.string(),
})

export type SendRequest = z.infer<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = z.object({
  id: z.string().exactOptional(),
  pairs: z.array(z.xor([KeyValuePairSchema])).exactOptional(),
})

export type SetWorkflowRequest = z.infer<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = z.object({
  name: z.string(),
  read: z.boolean(),
  write: z.boolean(),
})

export type UpdateKeyRequest = z.infer<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = z.object({ displayName: z.string() })

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

export const UserSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }),
  displayName: z.string(),
  email: z.string(),
  id: z.string(),
  photoURL: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const VerifyEmailRequestSchema = z.object({ code: z.string(), email: z.string() })

export type VerifyEmailRequest = z.infer<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = z.object({ code: z.string(), sms: z.string() })

export type VerifySmsRequest = z.infer<typeof VerifySmsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActionsHandler = defineHandler({ response: GetAllActionsResponseSchema })

export const postActionsHandler = defineHandler({
  json: z.xor([
    AddActionCombineRequestSchema,
    AddActionSmsRequestSchema,
    AddActionWebhookRequestSchema,
    AddActionDaemonRequestSchema,
    AddActionSendRequestSchema,
    AddActionForwardRequestSchema,
    AddActionForwardRequestSchema,
    AddActionReplyRequestSchema,
    AddActionReplyAllRequestSchema,
    AddActionAliasRequestSchema,
  ]),
  response: AddActionResponseSchema,
})

export const putActionsActionHandler = defineHandler({
  param: z.object({ action: z.string() }),
  json: z.xor([
    AddActionCombineRequestSchema,
    AddActionSmsRequestSchema,
    AddActionWebhookRequestSchema,
    AddActionDaemonRequestSchema,
    AddActionSendRequestSchema,
    AddActionForwardRequestSchema,
    AddActionForwardRequestSchema,
    AddActionReplyRequestSchema,
    AddActionReplyAllRequestSchema,
    AddActionAliasRequestSchema,
  ]),
  response: KeySchema,
})

export const deleteActionsActionHandler = defineHandler({ param: z.object({ action: z.string() }) })

export const getAddressesHandler = defineHandler({ response: GetAllAddressesResponseSchema })

export const postAddressesHandler = defineHandler({ json: AddAddressRequestSchema })

export const deleteAddressesAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
})

export const getAddressesAddressKeysHandler = defineHandler({
  param: z.object({ address: z.string() }),
  response: GetAllKeysResponseSchema,
})

export const postAddressesAddressKeysHandler = defineHandler({
  param: z.object({ address: z.string() }),
  json: AddKeyRequestSchema,
  response: AddKeyResponseSchema,
})

export const getAddressesAddressKeysKeyHandler = defineHandler({
  param: z.object({ address: z.string(), key: z.string() }),
  response: KeySchema,
})

export const putAddressesAddressKeysKeyHandler = defineHandler({
  param: z.object({ address: z.string(), key: z.string() }),
  json: UpdateKeyRequestSchema,
  response: KeySchema,
})

export const deleteAddressesAddressKeysKeyHandler = defineHandler({
  param: z.object({ address: z.string(), key: z.string() }),
})

export const getDaemonsDaemonTokenHandler = defineHandler({
  param: z.object({ daemon: z.string() }),
  response: z.object({ token: z.string() }),
})

export const getDomainsHandler = defineHandler({ response: GetAllDomainsResponseSchema })

export const postDomainsHandler = defineHandler({
  json: AddDomainRequestSchema,
  response: DomainResponseSchema,
})

export const getDomainsVerifyDomainHandler = defineHandler({
  param: z.object({ domain: z.string() }),
  response: DomainResponseSchema,
})

export const postDomainsVerifyDomainHandler = defineHandler({
  param: z.object({ domain: z.string() }),
  response: CheckDomainVerifySchema,
})

export const deleteDomainsDomainHandler = defineHandler({ param: z.object({ domain: z.string() }) })

export const getInputsHandler = defineHandler({
  query: z.object({ name: z.string().exactOptional() }),
  response: GetAllInputsResponseSchema,
})

export const getIntegrationsHandler = defineHandler({ response: GetAllIntegrationsResponseSchema })

export const deleteIntegrationsIntegrationHandler = defineHandler({
  param: z.object({ integration: z.string() }),
})

export const postSendHandler = defineHandler({ json: SendRequestSchema })

export const getTriggersHandler = defineHandler({ response: GetAllTriggersResponseSchema })

export const postTriggersHandler = defineHandler({
  json: AddTriggerRequestSchema,
  response: AddTriggerResponseSchema,
})

export const putTriggersTriggerHandler = defineHandler({
  param: z.object({ trigger: z.string() }),
  json: AddTriggerRequestSchema,
})

export const deleteTriggersTriggerHandler = defineHandler({
  param: z.object({ trigger: z.string() }),
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const putUserHandler = defineHandler({ json: UpdateUserRequestSchema })

export const getVerificationsHandler = defineHandler({
  response: GetAllVerificationsResponseSchema,
})

export const postVerificationsHandler = defineHandler({
  json: z.xor([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
  response: AddVerificationResponseSchema,
})

export const postVerificationsVerificationVerifyHandler = defineHandler({
  param: z.object({ verification: z.string() }),
  json: z.xor([VerifyEmailRequestSchema, VerifySmsRequestSchema]),
})

export const getWorkflowsHandler = defineHandler({ response: GetAllWorkflowsResponseSchema })

export const postWorkflowsHandler = defineHandler({ json: AddWorkflowRequestSchema })

export const postWorkflowsSetHandler = defineHandler({ json: SetWorkflowRequestSchema })

export const putWorkflowsWorkflowHandler = defineHandler({
  param: z.object({ workflow: z.string() }),
  json: AddWorkflowRequestSchema,
})

export const deleteWorkflowsWorkflowHandler = defineHandler({
  param: z.object({ workflow: z.string() }),
})

export const getWorkspacesHandler = defineHandler({ response: GetAllWorkspacesResponseSchema })

export const postWorkspacesHandler = defineHandler({ json: AddWorkspaceRequestSchema })
