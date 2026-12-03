import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z
            .strictObject({
              durationS: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({ description: 'Duration in seconds' }),
            })
            .meta({
              description:
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            }),
          type: z.literal('utilization').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z
            .strictObject({
              durationS: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({ description: 'Duration in seconds' }),
            })
            .meta({
              description:
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            }),
          type: z.literal('detention').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z
            .strictObject({
              durationS: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({ description: 'Duration in seconds' }),
            })
            .meta({
              description:
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            }),
          type: z.literal('dwelling').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            maxVolume: z
              .int()
              .min(0)
              .meta({ description: 'A maximum volume of stock' })
              .exactOptional(),
            minVolume: z
              .int()
              .min(0)
              .meta({ description: 'A minimum volume of stock' })
              .exactOptional(),
          }),
          type: z.literal('stock').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          type: z.literal('online').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            after: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              })
              .exactOptional(),
            before: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              })
              .exactOptional(),
          }),
          type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/rules/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z
            .strictObject({
              durationS: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({ description: 'Duration in seconds' }),
            })
            .meta({
              description:
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            }),
          type: z.literal('utilization').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z
            .strictObject({
              durationS: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({ description: 'Duration in seconds' }),
            })
            .meta({
              description:
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            }),
          type: z.literal('detention').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z
            .strictObject({
              durationS: z
                .int()
                .min(0)
                .max(2147483647)
                .meta({ description: 'Duration in seconds' }),
            })
            .meta({
              description:
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            }),
          type: z.literal('dwelling').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          geofenceId: z.uuid().meta({ description: 'Geofence ID' }),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            maxVolume: z
              .int()
              .min(0)
              .meta({ description: 'A maximum volume of stock' })
              .exactOptional(),
            minVolume: z
              .int()
              .min(0)
              .meta({ description: 'A minimum volume of stock' })
              .exactOptional(),
          }),
          type: z.literal('stock').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          type: z.literal('online').meta({ description: 'The rule type' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Rule name' }).exactOptional(),
          threshold: z.strictObject({
            after: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              })
              .exactOptional(),
            before: z
              .int()
              .min(0)
              .max(2147483647)
              .meta({
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              })
              .exactOptional(),
          }),
          type: z.literal('shipmentSchedule').meta({ description: 'The rule type' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      z.object({ ruleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
