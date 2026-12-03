import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { Schema1Schema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/chargestations',
    sValidator(
      'query',
      z.object({
        organization: z.string().exactOptional(),
        location: z.string().exactOptional(),
        online: z.stringbool().exactOptional(),
        active: z.stringbool().exactOptional(),
        public: z.stringbool().exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/chargestations', sValidator('json', Schema1Schema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/chargestations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_location: z.stringbool().exactOptional(),
        include_evses: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/chargestations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/chargestations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', Schema1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/chargestations/:id/connectors',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_evse: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commands',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/cancelreservation',
    sValidator('json', z.object({ reservation: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/chargingschedule',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/commands/chargingschedule',
    sValidator('json', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/remotestart',
    sValidator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/remotestop',
    sValidator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        transaction: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/reserve',
    sValidator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/reset',
    sValidator(
      'json',
      z.object({ chargestation: z.string().exactOptional(), type: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/unlockconnector',
    sValidator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/commands/:id/variables', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/commands/:id/variables',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    sValidator(
      'json',
      z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/configurations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/connectors',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors',
    sValidator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        format: z.string().exactOptional(),
        power: z.int().exactOptional(),
        power_type: z.string().exactOptional(),
        rate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_evse: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
        include_rate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/connectors/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/connectors/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        format: z.string().exactOptional(),
        power: z.int().exactOptional(),
        power_type: z.string().exactOptional(),
        rate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drivers',
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/drivers',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drivers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_tokens: z.stringbool().exactOptional(),
        include_group: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/drivers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/drivers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/location/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_chargestations: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/location/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/location/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locations',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/locations',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ include_locations: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
              .object({
                primary: z.string().exactOptional(),
                secondary: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/realtime',
    sValidator('header', z.object({ 'sec-websocket-protocol': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_chargestation: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reservations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        connector: z.int().min(1).exactOptional(),
        driver: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        evse: z.int().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    sValidator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens',
    sValidator(
      'json',
      z.object({
        active: z.boolean().default(true),
        channel: z.enum(['physical', 'slack', 'telegram', 'sms']),
        driver: z.string(),
        physicalId: z.string(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_driver: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tokens/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/v1/tokens/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        active: z.boolean().default(true).exactOptional(),
        channel: z.enum(['physical', 'slack', 'telegram', 'sms']).exactOptional(),
        driver: z.string().exactOptional(),
        physicalId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions',
    sValidator(
      'query',
      z.object({
        status: z.enum(['Started', 'Ended']).exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_chargestation: z.stringbool().exactOptional(),
        include_evse: z.stringbool().exactOptional(),
        include_connector: z.stringbool().exactOptional(),
        include_driver: z.stringbool().exactOptional(),
        include_token: z.stringbool().exactOptional(),
        include_reservation: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
        include_rate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/transactions/:id/cost', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/vehicles',
    sValidator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        include_driver: z.stringbool().exactOptional(),
        include_token: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/vehicles/:id/battery', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/vehicles/:id/charge', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/vehicles/:id/charge',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ action: z.enum(['START', 'STOP']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/vehicles/:id/location', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/vehicles/:id/odometer', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
