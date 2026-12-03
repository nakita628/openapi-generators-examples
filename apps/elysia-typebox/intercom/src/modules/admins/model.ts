import { t, type UnwrapSchema } from 'elysia'

export const AdminsModel = {
  setAwayAdminParams: t.Object({ admin_id: t.Integer({ maximum: 9007199254740991 }) }),
  setAwayAdminHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  setAwayAdminBody: t.Object({
    away_mode_enabled: t.Boolean({
      example: true,
      description:
        'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
    }),
    away_mode_reassign: t.Boolean({
      example: false,
      description: 'Set to "true" to assign any new conversation replies to your default inbox.',
    }),
    away_status_reason_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 12345,
        description:
          "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
      }),
    ),
  }),
  listActivityLogsQuery: t.Object({
    created_at_after: t.Optional(t.String()),
    created_at_before: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listActivityLogsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  searchActivityLogsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  searchActivityLogsBody: t.Object({
    created_at_after: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1677253093,
        description:
          'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
      }),
    ),
    created_at_before: t.Optional(
      t.Integer({
        format: 'date-time',
        maximum: 9007199254740991,
        example: 1677861493,
        description:
          'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
      }),
    ),
    event_types: t.Optional(
      t.Array(t.String(), {
        example: ['app_name_change', 'message_state_change'],
        description:
          'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The page number of results to return.',
        default: 1,
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 250,
        example: 20,
        description: 'The number of results per page. Must be between 1 and 250.',
        default: 20,
      }),
    ),
  }),
  listActivityLogEventTypesHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  listAdminsQuery: t.Object({ display_avatar: t.Optional(t.Boolean()) }),
  listAdminsHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  retrieveAdminParams: t.Object({ admin_id: t.Integer({ maximum: 9007199254740991 }) }),
  retrieveAdminHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  removeAdminQuery: t.Object({
    admin_id: t.Integer({ maximum: 9007199254740991 }),
    reassign_messages_admin_id: t.Integer({ maximum: 9007199254740991 }),
    reassign_owner_admin_id: t.Integer({ maximum: 9007199254740991 }),
    reassign_articles_author_id: t.Integer({ maximum: 9007199254740991 }),
    reassign_conversations_admin_id: t.Integer({ maximum: 9007199254740991 }),
    reassign_replies_teams: t.Optional(
      t.Array(
        t.Object({
          team_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 789 })),
          assignee_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 456 })),
        }),
      ),
    ),
  }),
  removeAdminHeaders: t.Object({
    'intercom-version': t.Optional(
      t.UnionEnum(
        [
          '1.0',
          '1.1',
          '1.2',
          '1.3',
          '1.4',
          '2.0',
          '2.1',
          '2.2',
          '2.3',
          '2.4',
          '2.5',
          '2.6',
          '2.7',
          '2.8',
          '2.9',
          '2.10',
          '2.11',
          '2.12',
          '2.13',
          '2.14',
          '2.15',
          '2.16',
          '2.17',
        ],
        {
          example: '2.17',
          description:
            'Intercom API version.</br>If you omit the header, the API uses the version set in your app package, and 1.0 if none is set.',
          default: undefined,
        },
      ),
    ),
  }),
  removeAdminResponse200: t.Object({
    id: t.Optional(
      t.String({ example: '123', description: 'The unique identifier of the removed admin.' }),
    ),
    object: t.Optional(t.Literal('admin', { example: 'admin' })),
    removed: t.Optional(
      t.Literal('true', {
        example: 'true',
        description: 'Whether the admin was removed. Returned as the string `"true"`.',
      }),
    ),
  }),
} as const

export type AdminsModel = { [k in keyof typeof AdminsModel]: UnwrapSchema<(typeof AdminsModel)[k]> }
