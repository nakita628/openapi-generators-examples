import { t, type UnwrapSchema } from 'elysia'

export const AssignedUsersModel = {
  getAssignedUsersParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WhatsApp-Business-Account-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getAssignedUsersQuery: t.Object({
    business: t.String({ pattern: '^[0-9]+$' }),
    fields: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  getAssignedUsersHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  addAssignedUserParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WhatsApp-Business-Account-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  addAssignedUserHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  addAssignedUserBody: t.Object({
    user: t.String({
      pattern: '^[0-9]+$',
      example: '2345678901234567',
      description:
        'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
    }),
    tasks: t.ArrayQuery(
      t.UnionEnum(
        [
          'MANAGE',
          'DEVELOP',
          'MANAGE_TEMPLATES',
          'MANAGE_PHONE',
          'VIEW_COST',
          'MANAGE_EXTENSIONS',
          'VIEW_PHONE_ASSETS',
          'MANAGE_PHONE_ASSETS',
          'VIEW_TEMPLATES',
          'VIEW_INSIGHTS',
          'RECEIVE_INCOMING_MESSAGES',
          'MANAGE_BILLING',
          'MANAGE_USERS',
          'MESSAGING',
          'FULL_CONTROL',
        ],
        {
          example: 'MANAGE',
          description: 'Granular permission tasks for WhatsApp Business Account access',
          default: undefined,
        },
      ),
      {
        minItems: 1,
        maxItems: 16,
        example: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES'],
        description:
          'Array of permission tasks to grant to the user. These tasks determine\nwhat actions the user can perform on the WhatsApp Business Account.\n',
      },
    ),
  }),
  removeAssignedUserParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WhatsApp-Business-Account-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  removeAssignedUserHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  removeAssignedUserBody: t.Object({
    user: t.String({
      pattern: '^[0-9]+$',
      example: '2345678901234567',
      description:
        'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
    }),
  }),
} as const

export type AssignedUsersModel = {
  [k in keyof typeof AssignedUsersModel]: UnwrapSchema<(typeof AssignedUsersModel)[k]>
}
