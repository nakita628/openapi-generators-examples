import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting direct link is not possible',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to get direct link',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the file'),
        'expirationTime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Duration until the link expires'),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type(PendingFederatedCalendarSchema).array(),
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
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ events: type(UpcomingEventSchema).array() }),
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
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ 'location?': 'string | null' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ error: "'firstDay' | 'statusLength'" }),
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
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'When the replacementUserId was provided but replacement user was not found',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        firstDay: type('string').describe('First day of the absence in format `YYYY-MM-DD`'),
        lastDay: type('string').describe('Last day of the absence in format `YYYY-MM-DD`'),
        status: type('string').describe('Short text that is set as user status during the absence'),
        message: type('string').describe(
          'Longer multiline message that is shown to others during the absence',
        ),
        'replacementUserId?': type('string | null').describe('User id of the replacement user'),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) })).or(
                  type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
            'text/calendar; charset=UTF-8': { schema: resolver(type('File')) },
            'application/calendar+json; charset=UTF-8': { schema: resolver(type('File')) },
            'application/calendar+xml; charset=UTF-8': { schema: resolver(type('File')) },
          },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      'error?': type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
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
                type(
                  type({
                    ocs: type({
                      meta: OCSMetaSchema,
                      data: type({
                        'error?': type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                  }),
                ).or(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        target: type('string').describe('calendar id'),
        'type?': type('string | null').describe('data format'),
        'options?': type({
          rangeStart: 'string',
          rangeCount: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        }).describe('configuration options'),
        'user?': type('string | null').describe('system user id'),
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
          content: { 'application/x-ndjson': { schema: resolver(type('File')) } },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      'error?': type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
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
                type(
                  type({
                    ocs: type({
                      meta: OCSMetaSchema,
                      data: type({
                        'error?': type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                  }),
                ).or(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        transaction: type('string').describe('client generated transaction id'),
        target: type('string').describe('calendar id'),
        options: type({
          'format?': 'string',
          'validation?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .to('0n | 1n | 2n'),
          'errors?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .to('0n | 1n'),
          'supersede?': 'boolean',
          'showCreated?': 'boolean',
          'showUpdated?': 'boolean',
          'showSkipped?': 'boolean',
          'showErrors?': 'boolean',
        }).describe('configuration options'),
        data: type('string').describe('calendar data'),
        'user?': type('string | null').describe('system user id'),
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
          content: { 'application/x-ndjson': { schema: resolver(type('File')) } },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      'error?': type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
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
                type(
                  type({
                    ocs: type({
                      meta: OCSMetaSchema,
                      data: type({
                        'error?': type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                  }),
                ).or(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        transaction: type('string').describe('client generated transaction id'),
        target: type('string').describe('address book id'),
        options: type({
          'format?': 'string',
          'validation?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .to('0n | 1n | 2n'),
          'errors?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .to('0n | 1n'),
          'supersede?': 'boolean',
        }).describe('configuration options'),
        data: type('string').describe('contacts data'),
        'user?': type('string | null').describe('system user id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
