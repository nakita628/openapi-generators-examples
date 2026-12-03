import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metadataHandler = new Hono()
  .post(
    '/metadata/v2/devices/batch',
    sValidator(
      'query',
      type({
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/devices/:trackingId',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/devices/:trackingId',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/devices/:trackingId',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/v2/geofences/batch',
    sValidator(
      'query',
      type({
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator('json', type(type('string.uuid').describe('Geofence ID')).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/geofences/:geofenceId',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/geofences/:geofenceId',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/geofences/:geofenceId',
    sValidator('param', type({ geofenceId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/metadata/v2/sensorRules/batch',
    sValidator(
      'query',
      type({
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator('json', type(type('string.uuid').describe('Sensor rule ID')).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/sensorRules/:sensorRuleId',
    sValidator(
      'param',
      type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/sensorRules/:sensorRuleId',
    sValidator(
      'param',
      type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/sensorRules/:sensorRuleId',
    sValidator(
      'param',
      type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata/v2/version', (c) => { throw new Error('Not implemented') })
