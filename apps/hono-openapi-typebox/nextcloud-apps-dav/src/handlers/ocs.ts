import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ url: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Getting direct link is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Missing permissions to get direct link',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'File not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          fileId: Type.Integer({ description: 'ID of the file' }),
          expirationTime: Type.Optional(
            Type.Integer({ description: 'Duration until the link expires' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(PendingFederatedCalendarSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Union([Type.Any(), Type.Null()]),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'The federated calendar was not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ events: Type.Array(UpcomingEventSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'When not authenticated',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Union([Type.Any(), Type.Null()]),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          location: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No out-of-office data was found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        error: Type.Union([Type.Literal('firstDay'), Type.Literal('statusLength')]),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Union([Type.Any(), Type.Null()]),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          firstDay: Type.String({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
          lastDay: Type.String({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
          status: Type.String({
            description: 'Short text that is set as user status during the absence',
          }),
          message: Type.String({
            description: 'Longer multiline message that is shown to others during the absence',
          }),
          replacementUserId: Type.Optional(
            Type.Union([
              Type.String({ description: 'User id of the replacement user' }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'When the user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Union([Type.Any(), Type.Null()]),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
            'text/calendar; charset=UTF-8': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'application/calendar+json; charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/calendar+xml; charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ error: Type.Optional(Type.String({ minLength: 1 })) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'user not authorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Object({ error: Type.Optional(Type.String({ minLength: 1 })) }),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          target: Type.String({ description: 'calendar id' }),
          type: Type.Optional(
            Type.Union([Type.String({ description: 'data format', default: null }), Type.Null()]),
          ),
          options: Type.Optional(
            Type.Object(
              { rangeStart: Type.String(), rangeCount: Type.Integer({ minimum: 1 }) },
              { description: 'configuration options' },
            ),
          ),
          user: Type.Optional(
            Type.Union([
              Type.String({ description: 'system user id', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/x-ndjson': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ error: Type.Optional(Type.String({ minLength: 1 })) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'user not authorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Object({ error: Type.Optional(Type.String({ minLength: 1 })) }),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          transaction: Type.String({ description: 'client generated transaction id' }),
          target: Type.String({ description: 'calendar id' }),
          options: Type.Object(
            {
              format: Type.Optional(Type.String()),
              validation: Type.Optional(
                Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
              ),
              errors: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
              supersede: Type.Optional(Type.Boolean()),
              showCreated: Type.Optional(Type.Boolean()),
              showUpdated: Type.Optional(Type.Boolean()),
              showSkipped: Type.Optional(Type.Boolean()),
              showErrors: Type.Optional(Type.Boolean()),
            },
            { description: 'configuration options' },
          ),
          data: Type.String({ description: 'calendar data' }),
          user: Type.Optional(
            Type.Union([
              Type.String({ description: 'system user id', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/x-ndjson': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': {
          description: 'invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ error: Type.Optional(Type.String({ minLength: 1 })) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'user not authorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Object({ error: Type.Optional(Type.String({ minLength: 1 })) }),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          transaction: Type.String({ description: 'client generated transaction id' }),
          target: Type.String({ description: 'address book id' }),
          options: Type.Object(
            {
              format: Type.Optional(Type.String()),
              validation: Type.Optional(
                Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
              ),
              errors: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
              supersede: Type.Optional(Type.Boolean()),
            },
            { description: 'configuration options' },
          ),
          data: Type.String({ description: 'contacts data' }),
          user: Type.Optional(
            Type.Union([
              Type.String({ description: 'system user id', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
