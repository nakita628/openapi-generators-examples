import { defineHandler } from 'hono/factory'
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
).check(Schema.makeFilter((input) => ['output', 'config'].every((key) => key in input)))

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
})

export type ActionSend = Schema.Schema.Type<typeof ActionSendSchema>

export const AddActionAliasRequestSchema = Schema.Struct({
  config: Schema.Struct({
    alias: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.Literal('alias')),
  }),
  name: Schema.String,
  type: Schema.Literal('mailscript-email'),
})

export type AddActionAliasRequest = Schema.Schema.Type<typeof AddActionAliasRequestSchema>

export const AddActionCombineRequestSchema = Schema.Struct({
  list: Schema.Array(Schema.String),
  name: Schema.String,
})

export type AddActionCombineRequest = Schema.Schema.Type<typeof AddActionCombineRequestSchema>

export const AddActionDaemonRequestSchema = Schema.Struct({
  config: Schema.Struct({ body: Schema.String, daemon: Schema.optionalKey(Schema.String) }),
  name: Schema.String,
  type: Schema.Literal('daemon'),
})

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
})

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
})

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
})

export type AddActionReplyRequest = Schema.Schema.Type<typeof AddActionReplyRequestSchema>

export const AddActionResponseSchema = Schema.Struct({ id: Schema.String })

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
})

export type AddActionSendRequest = Schema.Schema.Type<typeof AddActionSendRequestSchema>

export const AddActionSmsRequestSchema = Schema.Struct({
  config: Schema.Struct({ number: Schema.String, text: Schema.String }),
  name: Schema.String,
  type: Schema.Literal('sms'),
})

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
})

export type AddActionWebhookRequest = Schema.Schema.Type<typeof AddActionWebhookRequestSchema>

export const AddAddressRequestSchema = Schema.Struct({ address: Schema.String })

export type AddAddressRequest = Schema.Schema.Type<typeof AddAddressRequestSchema>

export const AddDomainRequestSchema = Schema.Struct({ domain: Schema.String })

export type AddDomainRequest = Schema.Schema.Type<typeof AddDomainRequestSchema>

export const AddEmailVerificationRequestSchema = Schema.Struct({
  email: Schema.String,
  type: Schema.Literal('email'),
})

export type AddEmailVerificationRequest = Schema.Schema.Type<
  typeof AddEmailVerificationRequestSchema
>

export const AddKeyRequestSchema = Schema.Struct({
  name: Schema.String,
  read: Schema.Boolean,
  write: Schema.Boolean,
})

export type AddKeyRequest = Schema.Schema.Type<typeof AddKeyRequestSchema>

export const AddKeyResponseSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

export type AddKeyResponse = Schema.Schema.Type<typeof AddKeyResponseSchema>

export const AddSmsVerificationRequestSchema = Schema.Struct({
  sms: Schema.String,
  type: Schema.Literal('sms'),
})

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
).check(Schema.makeFilter((input) => Object.keys(input).length >= 1))

export type Criteria = Schema.Schema.Type<typeof CriteriaSchema>

export const CriteriaOperandSchema = Schema.StructWithRest(
  Schema.Struct({
    and: Schema.optionalKey(Schema.Array(Schema.String)),
    or: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length >= 1))

export type CriteriaOperand = Schema.Schema.Type<typeof CriteriaOperandSchema>

export const AddTriggerRequestSchema = Schema.Struct({
  criteria: Schema.Union([CriteriaSchema, CriteriaOperandSchema]),
  name: Schema.String,
})

export type AddTriggerRequest = Schema.Schema.Type<typeof AddTriggerRequestSchema>

export const AddTriggerResponseSchema = Schema.Struct({ id: Schema.String })

export type AddTriggerResponse = Schema.Schema.Type<typeof AddTriggerResponseSchema>

export const AddVerificationResponseSchema = Schema.Struct({ id: Schema.String })

export type AddVerificationResponse = Schema.Schema.Type<typeof AddVerificationResponseSchema>

export const AddWorkflowRequestSchema = Schema.Struct({
  action: Schema.String,
  active: Schema.optionalKey(Schema.Boolean),
  input: Schema.String,
  name: Schema.String,
  trigger: Schema.optionalKey(Schema.String),
})

export type AddWorkflowRequest = Schema.Schema.Type<typeof AddWorkflowRequestSchema>

export const AddWorkspaceRequestSchema = Schema.Struct({ workspace: Schema.String })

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
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CheckDomainVerifySchema = Schema.Struct({
  domain: Schema.String,
  success: Schema.Boolean,
})

export type CheckDomainVerify = Schema.Schema.Type<typeof CheckDomainVerifySchema>

export const DomainResponseSchema = Schema.Struct({
  domain: Schema.String,
  records: Schema.Array(
    Schema.Struct({ name: Schema.String, type: Schema.String, value: Schema.String }),
  ),
})

export type DomainResponse = Schema.Schema.Type<typeof DomainResponseSchema>

export const ErrorResponseSchema = Schema.Struct({ error: Schema.String })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GetAllActionsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([ActionSendSchema, ActionCombineSchema])),
})

export type GetAllActionsResponse = Schema.Schema.Type<typeof GetAllActionsResponseSchema>

export const GetAllAddressesResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([AddressSchema])),
})

export type GetAllAddressesResponse = Schema.Schema.Type<typeof GetAllAddressesResponseSchema>

export const GetAllDomainsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.Array(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['list'].every((key) => key in input)))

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
})

export type MailscriptEmailInput = Schema.Schema.Type<typeof MailscriptEmailInputSchema>

export const GetAllInputsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([MailscriptEmailInputSchema])),
})

export type GetAllInputsResponse = Schema.Schema.Type<typeof GetAllInputsResponseSchema>

export const IntegrationSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
  type: Schema.Literal('google'),
})

export type Integration = Schema.Schema.Type<typeof IntegrationSchema>

export const GetAllIntegrationsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([IntegrationSchema])),
})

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
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const GetAllKeysResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([KeySchema])),
})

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
})

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const GetAllTriggersResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([TriggerSchema])),
})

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
})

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
})

export type VerificationSms = Schema.Schema.Type<typeof VerificationSmsSchema>

export const GetAllVerificationsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([VerificationEmailSchema, VerificationSmsSchema])),
})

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
})

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const GetAllWorkflowsResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([WorkflowSchema])),
})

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
})

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const GetAllWorkspacesResponseSchema = Schema.Struct({
  list: Schema.Array(Schema.Union([WorkspaceSchema])),
})

export type GetAllWorkspacesResponse = Schema.Schema.Type<typeof GetAllWorkspacesResponseSchema>

export const KeyValuePairSchema = Schema.Struct({ key: Schema.String, value: Schema.String })

export type KeyValuePair = Schema.Schema.Type<typeof KeyValuePairSchema>

export const SendRequestSchema = Schema.Struct({
  from: Schema.String,
  html: Schema.optionalKey(Schema.String),
  subject: Schema.String,
  text: Schema.optionalKey(Schema.String),
  to: Schema.String,
})

export type SendRequest = Schema.Schema.Type<typeof SendRequestSchema>

export const SetWorkflowRequestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  pairs: Schema.optionalKey(Schema.Array(Schema.Union([KeyValuePairSchema]))),
})

export type SetWorkflowRequest = Schema.Schema.Type<typeof SetWorkflowRequestSchema>

export const UpdateKeyRequestSchema = Schema.Struct({
  name: Schema.String,
  read: Schema.Boolean,
  write: Schema.Boolean,
})

export type UpdateKeyRequest = Schema.Schema.Type<typeof UpdateKeyRequestSchema>

export const UpdateUserRequestSchema = Schema.Struct({ displayName: Schema.String })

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
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const VerifyEmailRequestSchema = Schema.Struct({ code: Schema.String, email: Schema.String })

export type VerifyEmailRequest = Schema.Schema.Type<typeof VerifyEmailRequestSchema>

export const VerifySmsRequestSchema = Schema.Struct({ code: Schema.String, sms: Schema.String })

export type VerifySmsRequest = Schema.Schema.Type<typeof VerifySmsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllActionsResponseSchema),
})

export const postActionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([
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
  ),
  response: Schema.toStandardSchemaV1(AddActionResponseSchema),
})

export const putActionsActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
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
  ),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const deleteActionsActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String })),
})

export const getAddressesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllAddressesResponseSchema),
})

export const postAddressesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddAddressRequestSchema),
})

export const deleteAddressesAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
})

export const getAddressesAddressKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(GetAllKeysResponseSchema),
})

export const postAddressesAddressKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  json: Schema.toStandardSchemaV1(AddKeyRequestSchema),
  response: Schema.toStandardSchemaV1(AddKeyResponseSchema),
})

export const getAddressesAddressKeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const putAddressesAddressKeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateKeyRequestSchema),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const deleteAddressesAddressKeysKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })),
})

export const getDaemonsDaemonTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ daemon: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getDomainsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllDomainsResponseSchema),
})

export const postDomainsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddDomainRequestSchema),
  response: Schema.toStandardSchemaV1(DomainResponseSchema),
})

export const getDomainsVerifyDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(DomainResponseSchema),
})

export const postDomainsVerifyDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(CheckDomainVerifySchema),
})

export const deleteDomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
})

export const getInputsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GetAllInputsResponseSchema),
})

export const getIntegrationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllIntegrationsResponseSchema),
})

export const deleteIntegrationsIntegrationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ integration: Schema.String })),
})

export const postSendHandler = defineHandler({ json: Schema.toStandardSchemaV1(SendRequestSchema) })

export const getTriggersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllTriggersResponseSchema),
})

export const postTriggersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(AddTriggerResponseSchema),
})

export const putTriggersTriggerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ trigger: Schema.String })),
  json: Schema.toStandardSchemaV1(AddTriggerRequestSchema),
})

export const deleteTriggersTriggerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ trigger: Schema.String })),
})

export const getUserHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const putUserHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserRequestSchema),
})

export const getVerificationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllVerificationsResponseSchema),
})

export const postVerificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
  ),
  response: Schema.toStandardSchemaV1(AddVerificationResponseSchema),
})

export const postVerificationsVerificationVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ verification: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
})

export const getWorkflowsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllWorkflowsResponseSchema),
})

export const postWorkflowsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddWorkflowRequestSchema),
})

export const postWorkflowsSetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetWorkflowRequestSchema),
})

export const putWorkflowsWorkflowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow: Schema.String })),
  json: Schema.toStandardSchemaV1(AddWorkflowRequestSchema),
})

export const deleteWorkflowsWorkflowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflow: Schema.String })),
})

export const getWorkspacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetAllWorkspacesResponseSchema),
})

export const postWorkspacesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddWorkspaceRequestSchema),
})
