import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const Schema1Schema = z.object({
  location: z.string().exactOptional(),
  manufacturer: z.string().exactOptional(),
  model: z.string().exactOptional(),
  protocol: z.string().exactOptional(),
  public: z.boolean().exactOptional(),
})

export type Schema1 = z.infer<typeof Schema1Schema>

export const IncludeChargestation1ParamsSchema = z.stringbool()
export const IncludeConnector1ParamsSchema = z.stringbool()
export const IncludeDriver1ParamsSchema = z.stringbool()
export const IncludeEvse1ParamsSchema = z.stringbool()
export const IncludeOrganization1ParamsSchema = z.stringbool()
export const IncludeRate1ParamsSchema = z.stringbool()
export const IncludeReservation1ParamsSchema = z.stringbool()
export const IncludeToken1ParamsSchema = z.stringbool()
export const PaginateEnabled1ParamsSchema = z.stringbool().default(true)
export const PaginateLimit1ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(20)
export const PaginatePage1ParamsSchema = z.string()
export const Parameter1ParamsSchema = z.iso.datetime({ offset: true })
export const Parameter2ParamsSchema = z.iso.datetime({ offset: true })
export const Parameter3ParamsSchema = z.iso.datetime({ offset: true })
export const Parameter4ParamsSchema = z.iso.datetime({ offset: true })
export const SortBy1ParamsSchema = z.string().default('createdAt')
export const SortOrder1ParamsSchema = z.enum(['desc', 'asc']).default('desc')

export const Oauth2SecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://auth.edrv.io/authorize',
      scopes: {
        'read:chargestations': 'Read chargestations',
        'read:chargestations/:id': 'Read a chargestation',
        'read:chargestations/:id/connectors': 'Read connectors for a chargestation',
        'read:connectors': 'Read connectors',
        'read:connectors/:id': 'Read a connector',
        'read:drivers': 'Read drivers',
        'read:drivers/:id': 'Read a driver',
        'read:locations': 'Read locations',
        'read:locations/:id': 'Read a location',
        'read:organizations': 'Read organizations',
        'read:organizations/:id': 'Read an organization',
        'read:realtime': 'Read realtime',
        'read:reservations': 'Read reservations',
        'read:reservations/:id': 'Read a reservations',
        'read:stats/:asset/:statistic': 'Read a statistic',
        'read:tokens': 'Read tokens',
        'read:tokens/:id': 'Read a token',
        'read:transactions': 'Read transactions',
        'read:transactions/:id': 'Read a transaction',
        'write:chargestations': 'Write chargestations',
        'write:chargestations/:id': 'Write a chargestation',
        'write:commands/remotestart': 'Write remotestart for commands',
        'write:commands/remotestop': 'Write remotestop for commands',
        'write:commands/reserve': 'Write reserve for commands',
        'write:commands/reset': 'Write reset for commands',
        'write:commands/unlockconnector': 'Write unlockconnector for commands',
        'write:connectors': 'Write connectors',
        'write:connectors/:id': 'Write a connector',
        'write:drivers': 'Write drivers',
        'write:drivers/:id': 'Write a driver',
        'write:locations': 'Write locations',
        'write:locations/:id': 'Write a location',
        'write:organizations': 'Write organizations',
        'write:organizations/:id': 'Writen an organization',
        'write:reservations': 'Write reservations',
        'write:reservations/:id': 'Write a reservation',
        'write:tokens': 'Write tokens',
        'write:tokens/:id': 'Write a token',
        'write:transactions': 'Write transactions',
        'write:transactions/:id': 'Write a transactions',
      },
    },
  },
  type: 'oauth2',
}

export const getV1ChargestationsHandler = defineHandler({
  query: z.object({
    organization: z.string().exactOptional(),
    location: z.string().exactOptional(),
    online: z.stringbool().exactOptional(),
    active: z.stringbool().exactOptional(),
    public: z.stringbool().exactOptional(),
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_location: z.stringbool().exactOptional(),
    include_evses: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const postV1ChargestationsHandler = defineHandler({
  json: Schema1Schema,
  response: z.object({
    chargestation: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const getV1ChargestationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_location: z.stringbool().exactOptional(),
    include_evses: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const deleteV1ChargestationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1ChargestationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: Schema1Schema,
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1ChargestationsIdConnectorsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_evse: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const getV1CommandsHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_chargestation: z.stringbool().exactOptional(),
    include_driver: z.stringbool().exactOptional(),
    include_transaction: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const postV1CommandsCancelreservationHandler = defineHandler({
  json: z.object({ reservation: z.string().exactOptional() }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const postV1CommandsChargingscheduleHandler = defineHandler({
  json: z.object({
    connector: z.string().exactOptional(),
    schedule: z
      .array(
        z.object({
          endDate: z.string().exactOptional(),
          limit: z.number().exactOptional(),
          startDate: z.string().exactOptional(),
          unit: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  }),
  response: z.object({
    command: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const deleteV1CommandsChargingscheduleHandler = defineHandler({
  json: z.object({ id: z.string().exactOptional() }),
  response: z.object({
    command: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const postV1CommandsRemotestartHandler = defineHandler({
  json: z.object({
    chargestation: z.string().exactOptional(),
    connector: z.string().exactOptional(),
    driver: z.string().exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: z.object({
    command: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const postV1CommandsRemotestopHandler = defineHandler({
  json: z.object({
    chargestation: z.string().exactOptional(),
    driver: z.string().exactOptional(),
    transaction: z.string().exactOptional(),
  }),
})

export const postV1CommandsReserveHandler = defineHandler({
  json: z.object({
    chargestation: z.string().exactOptional(),
    connector: z.string().exactOptional(),
    driver: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: z.object({
    command: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const postV1CommandsResetHandler = defineHandler({
  json: z.object({ chargestation: z.string().exactOptional(), type: z.string().exactOptional() }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const postV1CommandsUnlockconnectorHandler = defineHandler({
  json: z.object({
    chargestation: z.string().exactOptional(),
    connector: z.string().exactOptional(),
  }),
  response: z.object({
    command: z.object({}).exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const getV1CommandsIdVariablesHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1CommandsIdVariablesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    value: z.string().exactOptional(),
    variable: z
      .enum([
        'MeterValueSampleInterval',
        'HeartbeatInterval',
        'ConnectionTimeOut',
        'WebSocketPingInterval',
        'TransactionMessageRetryInterval',
        'TransactionMessageAttempts',
      ])
      .exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1ConfigurationsHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
  }),
})

export const postV1ConfigurationsHandler = defineHandler({
  json: z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1ConfigurationsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1ConnectorsHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_evse: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
    include_rate: z.stringbool().exactOptional(),
  }),
})

export const postV1ConnectorsHandler = defineHandler({
  json: z.object({
    chargestation: z.string().exactOptional(),
    format: z.string().exactOptional(),
    power: z.int().exactOptional(),
    power_type: z.string().exactOptional(),
    rate: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1ConnectorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_evse: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
    include_rate: z.stringbool().exactOptional(),
  }),
})

export const deleteV1ConnectorsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1ConnectorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    chargestation: z.string().exactOptional(),
    format: z.string().exactOptional(),
    power: z.int().exactOptional(),
    power_type: z.string().exactOptional(),
    rate: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1DriversHandler = defineHandler({
  query: z.object({
    active: z.stringbool().exactOptional(),
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_tokens: z.stringbool().exactOptional(),
    include_group: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const postV1DriversHandler = defineHandler({
  json: z.object({
    active: z.boolean().default(true).exactOptional(),
    address: z
      .object({
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        streetAndNumber: z.string().exactOptional(),
      })
      .exactOptional(),
    email: z.string().exactOptional(),
    firstname: z.string(),
    lastname: z.string(),
    phone: z
      .object({
        home: z.string().exactOptional(),
        mobile: z.string().exactOptional(),
        work: z.string().exactOptional(),
      })
      .exactOptional(),
    source: z.enum(['physical', 'slack', 'telegram', 'sms']),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1DriversIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_tokens: z.stringbool().exactOptional(),
    include_group: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const deleteV1DriversIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1DriversIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    active: z.boolean().exactOptional(),
    address: z
      .object({
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        streetAndNumber: z.string().exactOptional(),
      })
      .exactOptional(),
    email: z.string().exactOptional(),
    firstname: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
    phone: z
      .object({
        home: z.string().exactOptional(),
        mobile: z.string().exactOptional(),
        work: z.string().exactOptional(),
      })
      .exactOptional(),
    source: z.string().exactOptional(),
    tokens: z.array(z.any()).exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const getV1LocationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_chargestations: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const deleteV1LocationIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1LocationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    active: z.boolean().default(true).exactOptional(),
    address: z
      .object({
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        state: z.string().exactOptional(),
        streetAndNumber: z.string().exactOptional(),
      })
      .exactOptional(),
    chargestations: z.array(z.any()).exactOptional(),
    coordinates: z
      .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
      .exactOptional(),
    openingHours: z
      .object({
        '0': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        '1': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        '2': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        '3': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        '4': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        '5': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        '6': z
          .array(
            z.object({
              endTime: z.string().exactOptional(),
              startTime: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    operatorName: z.string().exactOptional(),
    timezone: z.string().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const getV1LocationsHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const postV1LocationsHandler = defineHandler({
  json: z.object({
    active: z.boolean().default(true).exactOptional(),
    address: z.object({
      city: z.string().exactOptional(),
      country: z.string().exactOptional(),
      postalCode: z.string().exactOptional(),
      streetAndNumber: z.string().exactOptional(),
    }),
    chargestations: z.array(z.any()).exactOptional(),
    coordinates: z.object({
      latitude: z.number().exactOptional(),
      longitude: z.number().exactOptional(),
    }),
    operatorName: z.string(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1OrganizationsHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_locations: z.stringbool().exactOptional(),
  }),
})

export const getV1OrganizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ include_locations: z.stringbool().exactOptional() }),
})

export const patchV1OrganizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    active: z.boolean().exactOptional(),
    address: z
      .object({
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        postalCode: z.string().exactOptional(),
        streetAndNumber: z.string().exactOptional(),
      })
      .exactOptional(),
    channels: z
      .object({ slack: z.object({}).exactOptional(), telegram: z.object({}).exactOptional() })
      .exactOptional(),
    configurations: z
      .object({
        basicAuthEnabled: z.boolean().exactOptional(),
        basicAuthPassword: z.boolean().exactOptional(),
      })
      .exactOptional(),
    links: z
      .object({
        about: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        support: z.string().exactOptional(),
      })
      .exactOptional(),
    locations: z.array(z.any()).exactOptional(),
    logo: z.string().exactOptional(),
    name: z.string().exactOptional(),
    otp: z.string().exactOptional(),
    stripe_connected_account_id: z.string().exactOptional(),
    stripe_country: z.string().exactOptional(),
    stripe_currency: z.string().exactOptional(),
    stripe_reserve_amount: z.int().exactOptional(),
    support: z
      .object({
        business_hours: z.string().exactOptional(),
        chat: z
          .object({ type: z.string().exactOptional(), value: z.string().exactOptional() })
          .exactOptional(),
        contact_number: z.string().exactOptional(),
        email: z.string().exactOptional(),
      })
      .exactOptional(),
    supportChat: z
      .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
      .exactOptional(),
    theme: z
      .object({
        colors: z
          .object({ primary: z.string().exactOptional(), secondary: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getV1RealtimeHandler = defineHandler({
  header: z.object({ 'sec-websocket-protocol': z.string() }),
})

export const getV1ReservationsHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_chargestation: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const getV1ReservationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_chargestation: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const patchV1ReservationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    connector: z.int().min(1).exactOptional(),
    driver: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    evse: z.int().min(1).exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1TokensHandler = defineHandler({
  query: z.object({
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_driver: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const postV1TokensHandler = defineHandler({
  json: z.object({
    active: z.boolean().default(true),
    channel: z.enum(['physical', 'slack', 'telegram', 'sms']),
    driver: z.string(),
    physicalId: z.string(),
    type: z.string().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const getV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_driver: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const deleteV1TokensIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    active: z.boolean().default(true).exactOptional(),
    channel: z.enum(['physical', 'slack', 'telegram', 'sms']).exactOptional(),
    driver: z.string().exactOptional(),
    physicalId: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const getV1TransactionsHandler = defineHandler({
  query: z.object({
    status: z.enum(['Started', 'Ended']).exactOptional(),
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_chargestation: z.stringbool().exactOptional(),
    include_evse: z.stringbool().exactOptional(),
    include_connector: z.stringbool().exactOptional(),
    include_driver: z.stringbool().exactOptional(),
    include_token: z.stringbool().exactOptional(),
    include_reservation: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
    include_rate: z.stringbool().exactOptional(),
  }),
  response: z.object({
    hasNext: z.boolean().exactOptional(),
    hasPrevious: z.boolean().exactOptional(),
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const getV1TransactionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_chargestation: z.stringbool().exactOptional(),
    include_evse: z.stringbool().exactOptional(),
    include_connector: z.stringbool().exactOptional(),
    include_driver: z.stringbool().exactOptional(),
    include_token: z.stringbool().exactOptional(),
    include_reservation: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
    include_rate: z.stringbool().exactOptional(),
  }),
})

export const getV1TransactionsIdCostHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1VehiclesHandler = defineHandler({
  query: z.object({
    active: z.stringbool().exactOptional(),
    paginate_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(20)
      .exactOptional(),
    paginate_page: z.string().exactOptional(),
    paginate_enabled: z.stringbool().default(true).exactOptional(),
    sort_by: z.string().default('createdAt').exactOptional(),
    sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
    'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
    'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
    include_driver: z.stringbool().exactOptional(),
    include_token: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.array(z.any()).exactOptional(),
  }),
})

export const getV1VehiclesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_driver: z.stringbool().exactOptional(),
    include_token: z.stringbool().exactOptional(),
    include_organization: z.stringbool().exactOptional(),
  }),
})

export const getV1VehiclesIdBatteryHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1VehiclesIdChargeHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postV1VehiclesIdChargeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ action: z.enum(['START', 'STOP']) }),
  response: z.object({
    message: z.string().exactOptional(),
    ok: z.boolean().exactOptional(),
    result: z.object({}).exactOptional(),
  }),
})

export const getV1VehiclesIdLocationHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1VehiclesIdOdometerHandler = defineHandler({ param: z.object({ id: z.string() }) })
