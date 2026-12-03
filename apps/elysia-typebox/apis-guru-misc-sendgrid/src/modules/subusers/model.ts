import { t, type UnwrapSchema } from 'elysia'
import { SubuserSchema } from '../../components/schemas'

export const SubusersModel = {
  GET_subusersQuery: t.Object({
    username: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GET_subusersResponse200: t.Array(SubuserSchema),
  POST_subusersBody: t.Object(
    {
      email: t.String({ format: 'email', description: 'The email address of the subuser.' }),
      ips: t.Array(t.String({ format: 'ipv4' }), {
        description: 'The IP addresses that should be assigned to this subuser.',
      }),
      password: t.String({
        description: 'The password this subuser will use when logging into SendGrid.',
      }),
      username: t.String({ description: 'The username for this subuser.' }),
    },
    {
      example: {
        email: 'John@example.com',
        ips: ['1.1.1.1', '2.2.2.2'],
        password: 'johns_password',
        username: 'John@example.com',
      },
    },
  ),
  POST_subusersResponse500: t.Object({}),
  GETSubusersReputationsQuery: t.Object({ usernames: t.Optional(t.String()) }),
  GETSubusersReputationsResponse200: t.Array(
    t.Object({
      reputation: t.Number({ description: 'The sender reputation this subuser has attained.' }),
      username: t.String({ description: 'The subuser that has this reputation.f' }),
    }),
  ),
  GETSubusersStatsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
    subusers: t.String(),
    start_date: t.String(),
    end_date: t.Optional(t.String()),
  }),
  GETSubusersStatsMonthlyQuery: t.Object({
    date: t.String(),
    subuser: t.Optional(t.String()),
    sort_by_metric: t.Optional(
      t.UnionEnum(
        [
          'blocks',
          'bounces',
          'clicks',
          'delivered',
          'opens',
          'requests',
          'unique_clicks',
          'unique_opens',
          'unsubscribes',
        ],
        { default: 'delivered' },
      ),
    ),
    sort_by_direction: t.Optional(t.UnionEnum(['desc', 'asc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 5 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  GETSubusersStatsSumsQuery: t.Object({
    sort_by_direction: t.Optional(t.UnionEnum(['desc', 'asc'], { default: 'desc' })),
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 5 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    aggregated_by: t.Optional(t.String()),
    sort_by_metric: t.Optional(t.String({ default: 'delivered' })),
  }),
  DELETESubusersSubuserNameParams: t.Object({ subuser_name: t.String() }),
  DELETESubusersSubuserNameResponse204: t.Object({}),
  PATCHSubusersSubuserNameParams: t.Object({ subuser_name: t.String() }),
  PATCHSubusersSubuserNameBody: t.Object(
    {
      disabled: t.Optional(
        t.Boolean({
          description:
            'Whether or not this subuser is disabled. True means disabled, False means enabled.',
        }),
      ),
    },
    { example: { disabled: false } },
  ),
  PATCHSubusersSubuserNameResponse204: t.Object({}),
  PUTSubusersSubuserNameIpsParams: t.Object({ subuser_name: t.String() }),
  PUTSubusersSubuserNameIpsBody: t.Array(t.String({ format: 'ipv4' }), {
    example: ['127.0.0.1'],
    description: 'The IP addresses you would like to assign to the subuser.',
  }),
  PUTSubusersSubuserNameIpsResponse200: t.Object({
    ips: t.Optional(
      t.Array(t.String({ format: 'ipv4' }), {
        description: 'The IP addresses that are assigned to the subuser.',
      }),
    ),
  }),
  GETSubusersSubuserNameMonitorParams: t.Object({ subuser_name: t.String() }),
  PUTSubusersSubuserNameMonitorParams: t.Object({ subuser_name: t.String() }),
  POSTSubusersSubuserNameMonitorParams: t.Object({ subuser_name: t.String() }),
  DELETESubusersSubuserNameMonitorParams: t.Object({ subuser_name: t.String() }),
  DELETESubusersSubuserNameMonitorResponse204: t.Object({}),
  GETSubusersSubuserNameStatsMonthlyParams: t.Object({ subuser_name: t.String() }),
  GETSubusersSubuserNameStatsMonthlyQuery: t.Object({
    date: t.String(),
    sort_by_metric: t.Optional(t.String({ default: 'delivered' })),
    sort_by_direction: t.Optional(t.UnionEnum(['desc', 'asc'], { default: 'desc' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 5 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type SubusersModel = {
  [k in keyof typeof SubusersModel]: UnwrapSchema<(typeof SubusersModel)[k]>
}
