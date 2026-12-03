import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const registryHandler = new Hono()
  .get(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      v.object({
        deviceOrExternalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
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
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      v.object({
        deviceOrExternalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          appId: v.pipe(v.string(), v.minCodePoints(8)),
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
      v.partial(
        v.object({
          ownerAppId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(8)),
            v.description(
              "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      v.object({
        deviceOrExternalId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('Device ID of a provisioned device'),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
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
  .get('/registry/v2/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/licenses',
    sValidator(
      'query',
      v.object({
        startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.description('Start of returned block from a list. Default 0.'),
          v.metadata({ default: 0 }),
        ),
        endIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '100',
          ),
          v.description('End of returned block from a list. Default 100.'),
          v.metadata({ default: 100 }),
        ),
        projectIds: v.optional(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              ),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                    v.description(
                      'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                    ),
                  ),
                ),
                v.minLength(1),
                v.maxLength(20),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Project id list'),
            ),
          ]),
        ),
        projectTypes: v.optional(
          v.union([
            v.pipe(
              v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
              v.description('Project type'),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.picklist(['indoor', 'tracking', 'trackingAzure', 'lastmile']),
                    v.description('Project type'),
                  ),
                ),
                v.minLength(1),
                v.maxLength(4),
                v.check((input) => new Set(input).size === input.length),
              ),
              v.description('Project types array'),
            ),
          ]),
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
  .get('/registry/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/:appId/devices',
    sValidator('param', v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) })),
    sValidator(
      'query',
      v.object({
        pageToken: v.optional(v.string()),
        count: v.pipe(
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
    '/registry/v2/:appId/devices',
    sValidator('param', v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) })),
    sValidator(
      'query',
      v.object({
        autoclaim: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
        v.pipe(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
              v.description('Number of device credentials requested'),
            ),
          }),
          v.metadata({ examples: [{ count: 10 }] }),
        ),
        v.pipe(
          v.object({
            devices: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The external ID for the device'),
                    ),
                  }),
                ),
              ),
              v.minLength(1),
              v.maxLength(100),
            ),
          }),
          v.metadata({
            examples: [{ devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] }],
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:appId/licenseCount',
    sValidator('param', v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) })),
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
    '/registry/v2/:appId/one-device',
    sValidator('param', v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) })),
    sValidator(
      'query',
      v.object({
        autoclaim: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
  .get(
    '/registry/v2/:jobId/results',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        pageToken: v.optional(v.string()),
        count: v.pipe(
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
  .get(
    '/registry/v2/:jobId/status',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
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
  .get(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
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
  .delete(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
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
    '/registry/v4/resources/:resourceType/find',
    sValidator(
      'param',
      v.object({
        resourceType: v.picklist([
          'device',
          'geofence',
          'location',
          'rule',
          'sensorRule',
          'shipment',
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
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
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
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
      v.strictObject({
        filters: v.pipe(
          v.array(
            v.union([
              v.strictObject({ key: v.picklist(['onlyShipments', 'onlyShipmentPlans']) }),
              v.strictObject({
                key: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('aliasType|labelKey'),
                ),
                storage: v.picklist(['aliases', 'labels']),
                value: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('value with wildcards'),
                ),
              }),
            ]),
          ),
          v.minLength(1),
          v.maxLength(10),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
