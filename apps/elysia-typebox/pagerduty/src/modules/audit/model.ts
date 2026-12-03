import { t, type UnwrapSchema } from 'elysia'

export const AuditModel = {
  listAuditRecordsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    'root_resource_types[]': t.Optional(
      t.UnionEnum(
        ['users', 'teams', 'schedules', 'escalation_policies', 'services', 'ip_allow_lists'],
        { example: 'users', default: undefined },
      ),
    ),
    actor_type: t.Optional(
      t.UnionEnum(['user_reference', 'api_key_reference', 'app_reference'], {
        example: 'user_reference',
        default: undefined,
      }),
    ),
    actor_id: t.Optional(t.String({ example: 'P123456' })),
    method_type: t.Optional(
      t.UnionEnum(['browser', 'oauth', 'api_token', 'identity_provider', 'other'], {
        description:
          'Describes the method used to perform the action:\n\n`browser` -- authenticated user session. Session value is not returned in the `truncated_token` field.\n\n`oauth` -- access token obtained via the OAuth flow. Truncated token value is returned in the `truncated_token` field.\n\n`api_token` -- Pagerduty API token. Truncated token value is returned in the `truncated_token` field.\n\n`identity_provider` -- action performed by an Identity provider on behalf of a user. No value is returned in the `truncated_token` field.\n\n`other` -- Method that does not fall in the predefined categories. Truncated token value MAY be returned in the `truncated_token` field.\n',
        default: undefined,
      }),
    ),
    method_truncated_token: t.Optional(t.String({ example: '3xyz' })),
    'actions[]': t.Optional(
      t.UnionEnum(['create', 'update', 'delete'], {
        description: 'The action executed on the aggregate\n',
        default: undefined,
      }),
    ),
  }),
  listAuditRecordsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listAuditRecordsResponse400: t.Unknown(),
  listAuditRecordsResponse401: t.Unknown(),
  listAuditRecordsResponse402: t.Unknown(),
  listAuditRecordsResponse403: t.Unknown(),
  listAuditRecordsResponse404: t.Unknown(),
  listAuditRecordsResponse429: t.Unknown(),
  listAuditRecordsResponse500: t.Unknown(),
} as const

export type AuditModel = { [k in keyof typeof AuditModel]: UnwrapSchema<(typeof AuditModel)[k]> }
