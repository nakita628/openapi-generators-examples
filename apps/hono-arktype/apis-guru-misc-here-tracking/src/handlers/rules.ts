import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rulesHandler = new Hono()
  .get(
    '/rules/v4',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rules/v4',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                  ),
                  type: type("'utilization'").describe('The rule type'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                  ),
                  type: type("'detention'").describe('The rule type'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Duration in seconds',
                  ),
                  '+': 'reject',
                }).describe(
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                ),
                type: type("'dwelling'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              geofenceId: type('string.uuid').describe('Geofence ID'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                '+': 'reject',
              }),
              type: type("'stock'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            type: type("'online'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            ),
            'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            ),
            '+': 'reject',
          }),
          type: type("'shipmentSchedule'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid', 'x-confirm': "'true'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/rules/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                  ),
                  type: type("'utilization'").describe('The rule type'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                  ),
                  type: type("'detention'").describe('The rule type'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Duration in seconds',
                  ),
                  '+': 'reject',
                }).describe(
                  'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                ),
                type: type("'dwelling'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              geofenceId: type('string.uuid').describe('Geofence ID'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              threshold: type({
                'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                '+': 'reject',
              }),
              type: type("'stock'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            type: type("'online'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Rule name'),
          threshold: type({
            'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
            ),
            'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
              'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
            ),
            '+': 'reject',
          }),
          type: type("'shipmentSchedule'").describe('The rule type'),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rules/v4/:ruleId',
    sValidator(
      'param',
      type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
