import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registryHandler = new Hono()
  .get(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      type({
        deviceOrExternalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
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
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      type({
        deviceOrExternalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
      }),
    ),
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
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
      type({
        'ownerAppId?': type('string')
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .describe(
            "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      type({
        deviceOrExternalId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Device ID of a provisioned device'),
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
  .get('/registry/v2/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/licenses',
    sValidator(
      'query',
      type({
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe('Start of returned block from a list. Default 0.'),
        'endIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe('End of returned block from a list. Default 100.'),
        'projectIds?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe(
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                      ),
                  ).array(),
                )
                  .and(type('1 <= unknown[] <= 20'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              )
              .describe('Project id list'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'projectTypes?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe('Project type'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    type("'indoor' | 'tracking' | 'trackingAzure' | 'lastmile'").describe(
                      'Project type',
                    ),
                  ).array(),
                )
                  .and(type('1 <= unknown[] <= 4'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              )
              .describe('Project types array'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/registry/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/:appId/devices',
    sValidator(
      'param',
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v2/:appId/devices',
    sValidator(
      'param',
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'autoclaim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type({
          count: type('number.integer >= 1 & number.integer <= 1000').describe(
            'Number of device credentials requested',
          ),
        }),
      ).or(
        type({
          devices: type(
            type(
              type({
                'id?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('The external ID for the device'),
              }),
            ).array(),
          ).and(type('1 <= unknown[] <= 100')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:appId/licenseCount',
    sValidator(
      'param',
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v2/:appId/one-device',
    sValidator(
      'param',
      type({
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'autoclaim?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:jobId/results',
    sValidator('param', type({ jobId: 'string.uuid' })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:jobId/status',
    sValidator('param', type({ jobId: 'string.uuid' })),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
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
  .delete(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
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
    '/registry/v4/resources/:resourceType/find',
    sValidator(
      'param',
      type({
        resourceType: "'device' | 'geofence' | 'location' | 'rule' | 'sensorRule' | 'shipment'",
      }),
    ),
    sValidator(
      'query',
      type({
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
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
      type({
        filters: type(
          type(
            type(type({ key: "'onlyShipments' | 'onlyShipmentPlans'", '+': 'reject' })).or(
              type({
                key: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('aliasType|labelKey'),
                storage: "'aliases' | 'labels'",
                value: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('value with wildcards'),
                '+': 'reject',
              }),
            ),
          ).array(),
        ).and(type('1 <= unknown[] <= 10')),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
