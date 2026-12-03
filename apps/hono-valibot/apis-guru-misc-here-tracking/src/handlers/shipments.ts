import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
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
        status: v.optional(v.picklist(['pending', 'ongoing', 'completed', 'cancelled'])),
        startedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endedBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endedAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        shipmentPlanId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
            ),
            v.description('Shipment plan ID'),
          ),
        ),
        shipmentId: v.optional(v.string()),
        isSubShipment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                  ),
                ),
              ),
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
  .post(
    '/shipments/v4',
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
        v.pipe(
          v.strictObject({
            autoStart: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Description of the shipment'),
              ),
            ),
            name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('Name of the shipment'),
              ),
            ),
            providedEta: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('ETA for the shipment'),
              ),
            ),
            providedEtd: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('ETD for the shipment'),
              ),
            ),
            ruleIds: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('Must be a valid UUIDv4.\n'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('Array of `ruleId`s to associate with the shipment'),
              ),
            ),
            segments: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Description of the segment'),
                        ),
                      ),
                      destination: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Destination location of this segment'),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description('Name of the segment'),
                        ),
                      ),
                      origin: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Origin location of this segment'),
                      ),
                      providedEta: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('ETA for the segment'),
                        ),
                      ),
                      providedEtd: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('ETD for the segment'),
                        ),
                      ),
                      trackingId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'ID of the tracking device that produces data for this segment',
                          ),
                        ),
                      ),
                      transportMode: v.pipe(
                        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                        v.description('Transport mode of the segment'),
                      ),
                    }),
                    v.description('A segment of a shipment.'),
                    v.metadata({
                      examples: [
                        {
                          description: 'From factory to port',
                          destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                          name: 'Truck transport',
                          origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                          transportMode: 'truck',
                        },
                      ],
                    }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(20),
              ),
              v.description(
                'Array of objects each defining the origin and destination of the segment',
              ),
            ),
            subShipment: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Flag telling if shipment is a subShipment.'),
            ),
          }),
          v.description('Body for creating a shipment'),
          v.metadata({
            examples: [
              {
                autoStart: true,
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                ruleIds: [
                  '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                  '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                ],
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                subShipment: false,
              },
            ],
          }),
        ),
        v.pipe(
          v.strictObject({
            shipmentDeparture: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
                ),
              ),
            ),
            shipmentPlanId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Shipment plan ID'),
            ),
          }),
          v.description('Create shipment from an existing shipment plan'),
          v.metadata({
            examples: [
              {
                shipmentDeparture: '2020-10-23T11:40:01Z',
                shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
              },
            ],
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4',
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
  .get('/shipments/v4/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/plans',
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
        name: v.optional(v.string()),
        shipmentPlanId: v.optional(v.string()),
        locationId: v.optional(v.string()),
        createdBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        isSubShipment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort: v.optional(
          v.union([
            v.pipe(v.string(), v.regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/))),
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
  .post(
    '/shipments/v4/plans',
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
        v.pipe(
          v.strictObject({
            autoStart: v.pipe(
              v.optional(v.boolean(), true),
              v.description(
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(1000)),
                v.description('Description of the shipment'),
              ),
            ),
            name: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(50)),
                v.description('Name of the shipment'),
              ),
            ),
            ruleIds: v.optional(
              v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('Must be a valid UUIDv4.\n'),
                    ),
                  ),
                  v.maxLength(10),
                ),
                v.description('Array of `ruleId`s to associate with the shipment'),
              ),
            ),
            segments: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Description of the segment'),
                        ),
                      ),
                      destination: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Destination location of this segment'),
                      ),
                      durationS: v.optional(
                        v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description('Segment duration in seconds.'),
                        ),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description('Name of the segment'),
                        ),
                      ),
                      origin: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Origin location of this segment'),
                      ),
                      trackingId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'ID of the tracking device that produces data for this segment',
                          ),
                        ),
                      ),
                      transportMode: v.pipe(
                        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                        v.description('Transport mode of the segment'),
                      ),
                    }),
                    v.description('A segment of a shipment.'),
                    v.metadata({
                      examples: [
                        {
                          description: 'From factory to port',
                          destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                          durationS: 28800,
                          name: 'Truck transport',
                          origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                          transportMode: 'truck',
                        },
                      ],
                    }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(20),
              ),
              v.description(
                'Array of objects each defining the origin and destination of the segment',
              ),
            ),
            subShipment: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Flag telling if shipment is a subShipment.'),
            ),
          }),
          v.metadata({
            examples: [
              {
                autoStart: true,
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 10800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    durationS: 129600,
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    durationS: 7200,
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                subShipment: false,
              },
            ],
          }),
        ),
        v.pipe(
          v.strictObject({
            options: v.optional(
              v.pipe(
                v.object({
                  calculateDurationsFrom: v.optional(
                    v.pipe(
                      v.picklist(['actuals', 'providedEstimate', 'calculatedEstimate']),
                      v.description(
                        'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                      ),
                    ),
                  ),
                  copyTrackingIds: v.pipe(
                    v.optional(v.boolean(), false),
                    v.description(
                      'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                    ),
                  ),
                }),
                v.description('Optional parameters for plan creation'),
              ),
            ),
            shipmentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ),
              v.description('Shipment ID'),
            ),
          }),
          v.metadata({
            examples: [
              {
                options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
              },
            ],
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans',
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
  .get(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      v.object({
        shipmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      v.object({
        shipmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId',
    sValidator(
      'param',
      v.object({
        shipmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.strictObject({
            autoStart: v.pipe(
              v.boolean(),
              v.description(
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              ),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the shipment'),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Name of the shipment'),
            ),
            ruleIds: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                v.maxLength(10),
              ),
              v.description('Array of `ruleId`s to associate with the shipment'),
            ),
            subShipment: v.pipe(
              v.boolean(),
              v.description('Flag telling if shipment is a subShipment.'),
            ),
          }),
        ),
        v.description('Body for updating a shipment plan'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    sValidator(
      'param',
      v.object({
        shipmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
        segmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment plan ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    sValidator(
      'param',
      v.object({
        shipmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment plan ID'),
        ),
        segmentPlanId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment plan ID'),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.strictObject({
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the segment'),
            ),
            durationS: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Segment duration in seconds.'),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Name of the segment'),
            ),
            trackingId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('ID of the tracking device that produces data for this segment'),
            ),
            transportMode: v.pipe(
              v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
              v.description('Transport mode of the segment'),
            ),
          }),
        ),
        v.description('A segment of a shipment plan.'),
        v.metadata({
          examples: [
            {
              description: 'From factory to port',
              durationS: 3600,
              name: 'Truck transport',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shipments/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      v.object({
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      v.object({
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId',
    sValidator(
      'param',
      v.object({
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.strictObject({
            autoStart: v.pipe(
              v.boolean(),
              v.description(
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              ),
            ),
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the shipment'),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Name of the shipment'),
            ),
            providedEta: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ETA for the shipment'),
            ),
            providedEtd: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ETD for the shipment'),
            ),
            ruleIds: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Must be a valid UUIDv4.\n'),
                  ),
                ),
                v.maxLength(10),
              ),
              v.description('Array of `ruleId`s to associate with the shipment'),
            ),
            segments: v.pipe(
              v.pipe(
                v.array(
                  v.pipe(
                    v.strictObject({
                      description: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(1000)),
                          v.description('Description of the segment'),
                        ),
                      ),
                      destination: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Destination location of this segment'),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(50)),
                          v.description('Name of the segment'),
                        ),
                      ),
                      origin: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Origin location of this segment'),
                      ),
                      providedEta: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('ETA for the segment'),
                        ),
                      ),
                      providedEtd: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('ETD for the segment'),
                        ),
                      ),
                      trackingId: v.optional(
                        v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                          v.description(
                            'ID of the tracking device that produces data for this segment',
                          ),
                        ),
                      ),
                      transportMode: v.pipe(
                        v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
                        v.description('Transport mode of the segment'),
                      ),
                    }),
                    v.description('A segment of a shipment.'),
                    v.metadata({
                      examples: [
                        {
                          description: 'From factory to port',
                          destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                          name: 'Truck transport',
                          origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                          transportMode: 'truck',
                        },
                      ],
                    }),
                  ),
                ),
                v.minLength(1),
                v.maxLength(20),
              ),
              v.description(
                'Array of objects each defining the origin and destination of the segment',
              ),
            ),
            status: v.pipe(
              v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
              v.description('Status of the shipment'),
            ),
            subShipment: v.pipe(
              v.boolean(),
              v.description('Flag telling if shipment is a subShipment.'),
            ),
          }),
        ),
        v.description('Body for updating a shipment'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:shipmentId/:segmentId',
    sValidator(
      'param',
      v.object({
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
        segmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/shipments/v4/:shipmentId/:segmentId',
    sValidator(
      'param',
      v.object({
        shipmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment ID'),
        ),
        segmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Segment ID'),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.strictObject({
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Description of the segment'),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('Name of the segment'),
            ),
            providedEta: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ETA for the segment'),
            ),
            providedEtd: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ETD for the segment'),
            ),
            status: v.pipe(
              v.picklist(['pending', 'ongoing', 'completed', 'cancelled']),
              v.description('Status of the segment'),
            ),
            trackingId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description('ID of the tracking device that produces data for the segment'),
            ),
            transportMode: v.pipe(
              v.picklist(['car', 'truck', 'sea', 'air', 'undefined']),
              v.description('Transport mode of the segment'),
            ),
          }),
        ),
        v.description('A segment of a shipment.'),
        v.metadata({
          examples: [
            {
              description: 'From factory to port',
              name: 'Truck transport',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
              transportMode: 'truck',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipments/v4/:trackingId/segments',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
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
        status: v.optional(v.picklist(['pending', 'ongoing', 'completed', 'cancelled'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
