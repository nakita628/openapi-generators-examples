import { Schema } from 'effect'

export const ActionCombineSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: Schema.String,
    id: Schema.String,
    list: Schema.optionalKey(Schema.Array(Schema.String)),
    name: Schema.String,
    owner: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['output', 'config'].every((key) => key in input)))
  .annotate({ identifier: 'ActionCombine' })

export type ActionCombine = Schema.Schema.Type<typeof ActionCombineSchema>

export const ActionSendSchema = Schema.Struct({
  config: Schema.Struct({
    html: Schema.optionalKey(Schema.String),
    subject: Schema.String,
    text: Schema.optionalKey(Schema.String),
    type: Schema.String,
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  id: Schema.String,
  name: Schema.String,
  output: Schema.String,
  owner: Schema.String,
}).annotate({ identifier: 'ActionSend' })

export type ActionSend = Schema.Schema.Type<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = Schema.Struct({
  config: Schema.Struct({
    alias: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.Literal('alias')),
  }),
  name: Schema.String,
  type: Schema.Literal('mailscript-email'),
}).annotate({ identifier: 'AddActionAliasRequest' })

export type AddActionAliasRequest = Schema.Schema.Type<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = Schema.Struct({
  list: Schema.Array(Schema.String),
  name: Schema.String,
}).annotate({ identifier: 'AddActionCombineRequest' })

export type AddActionCombineRequest = Schema.Schema.Type<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = Schema.Struct({
  config: Schema.Struct({ body: Schema.String, daemon: Schema.optionalKey(Schema.String) }),
  name: Schema.String,
  type: Schema.Literal('daemon'),
}).annotate({ identifier: 'AddActionDaemonRequest' })

export type AddActionDaemonRequest = Schema.Schema.Type<typeof AddActionDaemonRequestSchema>

export const AddActionForwardRequestSchema = Schema.Struct({
  config: Schema.Struct({
    forward: Schema.String,
    from: Schema.String,
    key: Schema.String,
    type: Schema.Literal('forward'),
  }),
  name: Schema.String,
  type: Schema.Literal('mailscript-email'),
}).annotate({ identifier: 'AddActionForwardRequest' })

export type AddActionForwardRequest = Schema.Schema.Type<typeof AddActionForwardRequestSchema>

export const AddActionReplyAllRequestSchema = Schema.Struct({
  config: Schema.Struct({
    from: Schema.String,
    html: Schema.optionalKey(Schema.String),
    key: Schema.String,
    text: Schema.optionalKey(Schema.String),
    type: Schema.Literal('replyAll'),
  }),
  name: Schema.String,
  type: Schema.Literal('mailscript-email'),
}).annotate({ identifier: 'AddActionReplyAllRequest' })

export type AddActionReplyAllRequest = Schema.Schema.Type<typeof AddActionReplyAllRequestSchema>

export const AddActionReplyRequestSchema = Schema.Struct({
  config: Schema.Struct({
    from: Schema.String,
    html: Schema.optionalKey(Schema.String),
    key: Schema.String,
    text: Schema.optionalKey(Schema.String),
    type: Schema.Literal('reply'),
  }),
  name: Schema.String,
  type: Schema.Literal('mailscript-email'),
}).annotate({ identifier: 'AddActionReplyRequest' })

export type AddActionReplyRequest = Schema.Schema.Type<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'AddActionResponse',
})

export type AddActionResponse = Schema.Schema.Type<typeof AddActionResponseSchema>

export const AddActionSendRequestSchema = Schema.Struct({
  config: Schema.StructWithRest(
    Schema.Struct({
      from: Schema.String,
      html: Schema.optionalKey(Schema.String),
      key: Schema.String,
      subject: Schema.String,
      text: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literal('send')),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['send'].every((key) => key in input))),
  name: Schema.String,
  type: Schema.Literal('mailscript-email'),
}).annotate({ identifier: 'AddActionSendRequest' })

export type AddActionSendRequest = Schema.Schema.Type<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = Schema.Struct({
  config: Schema.Struct({ number: Schema.String, text: Schema.String }),
  name: Schema.String,
  type: Schema.Literal('sms'),
}).annotate({ identifier: 'AddActionSmsRequest' })

export type AddActionSmsRequest = Schema.Schema.Type<typeof AddActionSmsRequestSchema>

export const AddActionWebhookRequestSchema = Schema.Struct({
  config: Schema.Struct({
    body: Schema.String,
    opts: Schema.Struct({
      headers: Schema.Struct({}),
      method: Schema.Literals(['POST', 'GET', 'DELETE']),
    }),
    url: Schema.String,
  }),
  name: Schema.String,
  type: Schema.Literal('webhook'),
}).annotate({ identifier: 'AddActionWebhookRequest' })

export type AddActionWebhookRequest = Schema.Schema.Type<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = Schema.Struct({ address: Schema.String }).annotate({
  identifier: 'AddAddressRequest',
})

export type AddAddressRequest = Schema.Schema.Type<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = Schema.Struct({ domain: Schema.String }).annotate({
  identifier: 'AddDomainRequest',
})

export type AddDomainRequest = Schema.Schema.Type<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = Schema.Struct({
  email: Schema.String,
  type: Schema.Literal('email'),
}).annotate({ identifier: 'AddEmailVerificationRequest' })

export type AddEmailVerificationRequest = Schema.Schema.Type<
  typeof AddEmailVerificationRequestSchema
>

export const AddKeyRequestSchema = Schema.Struct({
  name: Schema.String,
  read: Schema.Boolean,
  write: Schema.Boolean,
}).annotate({ identifier: 'AddKeyRequest' })

export type AddKeyRequest = Schema.Schema.Type<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddKeyResponse' })

export type AddKeyResponse = Schema.Schema.Type<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = Schema.Struct({
  sms: Schema.String,
  type: Schema.Literal('sms'),
}).annotate({ identifier: 'AddSmsVerificationRequest' })

export type AddSmsVerificationRequest = Schema.Schema.Type<typeof AddSmsVerificationRequestSchema>

export const CriteriaSchema = Schema.StructWithRest(
  Schema.Struct({
    domain: Schema.optionalKey(Schema.String),
    from: Schema.optionalKey(Schema.String),
    hasAttachments: Schema.optionalKey(Schema.Boolean),
    hasTheWords: Schema.optionalKey(Schema.String),
    sentTo: Schema.optionalKey(Schema.String),
    subjectContains: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ identifier: 'Criteria' })

export type Criteria = Schema.Schema.Type<typeof CriteriaSchema>

export const CriteriaOperandSchema = Schema.StructWithRest(
  Schema.Struct({
    and: Schema.optionalKey(Schema.Array(Schema.String)),
    or: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
  .annotate({ identifier: 'CriteriaOperand' })

export type CriteriaOperand = Schema.Schema.Type<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = Schema.Struct({
  criteria: Schema.Union([CriteriaSchema, CriteriaOperandSchema]),
  name: Schema.String,
}).annotate({ identifier: 'AddTriggerRequest' })

export type AddTriggerRequest = Schema.Schema.Type<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'AddTriggerResponse',
})

export type AddTriggerResponse = Schema.Schema.Type<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = Schema.Struct({ id: Schema.String }).annotate({
  identifier: 'AddVerificationResponse',
})

export type AddVerificationResponse = Schema.Schema.Type<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = Schema.Struct({
  action: Schema.String,
  active: Schema.optionalKey(Schema.Boolean),
  input: Schema.String,
  name: Schema.String,
  trigger: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AddWorkflowRequest' })

export type AddWorkflowRequest = Schema.Schema.Type<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = Schema.Struct({ workspace: Schema.String }).annotate({
  identifier: 'AddWorkspaceRequest',
})

export type AddWorkspaceRequest = Schema.Schema.Type<typeof AddWorkspaceRequestSchema>

export const AddressSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.String,
  owner: Schema.String,
}).annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CheckDomainVerifySchema = Schema.Struct({
  domain: Schema.String,
  success: Schema.Boolean,
}).annotate({ identifier: 'CheckDomainVerify' })

export type CheckDomainVerify = Schema.Schema.Type<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = Schema.Struct({
  domain: Schema.String,
  records: Schema.Array(
    Schema.Struct({ name: Schema.String, type: Schema.String, value: Schema.String }),
  ),
}).annotate({ identifier: 'DomainResponse' })

export type DomainResponse = Schema.Schema.Type<typeof DomainResponseSchema>

export const ErrorResponseSchema = Schema.Struct({ error: Schema.String }).annotate({
  identifier: 'ErrorResponse',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([ActionSendSchema, ActionCombineSchema])),
}).annotate({ identifier: 'GetAllActionsResponse' })

export type GetAllActionsResponse = Schema.Schema.Type<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([AddressSchema])),
}).annotate({ identifier: 'GetAllAddressesResponse' })

export type GetAllAddressesResponse = Schema.Schema.Type<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['list'].every((key) => key in input)))
  .annotate({ identifier: 'GetAllDomainsResponse' })

export type GetAllDomainsResponse = Schema.Schema.Type<typeof GetAllDomainsResponseSchema>

export const MailscriptEmailInputSchema = Schema.Struct({
  address: Schema.String,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  id: Schema.String,
  name: Schema.String,
  owner: Schema.String,
  type: Schema.Literal('mailescript-email'),
}).annotate({ identifier: 'MailscriptEmailInput' })

export type MailscriptEmailInput = Schema.Schema.Type<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([MailscriptEmailInputSchema])),
}).annotate({ identifier: 'GetAllInputsResponse' })

export type GetAllInputsResponse = Schema.Schema.Type<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
  type: Schema.Literal('google'),
}).annotate({ identifier: 'Integration' })

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([IntegrationSchema])),
}).annotate({ identifier: 'GetAllIntegrationsResponse' })

export type GetAllIntegrationsResponse = Schema.Schema.Type<typeof GetAllIntegrationsResponseSchema>

export const KeySchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  id: Schema.String,
  name: Schema.String,
  read: Schema.Boolean,
  write: Schema.Boolean,
}).annotate({ identifier: 'Key' })

export type Key = Schema.Schema.Type<typeof KeySchema>

export const GetAllKeysResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([KeySchema])),
}).annotate({ identifier: 'GetAllKeysResponse' })

export type GetAllKeysResponse = Schema.Schema.Type<typeof GetAllKeysResponseSchema>

export const TriggerSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  criteria: CriteriaSchema,
  displayName: Schema.optionalKey(Schema.String),
  id: Schema.String,
  name: Schema.String,
  owner: Schema.String,
}).annotate({ identifier: 'Trigger' })

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([TriggerSchema])),
}).annotate({ identifier: 'GetAllTriggersResponse' })

export type GetAllTriggersResponse = Schema.Schema.Type<typeof GetAllTriggersResponseSchema>

export const VerificationEmailSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('email')),
  verified: Schema.optionalKey(Schema.Boolean),
  verifiedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  verifiedBy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VerificationEmail' })

export type VerificationEmail = Schema.Schema.Type<typeof VerificationEmailSchema>

export const VerificationSmsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  sms: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literal('sms')),
  verified: Schema.optionalKey(Schema.Boolean),
  verifiedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  verifiedBy: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'VerificationSms' })

export type VerificationSms = Schema.Schema.Type<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([VerificationEmailSchema, VerificationSmsSchema])),
}).annotate({ identifier: 'GetAllVerificationsResponse' })

export type GetAllVerificationsResponse = Schema.Schema.Type<
  typeof GetAllVerificationsResponseSchema
>

export const WorkflowSchema = Schema.Struct({
  action: Schema.String,
  active: Schema.optionalKey(Schema.Boolean),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  id: Schema.String,
  input: Schema.String,
  name: Schema.String,
  owner: Schema.String,
  trigger: Schema.String,
}).annotate({ identifier: 'Workflow' })

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([WorkflowSchema])),
}).annotate({ identifier: 'GetAllWorkflowsResponse' })

export type GetAllWorkflowsResponse = Schema.Schema.Type<typeof GetAllWorkflowsResponseSchema>

export const WorkspaceSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdBy: Schema.String,
  id: Schema.String,
  owner: Schema.String,
}).annotate({ identifier: 'Workspace' })

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([WorkspaceSchema])),
}).annotate({ identifier: 'GetAllWorkspacesResponse' })

export type GetAllWorkspacesResponse = Schema.Schema.Type<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = Schema.Struct({
  key: Schema.String,
  value: Schema.String,
}).annotate({ identifier: 'KeyValuePair' })

export type KeyValuePair = Schema.Schema.Type<typeof KeyValuePairSchema>

export const SendRequestSchema = Schema.Struct({
  from: Schema.String,
  html: Schema.optionalKey(Schema.String),
  subject: Schema.String,
  text: Schema.optionalKey(Schema.String),
  to: Schema.String,
}).annotate({ identifier: 'SendRequest' })

export type SendRequest = Schema.Schema.Type<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  pairs: Schema.optionalKey(Schema.Array(Schema.Union([KeyValuePairSchema]))),
}).annotate({ identifier: 'SetWorkflowRequest' })

export type SetWorkflowRequest = Schema.Schema.Type<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = Schema.Struct({
  name: Schema.String,
  read: Schema.Boolean,
  write: Schema.Boolean,
}).annotate({ identifier: 'UpdateKeyRequest' })

export type UpdateKeyRequest = Schema.Schema.Type<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = Schema.Struct({ displayName: Schema.String }).annotate({
  identifier: 'UpdateUserRequest',
})

export type UpdateUserRequest = Schema.Schema.Type<typeof UpdateUserRequestSchema>

export const UserSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  displayName: Schema.String,
  email: Schema.String,
  id: Schema.String,
  photoURL: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const VerifyEmailRequestSchema = Schema.Struct({
  code: Schema.String,
  email: Schema.String,
}).annotate({ identifier: 'VerifyEmailRequest' })

export type VerifyEmailRequest = Schema.Schema.Type<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = Schema.Struct({
  code: Schema.String,
  sms: Schema.String,
}).annotate({ identifier: 'VerifySmsRequest' })

export type VerifySmsRequest = Schema.Schema.Type<typeof VerifySmsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
