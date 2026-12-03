import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionCombineSchema = v.pipe(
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
)

export type ActionCombine = v.InferOutput<typeof ActionCombineSchema>

export const ActionSendSchema = v.object({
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
})

export type ActionSend = v.InferOutput<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = v.object({
  config: v.partial(v.object({ alias: v.string(), type: v.literal('alias') })),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionAliasRequest = v.InferOutput<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = v.object({
  list: v.array(v.string()),
  name: v.string(),
})

export type AddActionCombineRequest = v.InferOutput<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = v.object({
  config: v.object({ body: v.string(), daemon: v.optional(v.string()) }),
  name: v.string(),
  type: v.literal('daemon'),
})

export type AddActionDaemonRequest = v.InferOutput<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = v.object({
  config: v.object({
    forward: v.string(),
    from: v.string(),
    key: v.string(),
    type: v.literal('forward'),
  }),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionForwardRequest = v.InferOutput<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = v.object({
  config: v.object({
    from: v.string(),
    html: v.optional(v.string()),
    key: v.string(),
    text: v.optional(v.string()),
    type: v.literal('replyAll'),
  }),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionReplyAllRequest = v.InferOutput<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = v.object({
  config: v.object({
    from: v.string(),
    html: v.optional(v.string()),
    key: v.string(),
    text: v.optional(v.string()),
    type: v.literal('reply'),
  }),
  name: v.string(),
  type: v.literal('mailscript-email'),
})

export type AddActionReplyRequest = v.InferOutput<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = v.object({ id: v.string() })

export type AddActionResponse = v.InferOutput<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = v.object({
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
})

export type AddActionSendRequest = v.InferOutput<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = v.object({
  config: v.object({ number: v.string(), text: v.string() }),
  name: v.string(),
  type: v.literal('sms'),
})

export type AddActionSmsRequest = v.InferOutput<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = v.object({
  config: v.object({
    body: v.string(),
    opts: v.object({ headers: v.object({}), method: v.picklist(['POST', 'GET', 'DELETE']) }),
    url: v.string(),
  }),
  name: v.string(),
  type: v.literal('webhook'),
})

export type AddActionWebhookRequest = v.InferOutput<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = v.object({ address: v.string() })

export type AddAddressRequest = v.InferOutput<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = v.object({ domain: v.string() })

export type AddDomainRequest = v.InferOutput<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = v.object({
  email: v.string(),
  type: v.literal('email'),
})

export type AddEmailVerificationRequest = v.InferOutput<typeof AddEmailVerificationRequestSchema>

export const AddKeyRequestSchema = v.object({
  name: v.string(),
  read: v.boolean(),
  write: v.boolean(),
})

export type AddKeyRequest = v.InferOutput<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = v.partial(v.object({ id: v.string() }))

export type AddKeyResponse = v.InferOutput<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = v.object({ sms: v.string(), type: v.literal('sms') })

export type AddSmsVerificationRequest = v.InferOutput<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = v.pipe(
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
)

export type Criteria = v.InferOutput<typeof CriteriaSchema>

export const CriteriaOperandSchema = v.pipe(
  v.partial(v.looseObject({ and: v.array(v.string()), or: v.array(v.string()) })),
  v.check((input) => Object.keys(input).length >= 1),
)

export type CriteriaOperand = v.InferOutput<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = v.object({
  criteria: v.union([CriteriaSchema, CriteriaOperandSchema]),
  name: v.string(),
})

export type AddTriggerRequest = v.InferOutput<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = v.object({ id: v.string() })

export type AddTriggerResponse = v.InferOutput<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = v.object({ id: v.string() })

export type AddVerificationResponse = v.InferOutput<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = v.object({
  action: v.string(),
  active: v.optional(v.boolean()),
  input: v.string(),
  name: v.string(),
  trigger: v.optional(v.string()),
})

export type AddWorkflowRequest = v.InferOutput<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = v.object({ workspace: v.string() })

export type AddWorkspaceRequest = v.InferOutput<typeof AddWorkspaceRequestSchema>

export const AddressSchema = v.object({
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
})

export type Address = v.InferOutput<typeof AddressSchema>

export const CheckDomainVerifySchema = v.object({ domain: v.string(), success: v.boolean() })

export type CheckDomainVerify = v.InferOutput<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = v.object({
  domain: v.string(),
  records: v.array(v.object({ name: v.string(), type: v.string(), value: v.string() })),
})

export type DomainResponse = v.InferOutput<typeof DomainResponseSchema>

export const ErrorResponseSchema = v.object({ error: v.string() })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = v.object({
  list: v.array(v.union([ActionSendSchema, ActionCombineSchema])),
})

export type GetAllActionsResponse = v.InferOutput<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = v.object({ list: v.array(v.union([AddressSchema])) })

export type GetAllAddressesResponse = v.InferOutput<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = v.pipe(
  v.looseObject({ id: v.optional(v.array(v.string())) }),
  v.check((input) => ['list'].every((key) => key in input)),
)

export type GetAllDomainsResponse = v.InferOutput<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = v.object({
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
})

export type MailscriptEmailInput = v.InferOutput<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = v.object({
  list: v.array(v.union([MailscriptEmailInputSchema])),
})

export type GetAllInputsResponse = v.InferOutput<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.string(),
  type: v.literal('google'),
})

export type Integration = v.InferOutput<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = v.object({
  list: v.array(v.union([IntegrationSchema])),
})

export type GetAllIntegrationsResponse = v.InferOutput<typeof GetAllIntegrationsResponseSchema>

export const KeySchema = v.object({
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
})

export type Key = v.InferOutput<typeof KeySchema>

export const GetAllKeysResponseSchema = v.object({ list: v.array(v.union([KeySchema])) })

export type GetAllKeysResponse = v.InferOutput<typeof GetAllKeysResponseSchema>

export const TriggerSchema = v.object({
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
})

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = v.object({ list: v.array(v.union([TriggerSchema])) })

export type GetAllTriggersResponse = v.InferOutput<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = v.partial(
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
)

export type VerificationEmail = v.InferOutput<typeof VerificationEmailSchema>

export const VerificationSmsSchema = v.partial(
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
)

export type VerificationSms = v.InferOutput<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = v.object({
  list: v.array(v.union([VerificationEmailSchema, VerificationSmsSchema])),
})

export type GetAllVerificationsResponse = v.InferOutput<typeof GetAllVerificationsResponseSchema>

export const WorkflowSchema = v.object({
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
})

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = v.object({ list: v.array(v.union([WorkflowSchema])) })

export type GetAllWorkflowsResponse = v.InferOutput<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = v.object({
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: v.string(),
  id: v.string(),
  owner: v.string(),
})

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = v.object({
  list: v.array(v.union([WorkspaceSchema])),
})

export type GetAllWorkspacesResponse = v.InferOutput<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = v.object({ key: v.string(), value: v.string() })

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const SendRequestSchema = v.object({
  from: v.string(),
  html: v.optional(v.string()),
  subject: v.string(),
  text: v.optional(v.string()),
  to: v.string(),
})

export type SendRequest = v.InferOutput<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = v.partial(
  v.object({ id: v.string(), pairs: v.array(v.union([KeyValuePairSchema])) }),
)

export type SetWorkflowRequest = v.InferOutput<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = v.object({
  name: v.string(),
  read: v.boolean(),
  write: v.boolean(),
})

export type UpdateKeyRequest = v.InferOutput<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = v.object({ displayName: v.string() })

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

export const UserSchema = v.object({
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
})

export type User = v.InferOutput<typeof UserSchema>

export const VerifyEmailRequestSchema = v.object({ code: v.string(), email: v.string() })

export type VerifyEmailRequest = v.InferOutput<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = v.object({ code: v.string(), sms: v.string() })

export type VerifySmsRequest = v.InferOutput<typeof VerifySmsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActionsHandler = defineHandler({ response: GetAllActionsResponseSchema })

export const postActionsHandler = defineHandler({
  json: v.union([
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
  param: v.object({ action: v.string() }),
  json: v.union([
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

export const deleteActionsActionHandler = defineHandler({ param: v.object({ action: v.string() }) })

export const getAddressesHandler = defineHandler({ response: GetAllAddressesResponseSchema })

export const postAddressesHandler = defineHandler({ json: AddAddressRequestSchema })

export const deleteAddressesAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
})

export const getAddressesAddressKeysHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: GetAllKeysResponseSchema,
})

export const postAddressesAddressKeysHandler = defineHandler({
  param: v.object({ address: v.string() }),
  json: AddKeyRequestSchema,
  response: AddKeyResponseSchema,
})

export const getAddressesAddressKeysKeyHandler = defineHandler({
  param: v.object({ address: v.string(), key: v.string() }),
  response: KeySchema,
})

export const putAddressesAddressKeysKeyHandler = defineHandler({
  param: v.object({ address: v.string(), key: v.string() }),
  json: UpdateKeyRequestSchema,
  response: KeySchema,
})

export const deleteAddressesAddressKeysKeyHandler = defineHandler({
  param: v.object({ address: v.string(), key: v.string() }),
})

export const getDaemonsDaemonTokenHandler = defineHandler({
  param: v.object({ daemon: v.string() }),
  response: v.object({ token: v.string() }),
})

export const getDomainsHandler = defineHandler({ response: GetAllDomainsResponseSchema })

export const postDomainsHandler = defineHandler({
  json: AddDomainRequestSchema,
  response: DomainResponseSchema,
})

export const getDomainsVerifyDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  response: DomainResponseSchema,
})

export const postDomainsVerifyDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  response: CheckDomainVerifySchema,
})

export const deleteDomainsDomainHandler = defineHandler({ param: v.object({ domain: v.string() }) })

export const getInputsHandler = defineHandler({
  query: v.partial(v.object({ name: v.string() })),
  response: GetAllInputsResponseSchema,
})

export const getIntegrationsHandler = defineHandler({ response: GetAllIntegrationsResponseSchema })

export const deleteIntegrationsIntegrationHandler = defineHandler({
  param: v.object({ integration: v.string() }),
})

export const postSendHandler = defineHandler({ json: SendRequestSchema })

export const getTriggersHandler = defineHandler({ response: GetAllTriggersResponseSchema })

export const postTriggersHandler = defineHandler({
  json: AddTriggerRequestSchema,
  response: AddTriggerResponseSchema,
})

export const putTriggersTriggerHandler = defineHandler({
  param: v.object({ trigger: v.string() }),
  json: AddTriggerRequestSchema,
})

export const deleteTriggersTriggerHandler = defineHandler({
  param: v.object({ trigger: v.string() }),
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const putUserHandler = defineHandler({ json: UpdateUserRequestSchema })

export const getVerificationsHandler = defineHandler({
  response: GetAllVerificationsResponseSchema,
})

export const postVerificationsHandler = defineHandler({
  json: v.union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
  response: AddVerificationResponseSchema,
})

export const postVerificationsVerificationVerifyHandler = defineHandler({
  param: v.object({ verification: v.string() }),
  json: v.union([VerifyEmailRequestSchema, VerifySmsRequestSchema]),
})

export const getWorkflowsHandler = defineHandler({ response: GetAllWorkflowsResponseSchema })

export const postWorkflowsHandler = defineHandler({ json: AddWorkflowRequestSchema })

export const postWorkflowsSetHandler = defineHandler({ json: SetWorkflowRequestSchema })

export const putWorkflowsWorkflowHandler = defineHandler({
  param: v.object({ workflow: v.string() }),
  json: AddWorkflowRequestSchema,
})

export const deleteWorkflowsWorkflowHandler = defineHandler({
  param: v.object({ workflow: v.string() }),
})

export const getWorkspacesHandler = defineHandler({ response: GetAllWorkspacesResponseSchema })

export const postWorkspacesHandler = defineHandler({ json: AddWorkspaceRequestSchema })
