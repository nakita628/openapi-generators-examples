import { t, type UnwrapSchema } from 'elysia'

export const AccessSettingsModel = {
  GETAccessSettingsActivityQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
  GETAccessSettingsActivityHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAccessSettingsActivityResponse200: t.Object({
    result: t.Array(
      t.Object({
        allowed: t.Boolean({
          description: 'Indicates if the IP address was granted access to the account.',
        }),
        auth_method: t.String({
          description: 'The authentication method used when attempting access.',
        }),
        first_at: t.Integer({
          maximum: 9007199254740991,
          description: 'A Unix timestamp indicating when the first access attempt was made.',
        }),
        ip: t.String({ description: 'The IP addressed used during the access attempt.' }),
        last_at: t.Integer({
          maximum: 9007199254740991,
          description: 'A Unix timestamp indicating when the most recent access attempt was made',
        }),
        location: t.String({
          description: 'The geographic location from which the access attempt originated.',
        }),
      }),
      {
        description: 'An array containing the IPs that recently attempted to access your account.',
      },
    ),
  }),
  GETAccessSettingsActivityResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETAccessSettingsWhitelistHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETAccessSettingsWhitelistResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTAccessSettingsWhitelistHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTAccessSettingsWhitelistBody: t.Object(
    {
      ips: t.Array(
        t.Object({ ip: t.String({ description: 'An IP address that you want to allow.' }) }),
        { description: 'An array containing the IP(s) you want to allow.' },
      ),
    },
    { example: { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] } },
  ),
  POSTAccessSettingsWhitelistResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  DELETEAccessSettingsWhitelistHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAccessSettingsWhitelistBody: t.Object(
    {
      ids: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), {
          description:
            'An array of the IDs of the IP address that you want to remove from your allow list.',
        }),
      ),
    },
    { example: { ids: [1, 2, 3] } },
  ),
  DELETEAccessSettingsWhitelistResponse204: t.Object({}),
  DELETEAccessSettingsWhitelistResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETAccessSettingsWhitelistRuleIdParams: t.Object({ rule_id: t.String() }),
  GETAccessSettingsWhitelistRuleIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAccessSettingsWhitelistRuleIdParams: t.Object({ rule_id: t.String() }),
  DELETEAccessSettingsWhitelistRuleIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEAccessSettingsWhitelistRuleIdResponse204: t.Object({}),
} as const

export type AccessSettingsModel = {
  [k in keyof typeof AccessSettingsModel]: UnwrapSchema<(typeof AccessSettingsModel)[k]>
}
