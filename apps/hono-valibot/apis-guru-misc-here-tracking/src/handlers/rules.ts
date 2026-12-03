import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/v4',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            ),
          ),
          type: v.pipe(v.literal('utilization'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('detention'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A maximum volume of stock'),
              ),
              minVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A minimum volume of stock'),
              ),
            }),
          ),
          type: v.pipe(v.literal('stock'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          type: v.pipe(v.literal('online'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              after: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
              ),
              before: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
              ),
            }),
          ),
          type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-request-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'x-confirm': v.literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/rules/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            ),
          ),
          type: v.pipe(v.literal('utilization'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('detention'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.pipe(
            v.strictObject({
              durationS: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description('Duration in seconds'),
              ),
            }),
            v.description(
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            ),
          ),
          type: v.pipe(v.literal('dwelling'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          geofenceId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Geofence ID'),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A maximum volume of stock'),
              ),
              minVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('A minimum volume of stock'),
              ),
            }),
          ),
          type: v.pipe(v.literal('stock'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          type: v.pipe(v.literal('online'), v.description('The rule type')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.description('Rule description')),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Rule name')),
          ),
          threshold: v.partial(
            v.strictObject({
              after: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                ),
              ),
              before: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
                v.description(
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                ),
              ),
            }),
          ),
          type: v.pipe(v.literal('shipmentSchedule'), v.description('The rule type')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      v.object({
        ruleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
