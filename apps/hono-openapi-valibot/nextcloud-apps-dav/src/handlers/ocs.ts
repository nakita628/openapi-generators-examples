import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../components'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/apps/dav/api/v1/direct',
    describeRoute({
      operationId: 'direct-get-url',
      summary: 'Get a direct link to a file',
      tags: ['direct'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Direct link returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting direct link is not possible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to get direct link',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        fileId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the file'),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Duration until the link expires'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending',
    describeRoute({
      operationId: 'federated_calendar-get-pending',
      summary: 'Get the pending federated calendar invitations of the current user',
      tags: ['federated_calendar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Pending federated calendar invitations',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.array(PendingFederatedCalendarSchema),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    describeRoute({
      operationId: 'federated_calendar-accept',
      summary: 'Accept a pending federated calendar invitation',
      tags: ['federated_calendar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Invitation accepted successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/:id',
    describeRoute({
      operationId: 'federated_calendar-decline',
      summary: 'Decline a pending federated calendar invitation',
      tags: ['federated_calendar'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Invitation declined successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/events/upcoming',
    describeRoute({
      operationId: 'upcoming_events-get-events',
      summary: 'Get information about upcoming events',
      tags: ['upcoming_events'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Upcoming events',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ events: v.array(UpcomingEventSchema) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'When not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('query', v.object({ location: v.optional(v.nullable(v.string()), null) })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId/now',
    describeRoute({
      operationId: 'out_of_office-get-current-out-of-office-data',
      summary: 'Get the currently configured out-of-office data of a user',
      tags: ['out_of_office'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Out-of-office data',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    describeRoute({
      operationId: 'out_of_office-get-out-of-office',
      summary: 'Get the configured out-of-office data of a user.',
      tags: ['out_of_office'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Out-of-office data',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    describeRoute({
      operationId: 'out_of_office-set-out-of-office',
      summary: 'Set out-of-office absence',
      tags: ['out_of_office'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Absence data',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
              ),
            },
          },
        },
        '400': {
          description:
            'When validation fails, e.g. data range error or the first day is not before the last day',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.object({ error: v.picklist(['firstDay', 'statusLength']) }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
        '404': {
          description: 'When the replacementUserId was provided but replacement user was not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        firstDay: v.pipe(
          v.string(),
          v.description('First day of the absence in format `YYYY-MM-DD`'),
        ),
        lastDay: v.pipe(
          v.string(),
          v.description('Last day of the absence in format `YYYY-MM-DD`'),
        ),
        status: v.pipe(
          v.string(),
          v.description('Short text that is set as user status during the absence'),
        ),
        message: v.pipe(
          v.string(),
          v.description('Longer multiline message that is shown to others during the absence'),
        ),
        replacementUserId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('User id of the replacement user')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/dav/api/v1/outOfOffice/:userId',
    describeRoute({
      operationId: 'out_of_office-clear-out-of-office',
      summary: 'Clear the out-of-office',
      tags: ['out_of_office'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'When the absence was cleared successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ userId: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/calendar/export',
    describeRoute({
      operationId: 'calendar_export-export',
      summary: 'Export calendar data',
      tags: ['calendar_export'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'data in requested format',
          content: {
            'text/calendar; charset=UTF-8': { schema: resolver(v.file()) },
            'application/calendar+json; charset=UTF-8': { schema: resolver(v.file()) },
            'application/calendar+xml; charset=UTF-8': { schema: resolver(v.file()) },
          },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.pipe(v.string(), v.minCodePoints(1)) })),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'user not authorized',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.partial(v.object({ error: v.pipe(v.string(), v.minCodePoints(1)) })),
                    }),
                  }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        target: v.pipe(v.string(), v.description('calendar id')),
        type: v.pipe(v.optional(v.nullable(v.string()), null), v.description('data format')),
        options: v.optional(
          v.pipe(
            v.object({
              rangeStart: v.string(),
              rangeCount: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
              ),
            }),
            v.description('configuration options'),
          ),
        ),
        user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/calendar/import',
    describeRoute({
      operationId: 'calendar_import-import',
      summary: 'Import calendar data',
      tags: ['calendar_import'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'NDJSON stream of import event objects',
          content: { 'application/x-ndjson': { schema: resolver(v.file()) } },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.pipe(v.string(), v.minCodePoints(1)) })),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'user not authorized',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.partial(v.object({ error: v.pipe(v.string(), v.minCodePoints(1)) })),
                    }),
                  }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        transaction: v.pipe(v.string(), v.description('client generated transaction id')),
        target: v.pipe(v.string(), v.description('calendar id')),
        options: v.pipe(
          v.partial(
            v.object({
              format: v.string(),
              validation: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
              ),
              errors: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n)]),
              ),
              supersede: v.boolean(),
              showCreated: v.boolean(),
              showUpdated: v.boolean(),
              showSkipped: v.boolean(),
              showErrors: v.boolean(),
            }),
          ),
          v.description('configuration options'),
        ),
        data: v.pipe(v.string(), v.description('calendar data')),
        user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/contacts/import',
    describeRoute({
      operationId: 'contacts_import-import',
      summary: 'Import contacts data',
      tags: ['contacts_import'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'NDJSON stream of import event objects',
          content: { 'application/x-ndjson': { schema: resolver(v.file()) } },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({
                    meta: OCSMetaSchema,
                    data: v.partial(v.object({ error: v.pipe(v.string(), v.minCodePoints(1)) })),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'user not authorized',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    ocs: v.object({
                      meta: OCSMetaSchema,
                      data: v.partial(v.object({ error: v.pipe(v.string(), v.minCodePoints(1)) })),
                    }),
                  }),
                  v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        transaction: v.pipe(v.string(), v.description('client generated transaction id')),
        target: v.pipe(v.string(), v.description('address book id')),
        options: v.pipe(
          v.partial(
            v.object({
              format: v.string(),
              validation: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
              ),
              errors: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.union([v.literal(0n), v.literal(1n)]),
              ),
              supersede: v.boolean(),
            }),
          ),
          v.description('configuration options'),
        ),
        data: v.pipe(v.string(), v.description('contacts data')),
        user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
