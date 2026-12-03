import { t, type UnwrapSchema } from 'elysia'
import { IpPoolResponseSchema } from '../../components/schemas'

export const IpsModel = {
  GET_ipsQuery: t.Object({
    ip: t.Optional(t.String()),
    exclude_whitelabels: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    subuser: t.Optional(t.String()),
    sort_by_direction: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
  }),
  GET_ipsResponse200: t.Array(
    t.Object({
      assigned_at: t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The date that the IP address was assigned to the user.',
        }),
        t.Null(),
      ]),
      ip: t.String({ description: 'An IP address.' }),
      pools: t.Array(t.String(), { description: 'The IP pools that this IP has been added to.' }),
      rdns: t.Optional(t.String({ description: 'The reverse DNS record for this IP address.' })),
      start_date: t.Union([
        t.Number({ description: 'The date that the IP address was entered into warmup.' }),
        t.Null(),
      ]),
      subusers: t.Array(t.String(), {
        description: 'The subusers that are able to send email from this IP.',
      }),
      warmup: t.Boolean({ description: 'Indicates if this IP address is currently warming up.' }),
      whitelabeled: t.Boolean({
        description: 'Indicates if this IP address is associated with a reverse DNS record.',
      }),
    }),
  ),
  POST_ipsBody: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        description: 'The amount of IPs to add to the account.',
      }),
      subusers: t.Optional(
        t.Array(t.String(), { description: 'Array of usernames to be assigned a send IP.' }),
      ),
      warmup: t.Optional(
        t.Boolean({ description: 'Whether or not to warmup the IPs being added.', default: false }),
      ),
    },
    {
      example: {
        count: 90323478,
        subusers: ['subuser1', 'subuser2'],
        user_can_send: true,
        warmup: true,
      },
    },
  ),
  POST_ipsResponse201: t.Object({
    ips: t.Array(
      t.Object({
        ip: t.String({ description: 'IP added to account.' }),
        subusers: t.Array(t.String(), { description: 'Array of usernames assigned a send IP.' }),
      }),
      { description: 'List of IP objects.' },
    ),
    remaining_ips: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of IPs that can still be added to the user.',
    }),
    warmup: t.Boolean({ description: 'Whether or not the IPs are being warmed up.' }),
  }),
  GETIpsAssignedResponse200: t.Array(
    t.Object({
      ip: t.String({ description: 'The IP address.' }),
      pools: t.Array(t.String(), {
        description: 'The IP pools that this IP address has been added to.',
      }),
      start_date: t.Integer({
        maximum: 9007199254740991,
        description: 'The start date that this IP address was entered into warmup.',
      }),
      warmup: t.Boolean({ description: 'Indicates if this IP address is currently warming up.' }),
    }),
    { title: 'List all assigned IPs response' },
  ),
  GETIpsPoolsResponse200: t.Array(IpPoolResponseSchema),
  POSTIpsPoolsBody: t.Object(
    { name: t.String({ maxLength: 64, description: 'The name of your new IP pool.' }) },
    { example: { name: 'marketing' } },
  ),
  GETIpsPoolsPoolNameParams: t.Object({ pool_name: t.String() }),
  GETIpsPoolsPoolNameResponse200: t.Object({
    ips: t.Optional(
      t.Array(t.String(), { description: 'The IP addresses that belong to this pool.' }),
    ),
    pool_name: t.Optional(t.String({ maxLength: 64, description: 'The name of the IP pool.' })),
  }),
  GETIpsPoolsPoolNameResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'The name of the error.' })),
          message: t.Optional(
            t.String({
              description: 'A message explaining why the IP addresses could not be listed.',
            }),
          ),
        }),
      ),
    ),
  }),
  PUTIpsPoolsPoolNameParams: t.Object({ pool_name: t.String() }),
  PUTIpsPoolsPoolNameBody: t.Object(
    {
      name: t.Optional(t.String({ maxLength: 64, description: 'The new name for your IP pool.' })),
    },
    { example: { name: 'new_pool_name' } },
  ),
  PUTIpsPoolsPoolNameResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.Unknown()),
          message: t.Optional(
            t.String({
              description:
                'A message explaining why the name of your IP pool could not be updated.',
            }),
          ),
        }),
      ),
    ),
  }),
  DELETEIpsPoolsPoolNameParams: t.Object({ pool_name: t.String() }),
  DELETEIpsPoolsPoolNameResponse204: t.Object({}),
  DELETEIpsPoolsPoolNameResponse404: t.Object({
    error: t.Optional(
      t.String({ description: 'An error explaining why the pool could not be deleted.' }),
    ),
  }),
  POSTIpsPoolsPoolNameIpsParams: t.Object({ pool_name: t.String() }),
  POSTIpsPoolsPoolNameIpsBody: t.Object(
    {
      ip: t.Optional(
        t.String({ description: 'The IP address that you want to add to the named pool.' }),
      ),
    },
    { example: { ip: '0.0.0.0' } },
  ),
  POSTIpsPoolsPoolNameIpsResponse201: t.Object({
    ip: t.String({ description: 'The IP address.' }),
    pools: t.Array(t.String(), {
      description: 'The IP pools that this IP address has been added to.',
    }),
    start_date: t.Integer({
      maximum: 9007199254740991,
      description:
        'A Unix timestamp indicating when the warmup process began for the added IP address.',
    }),
    warmup: t.Boolean({ description: 'Indicates if the IP address is in warmup.' }),
  }),
  POSTIpsPoolsPoolNameIpsResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.Unknown()),
          message: t.Optional(
            t.String({
              description:
                'A message explaining why the IP address could not be added to the IP Pool.',
            }),
          ),
        }),
        { description: 'The error returned.' },
      ),
    ),
  }),
  DELETEIpsPoolsPoolNameIpsIpParams: t.Object({ pool_name: t.String(), ip: t.String() }),
  DELETEIpsPoolsPoolNameIpsIpResponse204: t.Object({}),
  DELETEIpsPoolsPoolNameIpsIpResponse404: t.Object({
    error: t.Optional(
      t.String({
        description:
          'An error explaining why the IP address could not be removed from the IP pool.',
      }),
    ),
  }),
  GETIpsRemainingResponse200: t.Object({
    results: t.Array(
      t.Object({
        period: t.String({ description: 'The length of time until user can add more IPs.' }),
        price_per_ip: t.Number({ description: 'The current cost to add an IP.' }),
        remaining: t.Integer({
          maximum: 9007199254740991,
          description: 'The number of IPs that can still be added to the user.',
        }),
      }),
    ),
  }),
  POSTIpsWarmupBody: t.Object(
    {
      ip: t.Optional(
        t.String({ description: 'The IP address that you want to begin warming up.' }),
      ),
    },
    { example: { ip: '0.0.0.0' } },
  ),
  POSTIpsWarmupResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.Unknown()),
          message: t.Optional(
            t.String({
              description: "A message explaining why the IP couldn't entered into warmup mode.",
            }),
          ),
        }),
        { description: 'The errors that were encountered.' },
      ),
    ),
  }),
  GETIpsWarmupIpAddressParams: t.Object({ ip_address: t.String() }),
  GETIpsWarmupIpAddressResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.Unknown()),
          message: t.Optional(
            t.String({
              description: 'A message explaining why the warmup status could not be retrieved.',
            }),
          ),
        }),
        { description: 'The errors that were encountered.' },
      ),
    ),
  }),
  DELETEIpsWarmupIpAddressParams: t.Object({ ip_address: t.String() }),
  DELETEIpsWarmupIpAddressResponse204: t.Object({}),
  DELETEIpsWarmupIpAddressResponse404: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.Unknown()),
          message: t.Optional(
            t.String({
              description: "A message explaining why the IP couldn't be removed from warmup.",
            }),
          ),
        }),
        { description: 'The errors that were encountered.' },
      ),
    ),
  }),
  GETIpsIpAddressParams: t.Object({ ip_address: t.String() }),
  GETIpsIpAddressResponse200: t.Object({
    ip: t.String({ description: 'The IP address.' }),
    pools: t.Array(t.String(), {
      description: 'The list of IP pools that this IP address belongs to.',
    }),
    rdns: t.String({ description: 'The reverse DNS record for this IP address.' }),
    start_date: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The date that the IP address was entered into warmup.',
      }),
      t.Null(),
    ]),
    subusers: t.Array(t.String(), {
      description: 'The subusers that can send email using this IP address.',
    }),
    warmup: t.Boolean({ description: 'Indicates if this IP address is currently warming up.' }),
    whitelabeled: t.Boolean({
      description: 'Indicates if this IP address is associated with a reverse DNS record.',
    }),
  }),
} as const

export type IpsModel = { [k in keyof typeof IpsModel]: UnwrapSchema<(typeof IpsModel)[k]> }
