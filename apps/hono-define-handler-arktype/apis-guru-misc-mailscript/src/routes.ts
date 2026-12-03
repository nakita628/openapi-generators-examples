import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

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
})

export type ActionSend = typeof ActionSendSchema.infer

export const AddActionAliasRequestSchema = type({
  config: type({ 'alias?': 'string', 'type?': "'alias'" }),
  name: 'string',
  type: "'mailscript-email'",
})

export type AddActionAliasRequest = typeof AddActionAliasRequestSchema.infer

export const AddActionCombineRequestSchema = type({ list: 'string[]', name: 'string' })

export type AddActionCombineRequest = typeof AddActionCombineRequestSchema.infer

export const AddActionDaemonRequestSchema = type({
  config: type({ body: 'string', 'daemon?': 'string' }),
  name: 'string',
  type: "'daemon'",
})

export type AddActionDaemonRequest = typeof AddActionDaemonRequestSchema.infer

export const AddActionForwardRequestSchema = type({
  config: type({ forward: 'string', from: 'string', key: 'string', type: "'forward'" }),
  name: 'string',
  type: "'mailscript-email'",
})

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
})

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
})

export type AddActionReplyRequest = typeof AddActionReplyRequestSchema.infer

export const AddActionResponseSchema = type({ id: 'string' })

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
})

export type AddActionSendRequest = typeof AddActionSendRequestSchema.infer

export const AddActionSmsRequestSchema = type({
  config: type({ number: 'string', text: 'string' }),
  name: 'string',
  type: "'sms'",
})

export type AddActionSmsRequest = typeof AddActionSmsRequestSchema.infer

export const AddActionWebhookRequestSchema = type({
  config: type({
    body: 'string',
    opts: type({ headers: type({}), method: "'POST' | 'GET' | 'DELETE'" }),
    url: 'string',
  }),
  name: 'string',
  type: "'webhook'",
})

export type AddActionWebhookRequest = typeof AddActionWebhookRequestSchema.infer

export const AddAddressRequestSchema = type({ address: 'string' })

export type AddAddressRequest = typeof AddAddressRequestSchema.infer

export const AddDomainRequestSchema = type({ domain: 'string' })

export type AddDomainRequest = typeof AddDomainRequestSchema.infer

export const AddEmailVerificationRequestSchema = type({ email: 'string', type: "'email'" })

export type AddEmailVerificationRequest = typeof AddEmailVerificationRequestSchema.infer

export const AddKeyRequestSchema = type({ name: 'string', read: 'boolean', write: 'boolean' })

export type AddKeyRequest = typeof AddKeyRequestSchema.infer

export const AddKeyResponseSchema = type({ 'id?': 'string' })

export type AddKeyResponse = typeof AddKeyResponseSchema.infer

export const AddSmsVerificationRequestSchema = type({ sms: 'string', type: "'sms'" })

export type AddSmsVerificationRequest = typeof AddSmsVerificationRequestSchema.infer

export const CriteriaSchema = type({
  'domain?': 'string',
  'from?': 'string',
  'hasAttachments?': 'boolean',
  'hasTheWords?': 'string',
  'sentTo?': 'string',
  'subjectContains?': 'string',
}).narrow((data) => Object.keys(data).length >= 1)

export type Criteria = typeof CriteriaSchema.infer

export const CriteriaOperandSchema = type({ 'and?': 'string[]', 'or?': 'string[]' }).narrow(
  (data) => Object.keys(data).length >= 1,
)

export type CriteriaOperand = typeof CriteriaOperandSchema.infer

export const AddTriggerRequestSchema = type({
  criteria: type(CriteriaSchema).or(CriteriaOperandSchema),
  name: 'string',
})

export type AddTriggerRequest = typeof AddTriggerRequestSchema.infer

export const AddTriggerResponseSchema = type({ id: 'string' })

export type AddTriggerResponse = typeof AddTriggerResponseSchema.infer

export const AddVerificationResponseSchema = type({ id: 'string' })

export type AddVerificationResponse = typeof AddVerificationResponseSchema.infer

export const AddWorkflowRequestSchema = type({
  action: 'string',
  'active?': 'boolean',
  input: 'string',
  name: 'string',
  'trigger?': 'string',
})

export type AddWorkflowRequest = typeof AddWorkflowRequestSchema.infer

export const AddWorkspaceRequestSchema = type({ workspace: 'string' })

export type AddWorkspaceRequest = typeof AddWorkspaceRequestSchema.infer

export const AddressSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  'displayName?': 'string',
  id: 'string',
  owner: 'string',
})

export type Address = typeof AddressSchema.infer

export const CheckDomainVerifySchema = type({ domain: 'string', success: 'boolean' })

export type CheckDomainVerify = typeof CheckDomainVerifySchema.infer

export const DomainResponseSchema = type({
  domain: 'string',
  records: type(type({ name: 'string', type: 'string', value: 'string' })).array(),
})

export type DomainResponse = typeof DomainResponseSchema.infer

export const ErrorResponseSchema = type({ error: 'string' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GetAllActionsResponseSchema = type({
  list: type(type(ActionSendSchema).or(ActionCombineSchema)).array(),
})

export type GetAllActionsResponse = typeof GetAllActionsResponseSchema.infer

export const GetAllAddressesResponseSchema = type({ list: type(AddressSchema).array() })

export type GetAllAddressesResponse = typeof GetAllAddressesResponseSchema.infer

export const GetAllDomainsResponseSchema = type({ 'id?': 'string[]', list: 'unknown' })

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
})

export type MailscriptEmailInput = typeof MailscriptEmailInputSchema.infer

export const GetAllInputsResponseSchema = type({ list: type(MailscriptEmailInputSchema).array() })

export type GetAllInputsResponse = typeof GetAllInputsResponseSchema.infer

export const IntegrationSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  type: "'google'",
})

export type Integration = typeof IntegrationSchema.infer

export const GetAllIntegrationsResponseSchema = type({ list: type(IntegrationSchema).array() })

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
})

export type Key = typeof KeySchema.infer

export const GetAllKeysResponseSchema = type({ list: type(KeySchema).array() })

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
})

export type Trigger = typeof TriggerSchema.infer

export const GetAllTriggersResponseSchema = type({ list: type(TriggerSchema).array() })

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
})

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
})

export type VerificationSms = typeof VerificationSmsSchema.infer

export const GetAllVerificationsResponseSchema = type({
  list: type(type(VerificationEmailSchema).or(VerificationSmsSchema)).array(),
})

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
})

export type Workflow = typeof WorkflowSchema.infer

export const GetAllWorkflowsResponseSchema = type({ list: type(WorkflowSchema).array() })

export type GetAllWorkflowsResponse = typeof GetAllWorkflowsResponseSchema.infer

export const WorkspaceSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdBy: 'string',
  id: 'string',
  owner: 'string',
})

export type Workspace = typeof WorkspaceSchema.infer

export const GetAllWorkspacesResponseSchema = type({ list: type(WorkspaceSchema).array() })

export type GetAllWorkspacesResponse = typeof GetAllWorkspacesResponseSchema.infer

export const KeyValuePairSchema = type({ key: 'string', value: 'string' })

export type KeyValuePair = typeof KeyValuePairSchema.infer

export const SendRequestSchema = type({
  from: 'string',
  'html?': 'string',
  subject: 'string',
  'text?': 'string',
  to: 'string',
})

export type SendRequest = typeof SendRequestSchema.infer

export const SetWorkflowRequestSchema = type({
  'id?': 'string',
  'pairs?': type(KeyValuePairSchema).array(),
})

export type SetWorkflowRequest = typeof SetWorkflowRequestSchema.infer

export const UpdateKeyRequestSchema = type({ name: 'string', read: 'boolean', write: 'boolean' })

export type UpdateKeyRequest = typeof UpdateKeyRequestSchema.infer

export const UpdateUserRequestSchema = type({ displayName: 'string' })

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

export const UserSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  displayName: 'string',
  email: 'string',
  id: 'string',
  'photoURL?': 'string',
})

export type User = typeof UserSchema.infer

export const VerifyEmailRequestSchema = type({ code: 'string', email: 'string' })

export type VerifyEmailRequest = typeof VerifyEmailRequestSchema.infer

export const VerifySmsRequestSchema = type({ code: 'string', sms: 'string' })

export type VerifySmsRequest = typeof VerifySmsRequestSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActionsHandler = defineHandler({
  response: { '~standard': GetAllActionsResponseSchema['~standard'] },
})

export const postActionsHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                    AddActionWebhookRequestSchema,
                  ),
                ).or(AddActionDaemonRequestSchema),
              ).or(AddActionSendRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionForwardRequestSchema),
        ).or(AddActionReplyRequestSchema),
      ).or(AddActionReplyAllRequestSchema),
    ).or(AddActionAliasRequestSchema)['~standard'],
  },
  response: { '~standard': AddActionResponseSchema['~standard'] },
})

export const putActionsActionHandler = defineHandler({
  param: { '~standard': type({ action: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                    AddActionWebhookRequestSchema,
                  ),
                ).or(AddActionDaemonRequestSchema),
              ).or(AddActionSendRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionForwardRequestSchema),
        ).or(AddActionReplyRequestSchema),
      ).or(AddActionReplyAllRequestSchema),
    ).or(AddActionAliasRequestSchema)['~standard'],
  },
  response: { '~standard': KeySchema['~standard'] },
})

export const deleteActionsActionHandler = defineHandler({
  param: { '~standard': type({ action: 'string' })['~standard'] },
})

export const getAddressesHandler = defineHandler({
  response: { '~standard': GetAllAddressesResponseSchema['~standard'] },
})

export const postAddressesHandler = defineHandler({
  json: { '~standard': AddAddressRequestSchema['~standard'] },
})

export const deleteAddressesAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
})

export const getAddressesAddressKeysHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': GetAllKeysResponseSchema['~standard'] },
})

export const postAddressesAddressKeysHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  json: { '~standard': AddKeyRequestSchema['~standard'] },
  response: { '~standard': AddKeyResponseSchema['~standard'] },
})

export const getAddressesAddressKeysKeyHandler = defineHandler({
  param: { '~standard': type({ address: 'string', key: 'string' })['~standard'] },
  response: { '~standard': KeySchema['~standard'] },
})

export const putAddressesAddressKeysKeyHandler = defineHandler({
  param: { '~standard': type({ address: 'string', key: 'string' })['~standard'] },
  json: { '~standard': UpdateKeyRequestSchema['~standard'] },
  response: { '~standard': KeySchema['~standard'] },
})

export const deleteAddressesAddressKeysKeyHandler = defineHandler({
  param: { '~standard': type({ address: 'string', key: 'string' })['~standard'] },
})

export const getDaemonsDaemonTokenHandler = defineHandler({
  param: { '~standard': type({ daemon: 'string' })['~standard'] },
  response: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getDomainsHandler = defineHandler({
  response: { '~standard': GetAllDomainsResponseSchema['~standard'] },
})

export const postDomainsHandler = defineHandler({
  json: { '~standard': AddDomainRequestSchema['~standard'] },
  response: { '~standard': DomainResponseSchema['~standard'] },
})

export const getDomainsVerifyDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  response: { '~standard': DomainResponseSchema['~standard'] },
})

export const postDomainsVerifyDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  response: { '~standard': CheckDomainVerifySchema['~standard'] },
})

export const deleteDomainsDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
})

export const getInputsHandler = defineHandler({
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': GetAllInputsResponseSchema['~standard'] },
})

export const getIntegrationsHandler = defineHandler({
  response: { '~standard': GetAllIntegrationsResponseSchema['~standard'] },
})

export const deleteIntegrationsIntegrationHandler = defineHandler({
  param: { '~standard': type({ integration: 'string' })['~standard'] },
})

export const postSendHandler = defineHandler({
  json: { '~standard': SendRequestSchema['~standard'] },
})

export const getTriggersHandler = defineHandler({
  response: { '~standard': GetAllTriggersResponseSchema['~standard'] },
})

export const postTriggersHandler = defineHandler({
  json: { '~standard': AddTriggerRequestSchema['~standard'] },
  response: { '~standard': AddTriggerResponseSchema['~standard'] },
})

export const putTriggersTriggerHandler = defineHandler({
  param: { '~standard': type({ trigger: 'string' })['~standard'] },
  json: { '~standard': AddTriggerRequestSchema['~standard'] },
})

export const deleteTriggersTriggerHandler = defineHandler({
  param: { '~standard': type({ trigger: 'string' })['~standard'] },
})

export const getUserHandler = defineHandler({ response: { '~standard': UserSchema['~standard'] } })

export const putUserHandler = defineHandler({
  json: { '~standard': UpdateUserRequestSchema['~standard'] },
})

export const getVerificationsHandler = defineHandler({
  response: { '~standard': GetAllVerificationsResponseSchema['~standard'] },
})

export const postVerificationsHandler = defineHandler({
  json: {
    '~standard': type(AddEmailVerificationRequestSchema).or(AddSmsVerificationRequestSchema)[
      '~standard'
    ],
  },
  response: { '~standard': AddVerificationResponseSchema['~standard'] },
})

export const postVerificationsVerificationVerifyHandler = defineHandler({
  param: { '~standard': type({ verification: 'string' })['~standard'] },
  json: { '~standard': type(VerifyEmailRequestSchema).or(VerifySmsRequestSchema)['~standard'] },
})

export const getWorkflowsHandler = defineHandler({
  response: { '~standard': GetAllWorkflowsResponseSchema['~standard'] },
})

export const postWorkflowsHandler = defineHandler({
  json: { '~standard': AddWorkflowRequestSchema['~standard'] },
})

export const postWorkflowsSetHandler = defineHandler({
  json: { '~standard': SetWorkflowRequestSchema['~standard'] },
})

export const putWorkflowsWorkflowHandler = defineHandler({
  param: { '~standard': type({ workflow: 'string' })['~standard'] },
  json: { '~standard': AddWorkflowRequestSchema['~standard'] },
})

export const deleteWorkflowsWorkflowHandler = defineHandler({
  param: { '~standard': type({ workflow: 'string' })['~standard'] },
})

export const getWorkspacesHandler = defineHandler({
  response: { '~standard': GetAllWorkspacesResponseSchema['~standard'] },
})

export const postWorkspacesHandler = defineHandler({
  json: { '~standard': AddWorkspaceRequestSchema['~standard'] },
})
