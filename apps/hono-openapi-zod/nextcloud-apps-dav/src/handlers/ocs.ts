import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting direct link is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to get direct link',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the file' }),
        expirationTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Duration until the link expires' })
          .exactOptional(),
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.array(PendingFederatedCalendarSchema),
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
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ events: z.array(UpcomingEventSchema) }),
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
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ location: z.string().nullable().default(null).exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }),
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
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ error: z.enum(['firstDay', 'statusLength']) }),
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
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        firstDay: z
          .string()
          .meta({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
        lastDay: z.string().meta({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
        status: z
          .string()
          .meta({ description: 'Short text that is set as user status during the absence' }),
        message: z
          .string()
          .meta({
            description: 'Longer multiline message that is shown to others during the absence',
          }),
        replacementUserId: z
          .string()
          .nullable()
          .meta({ description: 'User id of the replacement user' })
          .exactOptional(),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
            'text/calendar; charset=UTF-8': { schema: resolver(z.file()) },
            'application/calendar+json; charset=UTF-8': { schema: resolver(z.file()) },
            'application/calendar+xml; charset=UTF-8': { schema: resolver(z.file()) },
          },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ error: z.string().min(1).exactOptional() }),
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
                z.union([
                  z.object({
                    ocs: z.object({
                      meta: OCSMetaSchema,
                      data: z.object({ error: z.string().min(1).exactOptional() }),
                    }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        target: z.string().meta({ description: 'calendar id' }),
        type: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'data format' })
          .exactOptional(),
        options: z
          .object({
            rangeStart: z.string(),
            rangeCount: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n)),
          })
          .meta({ description: 'configuration options' })
          .exactOptional(),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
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
          content: { 'application/x-ndjson': { schema: resolver(z.file()) } },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ error: z.string().min(1).exactOptional() }),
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
                z.union([
                  z.object({
                    ocs: z.object({
                      meta: OCSMetaSchema,
                      data: z.object({ error: z.string().min(1).exactOptional() }),
                    }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        transaction: z.string().meta({ description: 'client generated transaction id' }),
        target: z.string().meta({ description: 'calendar id' }),
        options: z
          .object({
            format: z.string().exactOptional(),
            validation: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
              .exactOptional(),
            errors: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n)]))
              .exactOptional(),
            supersede: z.boolean().exactOptional(),
            showCreated: z.boolean().exactOptional(),
            showUpdated: z.boolean().exactOptional(),
            showSkipped: z.boolean().exactOptional(),
            showErrors: z.boolean().exactOptional(),
          })
          .meta({ description: 'configuration options' }),
        data: z.string().meta({ description: 'calendar data' }),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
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
          content: { 'application/x-ndjson': { schema: resolver(z.file()) } },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ error: z.string().min(1).exactOptional() }),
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
                z.union([
                  z.object({
                    ocs: z.object({
                      meta: OCSMetaSchema,
                      data: z.object({ error: z.string().min(1).exactOptional() }),
                    }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        transaction: z.string().meta({ description: 'client generated transaction id' }),
        target: z.string().meta({ description: 'address book id' }),
        options: z
          .object({
            format: z.string().exactOptional(),
            validation: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
              .exactOptional(),
            errors: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.union([z.literal(0n), z.literal(1n)]))
              .exactOptional(),
            supersede: z.boolean().exactOptional(),
          })
          .meta({ description: 'configuration options' }),
        data: z.string().meta({ description: 'contacts data' }),
        user: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'system user id' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
