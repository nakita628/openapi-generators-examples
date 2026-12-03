import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionCombineSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  'list?': 'string[]',
  name: 'string',
  owner: 'string',
  output: 'unknown',
  config: 'unknown',
}).configure({ ref: 'ActionCombine' })

export type ActionCombine = typeof ActionCombineSchema.infer

export const ActionSendSchema = type({
  config: type({ 'html?': 'string', subject: 'string', 'text?': 'string', type: 'string' }),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  name: 'string',
  output: 'string',
  owner: 'string',
}).configure({ ref: 'ActionSend' })

export type ActionSend = typeof ActionSendSchema.infer

export const AddActionAliasRequestSchema = type({
  config: type({ 'alias?': 'string', 'type?': "'alias'" }),
  name: 'string',
  type: "'mailscript-email'",
}).configure({ ref: 'AddActionAliasRequest' })

export type AddActionAliasRequest = typeof AddActionAliasRequestSchema.infer

export const AddActionCombineRequestSchema = type({ list: 'string[]', name: 'string' }).configure({
  ref: 'AddActionCombineRequest',
})

export type AddActionCombineRequest = typeof AddActionCombineRequestSchema.infer

export const AddActionDaemonRequestSchema = type({
  config: type({ body: 'string', 'daemon?': 'string' }),
  name: 'string',
  type: "'daemon'",
}).configure({ ref: 'AddActionDaemonRequest' })

export type AddActionDaemonRequest = typeof AddActionDaemonRequestSchema.infer

export const AddActionForwardRequestSchema = type({
  config: type({ forward: 'string', from: 'string', key: 'string', type: "'forward'" }),
  name: 'string',
  type: "'mailscript-email'",
}).configure({ ref: 'AddActionForwardRequest' })

export type AddActionForwardRequest = typeof AddActionForwardRequestSchema.infer

export const AddActionReplyAllRequestSchema = type({
  config: type({
    from: 'string',
    'html?': 'string',
    key: 'string',
    'text?': 'string',
    type: "'replyAll'",
  }),
  name: 'string',
  type: "'mailscript-email'",
}).configure({ ref: 'AddActionReplyAllRequest' })

export type AddActionReplyAllRequest = typeof AddActionReplyAllRequestSchema.infer

export const AddActionReplyRequestSchema = type({
  config: type({
    from: 'string',
    'html?': 'string',
    key: 'string',
    'text?': 'string',
    type: "'reply'",
  }),
  name: 'string',
  type: "'mailscript-email'",
}).configure({ ref: 'AddActionReplyRequest' })

export type AddActionReplyRequest = typeof AddActionReplyRequestSchema.infer

export const AddActionResponseSchema = type({ id: 'string' }).configure({
  ref: 'AddActionResponse',
})

export type AddActionResponse = typeof AddActionResponseSchema.infer

export const AddActionSendRequestSchema = type({
  config: type({
    from: 'string',
    'html?': 'string',
    key: 'string',
    subject: 'string',
    'text?': 'string',
    'to?': 'string',
    'type?': "'send'",
    send: 'unknown',
  }),
  name: 'string',
  type: "'mailscript-email'",
}).configure({ ref: 'AddActionSendRequest' })

export type AddActionSendRequest = typeof AddActionSendRequestSchema.infer

export const AddActionSmsRequestSchema = type({
  config: type({ number: 'string', text: 'string' }),
  name: 'string',
  type: "'sms'",
}).configure({ ref: 'AddActionSmsRequest' })

export type AddActionSmsRequest = typeof AddActionSmsRequestSchema.infer

export const AddActionWebhookRequestSchema = type({
  config: type({
    body: 'string',
    opts: type({ headers: type({}), method: "'POST' | 'GET' | 'DELETE'" }),
    url: 'string',
  }),
  name: 'string',
  type: "'webhook'",
}).configure({ ref: 'AddActionWebhookRequest' })

export type AddActionWebhookRequest = typeof AddActionWebhookRequestSchema.infer

export const AddAddressRequestSchema = type({ address: 'string' }).configure({
  ref: 'AddAddressRequest',
})

export type AddAddressRequest = typeof AddAddressRequestSchema.infer

export const AddDomainRequestSchema = type({ domain: 'string' }).configure({
  ref: 'AddDomainRequest',
})

export type AddDomainRequest = typeof AddDomainRequestSchema.infer

export const AddEmailVerificationRequestSchema = type({
  email: 'string',
  type: "'email'",
}).configure({ ref: 'AddEmailVerificationRequest' })

export type AddEmailVerificationRequest = typeof AddEmailVerificationRequestSchema.infer

export const AddKeyRequestSchema = type({
  name: 'string',
  read: 'boolean',
  write: 'boolean',
}).configure({ ref: 'AddKeyRequest' })

export type AddKeyRequest = typeof AddKeyRequestSchema.infer

export const AddKeyResponseSchema = type({ 'id?': 'string' }).configure({ ref: 'AddKeyResponse' })

export type AddKeyResponse = typeof AddKeyResponseSchema.infer

export const AddSmsVerificationRequestSchema = type({ sms: 'string', type: "'sms'" }).configure({
  ref: 'AddSmsVerificationRequest',
})

export type AddSmsVerificationRequest = typeof AddSmsVerificationRequestSchema.infer

export const CriteriaSchema = type({
  'domain?': 'string',
  'from?': 'string',
  'hasAttachments?': 'boolean',
  'hasTheWords?': 'string',
  'sentTo?': 'string',
  'subjectContains?': 'string',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'Criteria' })

export type Criteria = typeof CriteriaSchema.infer

export const CriteriaOperandSchema = type({ 'and?': 'string[]', 'or?': 'string[]' })
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'CriteriaOperand' })

export type CriteriaOperand = typeof CriteriaOperandSchema.infer

export const AddTriggerRequestSchema = type({
  criteria: type(CriteriaSchema).or(CriteriaOperandSchema),
  name: 'string',
}).configure({ ref: 'AddTriggerRequest' })

export type AddTriggerRequest = typeof AddTriggerRequestSchema.infer

export const AddTriggerResponseSchema = type({ id: 'string' }).configure({
  ref: 'AddTriggerResponse',
})

export type AddTriggerResponse = typeof AddTriggerResponseSchema.infer

export const AddVerificationResponseSchema = type({ id: 'string' }).configure({
  ref: 'AddVerificationResponse',
})

export type AddVerificationResponse = typeof AddVerificationResponseSchema.infer

export const AddWorkflowRequestSchema = type({
  action: 'string',
  'active?': 'boolean',
  input: 'string',
  name: 'string',
  'trigger?': 'string',
}).configure({ ref: 'AddWorkflowRequest' })

export type AddWorkflowRequest = typeof AddWorkflowRequestSchema.infer

export const AddWorkspaceRequestSchema = type({ workspace: 'string' }).configure({
  ref: 'AddWorkspaceRequest',
})

export type AddWorkspaceRequest = typeof AddWorkspaceRequestSchema.infer

export const AddressSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  'displayName?': 'string',
  id: 'string',
  owner: 'string',
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const CheckDomainVerifySchema = type({ domain: 'string', success: 'boolean' }).configure({
  ref: 'CheckDomainVerify',
})

export type CheckDomainVerify = typeof CheckDomainVerifySchema.infer

export const DomainResponseSchema = type({
  domain: 'string',
  records: type(type({ name: 'string', type: 'string', value: 'string' })).array(),
}).configure({ ref: 'DomainResponse' })

export type DomainResponse = typeof DomainResponseSchema.infer

export const ErrorResponseSchema = type({ error: 'string' }).configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GetAllActionsResponseSchema = type({
  list: type(type(ActionSendSchema).or(ActionCombineSchema)).array(),
}).configure({ ref: 'GetAllActionsResponse' })

export type GetAllActionsResponse = typeof GetAllActionsResponseSchema.infer

export const GetAllAddressesResponseSchema = type({ list: type(AddressSchema).array() }).configure({
  ref: 'GetAllAddressesResponse',
})

export type GetAllAddressesResponse = typeof GetAllAddressesResponseSchema.infer

export const GetAllDomainsResponseSchema = type({ 'id?': 'string[]', list: 'unknown' }).configure({
  ref: 'GetAllDomainsResponse',
})

export type GetAllDomainsResponse = typeof GetAllDomainsResponseSchema.infer

export const MailscriptEmailInputSchema = type({
  address: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  name: 'string',
  owner: 'string',
  type: "'mailescript-email'",
}).configure({ ref: 'MailscriptEmailInput' })

export type MailscriptEmailInput = typeof MailscriptEmailInputSchema.infer

export const GetAllInputsResponseSchema = type({
  list: type(MailscriptEmailInputSchema).array(),
}).configure({ ref: 'GetAllInputsResponse' })

export type GetAllInputsResponse = typeof GetAllInputsResponseSchema.infer

export const IntegrationSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  type: "'google'",
}).configure({ ref: 'Integration' })

export type Integration = typeof IntegrationSchema.infer

export const GetAllIntegrationsResponseSchema = type({
  list: type(IntegrationSchema).array(),
}).configure({ ref: 'GetAllIntegrationsResponse' })

export type GetAllIntegrationsResponse = typeof GetAllIntegrationsResponseSchema.infer

export const KeySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  name: 'string',
  read: 'boolean',
  write: 'boolean',
}).configure({ ref: 'Key' })

export type Key = typeof KeySchema.infer

export const GetAllKeysResponseSchema = type({ list: type(KeySchema).array() }).configure({
  ref: 'GetAllKeysResponse',
})

export type GetAllKeysResponse = typeof GetAllKeysResponseSchema.infer

export const TriggerSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  criteria: CriteriaSchema,
  'displayName?': 'string',
  id: 'string',
  name: 'string',
  owner: 'string',
}).configure({ ref: 'Trigger' })

export type Trigger = typeof TriggerSchema.infer

export const GetAllTriggersResponseSchema = type({ list: type(TriggerSchema).array() }).configure({
  ref: 'GetAllTriggersResponse',
})

export type GetAllTriggersResponse = typeof GetAllTriggersResponseSchema.infer

export const VerificationEmailSchema = type({
  'email?': 'string',
  'id?': 'string',
  'type?': "'email'",
  'verified?': 'boolean',
  'verifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'verifiedBy?': 'string',
}).configure({ ref: 'VerificationEmail' })

export type VerificationEmail = typeof VerificationEmailSchema.infer

export const VerificationSmsSchema = type({
  'id?': 'string',
  'sms?': 'string',
  'type?': "'sms'",
  'verified?': 'boolean',
  'verifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'verifiedBy?': 'string',
}).configure({ ref: 'VerificationSms' })

export type VerificationSms = typeof VerificationSmsSchema.infer

export const GetAllVerificationsResponseSchema = type({
  list: type(type(VerificationEmailSchema).or(VerificationSmsSchema)).array(),
}).configure({ ref: 'GetAllVerificationsResponse' })

export type GetAllVerificationsResponse = typeof GetAllVerificationsResponseSchema.infer

export const WorkflowSchema = type({
  action: 'string',
  'active?': 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  input: 'string',
  name: 'string',
  owner: 'string',
  trigger: 'string',
}).configure({ ref: 'Workflow' })

export type Workflow = typeof WorkflowSchema.infer

export const GetAllWorkflowsResponseSchema = type({ list: type(WorkflowSchema).array() }).configure(
  { ref: 'GetAllWorkflowsResponse' },
)

export type GetAllWorkflowsResponse = typeof GetAllWorkflowsResponseSchema.infer

export const WorkspaceSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  owner: 'string',
}).configure({ ref: 'Workspace' })

export type Workspace = typeof WorkspaceSchema.infer

export const GetAllWorkspacesResponseSchema = type({
  list: type(WorkspaceSchema).array(),
}).configure({ ref: 'GetAllWorkspacesResponse' })

export type GetAllWorkspacesResponse = typeof GetAllWorkspacesResponseSchema.infer

export const KeyValuePairSchema = type({ key: 'string', value: 'string' }).configure({
  ref: 'KeyValuePair',
})

export type KeyValuePair = typeof KeyValuePairSchema.infer

export const SendRequestSchema = type({
  from: 'string',
  'html?': 'string',
  subject: 'string',
  'text?': 'string',
  to: 'string',
}).configure({ ref: 'SendRequest' })

export type SendRequest = typeof SendRequestSchema.infer

export const SetWorkflowRequestSchema = type({
  'id?': 'string',
  'pairs?': type(KeyValuePairSchema).array(),
}).configure({ ref: 'SetWorkflowRequest' })

export type SetWorkflowRequest = typeof SetWorkflowRequestSchema.infer

export const UpdateKeyRequestSchema = type({
  name: 'string',
  read: 'boolean',
  write: 'boolean',
}).configure({ ref: 'UpdateKeyRequest' })

export type UpdateKeyRequest = typeof UpdateKeyRequestSchema.infer

export const UpdateUserRequestSchema = type({ displayName: 'string' }).configure({
  ref: 'UpdateUserRequest',
})

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const UserSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  displayName: 'string',
  email: 'string',
  id: 'string',
  'photoURL?': 'string',
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const VerifyEmailRequestSchema = type({ code: 'string', email: 'string' }).configure({
  ref: 'VerifyEmailRequest',
})

export type VerifyEmailRequest = typeof VerifyEmailRequestSchema.infer

export const VerifySmsRequestSchema = type({ code: 'string', sms: 'string' }).configure({
  ref: 'VerifySmsRequest',
})

export type VerifySmsRequest = typeof VerifySmsRequestSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
