import { t } from 'elysia'

export const ActionCombineSchema = t.Object({
  createdAt: t.Date(),
  createdBy: t.String(),
  id: t.String(),
  list: t.Optional(t.Array(t.String())),
  name: t.String(),
  owner: t.String(),
})

export const ActionSendSchema = t.Object({
  config: t.Object({
    html: t.Optional(t.String()),
    subject: t.String(),
    text: t.Optional(t.String()),
    type: t.String(),
  }),
  createdAt: t.Date(),
  createdBy: t.String(),
  id: t.String(),
  name: t.String(),
  output: t.String(),
  owner: t.String(),
})

export const AddActionAliasRequestSchema = t.Object({
  config: t.Object({ alias: t.Optional(t.String()), type: t.Optional(t.Literal('alias')) }),
  name: t.String(),
  type: t.Literal('mailscript-email'),
})

export const AddActionCombineRequestSchema = t.Object({
  list: t.Array(t.String()),
  name: t.String(),
})

export const AddActionDaemonRequestSchema = t.Object({
  config: t.Object({ body: t.String(), daemon: t.Optional(t.String()) }),
  name: t.String(),
  type: t.Literal('daemon'),
})

export const AddActionForwardRequestSchema = t.Object({
  config: t.Object({
    forward: t.String(),
    from: t.String(),
    key: t.String(),
    type: t.Literal('forward'),
  }),
  name: t.String(),
  type: t.Literal('mailscript-email'),
})

export const AddActionReplyAllRequestSchema = t.Object({
  config: t.Object({
    from: t.String(),
    html: t.Optional(t.String()),
    key: t.String(),
    text: t.Optional(t.String()),
    type: t.Literal('replyAll'),
  }),
  name: t.String(),
  type: t.Literal('mailscript-email'),
})

export const AddActionReplyRequestSchema = t.Object({
  config: t.Object({
    from: t.String(),
    html: t.Optional(t.String()),
    key: t.String(),
    text: t.Optional(t.String()),
    type: t.Literal('reply'),
  }),
  name: t.String(),
  type: t.Literal('mailscript-email'),
})

export const AddActionResponseSchema = t.Object({ id: t.String() })

export const AddActionSendRequestSchema = t.Object({
  config: t.Object({
    from: t.String(),
    html: t.Optional(t.String()),
    key: t.String(),
    subject: t.String(),
    text: t.Optional(t.String()),
    to: t.Optional(t.String()),
    type: t.Optional(t.Literal('send')),
  }),
  name: t.String(),
  type: t.Literal('mailscript-email'),
})

export const AddActionSmsRequestSchema = t.Object({
  config: t.Object({ number: t.String(), text: t.String() }),
  name: t.String(),
  type: t.Literal('sms'),
})

export const AddActionWebhookRequestSchema = t.Object({
  config: t.Object({
    body: t.String(),
    opts: t.Object({
      headers: t.Object({}),
      method: t.UnionEnum(['POST', 'GET', 'DELETE'], { default: undefined }),
    }),
    url: t.String(),
  }),
  name: t.String(),
  type: t.Literal('webhook'),
})

export const AddAddressRequestSchema = t.Object({ address: t.String() })

export const AddDomainRequestSchema = t.Object({ domain: t.String() })

export const AddEmailVerificationRequestSchema = t.Object({
  email: t.String(),
  type: t.Literal('email'),
})

export const AddKeyRequestSchema = t.Object({
  name: t.String(),
  read: t.Boolean(),
  write: t.Boolean(),
})

export const AddKeyResponseSchema = t.Object({ id: t.Optional(t.String()) })

export const AddSmsVerificationRequestSchema = t.Object({ sms: t.String(), type: t.Literal('sms') })

export const CriteriaSchema = t.Object(
  {
    domain: t.Optional(t.String()),
    from: t.Optional(t.String()),
    hasAttachments: t.Optional(t.Boolean()),
    hasTheWords: t.Optional(t.String()),
    sentTo: t.Optional(t.String()),
    subjectContains: t.Optional(t.String()),
  },
  { minProperties: 1 },
)

export const CriteriaOperandSchema = t.Object(
  { and: t.Optional(t.Array(t.String())), or: t.Optional(t.Array(t.String())) },
  { minProperties: 1 },
)

export const AddTriggerRequestSchema = t.Object({
  criteria: t.Union([CriteriaSchema, CriteriaOperandSchema]),
  name: t.String(),
})

export const AddTriggerResponseSchema = t.Object({ id: t.String() })

export const AddVerificationResponseSchema = t.Object({ id: t.String() })

export const AddWorkflowRequestSchema = t.Object({
  action: t.String(),
  active: t.Optional(t.Boolean()),
  input: t.String(),
  name: t.String(),
  trigger: t.Optional(t.String()),
})

export const AddWorkspaceRequestSchema = t.Object({ workspace: t.String() })

export const AddressSchema = t.Object({
  createdAt: t.Date(),
  createdBy: t.String(),
  displayName: t.Optional(t.String()),
  id: t.String(),
  owner: t.String(),
})

export const CheckDomainVerifySchema = t.Object({ domain: t.String(), success: t.Boolean() })

export const DomainResponseSchema = t.Object({
  domain: t.String(),
  records: t.Array(t.Object({ name: t.String(), type: t.String(), value: t.String() })),
})

export const ErrorResponseSchema = t.Object({ error: t.String() })

export const GetAllActionsResponseSchema = t.Object({
  list: t.Array(t.Union([ActionSendSchema, ActionCombineSchema])),
})

export const GetAllAddressesResponseSchema = t.Object({ list: t.Array(AddressSchema) })

export const GetAllDomainsResponseSchema = t.Object({ id: t.Optional(t.Array(t.String())) })

export const MailscriptEmailInputSchema = t.Object({
  address: t.String(),
  createdAt: t.Date(),
  createdBy: t.String(),
  id: t.String(),
  name: t.String(),
  owner: t.String(),
  type: t.Literal('mailescript-email'),
})

export const GetAllInputsResponseSchema = t.Object({ list: t.Array(MailscriptEmailInputSchema) })

export const IntegrationSchema = t.Object({
  createdAt: t.Date(),
  id: t.String(),
  type: t.Literal('google'),
})

export const GetAllIntegrationsResponseSchema = t.Object({ list: t.Array(IntegrationSchema) })

export const KeySchema = t.Object({
  createdAt: t.Date(),
  createdBy: t.String(),
  id: t.String(),
  name: t.String(),
  read: t.Boolean(),
  write: t.Boolean(),
})

export const GetAllKeysResponseSchema = t.Object({ list: t.Array(KeySchema) })

export const TriggerSchema = t.Object({
  createdAt: t.Date(),
  createdBy: t.String(),
  criteria: CriteriaSchema,
  displayName: t.Optional(t.String()),
  id: t.String(),
  name: t.String(),
  owner: t.String(),
})

export const GetAllTriggersResponseSchema = t.Object({ list: t.Array(TriggerSchema) })

export const VerificationEmailSchema = t.Object({
  email: t.Optional(t.String()),
  id: t.Optional(t.String()),
  type: t.Optional(t.Literal('email')),
  verified: t.Optional(t.Boolean()),
  verifiedAt: t.Optional(t.Date()),
  verifiedBy: t.Optional(t.String()),
})

export const VerificationSmsSchema = t.Object({
  id: t.Optional(t.String()),
  sms: t.Optional(t.String()),
  type: t.Optional(t.Literal('sms')),
  verified: t.Optional(t.Boolean()),
  verifiedAt: t.Optional(t.Date()),
  verifiedBy: t.Optional(t.String()),
})

export const GetAllVerificationsResponseSchema = t.Object({
  list: t.Array(t.Union([VerificationEmailSchema, VerificationSmsSchema])),
})

export const WorkflowSchema = t.Object({
  action: t.String(),
  active: t.Optional(t.Boolean()),
  createdAt: t.Date(),
  createdBy: t.String(),
  id: t.String(),
  input: t.String(),
  name: t.String(),
  owner: t.String(),
  trigger: t.String(),
})

export const GetAllWorkflowsResponseSchema = t.Object({ list: t.Array(WorkflowSchema) })

export const WorkspaceSchema = t.Object({
  createdAt: t.Date(),
  createdBy: t.String(),
  id: t.String(),
  owner: t.String(),
})

export const GetAllWorkspacesResponseSchema = t.Object({ list: t.Array(WorkspaceSchema) })

export const KeyValuePairSchema = t.Object({ key: t.String(), value: t.String() })

export const SendRequestSchema = t.Object({
  from: t.String(),
  html: t.Optional(t.String()),
  subject: t.String(),
  text: t.Optional(t.String()),
  to: t.String(),
})

export const SetWorkflowRequestSchema = t.Object({
  id: t.Optional(t.String()),
  pairs: t.Optional(t.Array(KeyValuePairSchema)),
})

export const UpdateKeyRequestSchema = t.Object({
  name: t.String(),
  read: t.Boolean(),
  write: t.Boolean(),
})

export const UpdateUserRequestSchema = t.Object({ displayName: t.String() })

export const UserSchema = t.Object({
  createdAt: t.Date(),
  displayName: t.String(),
  email: t.String(),
  id: t.String(),
  photoURL: t.Optional(t.String()),
})

export const VerifyEmailRequestSchema = t.Object({ code: t.String(), email: t.String() })

export const VerifySmsRequestSchema = t.Object({ code: t.String(), sms: t.String() })
