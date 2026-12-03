import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Schema1Schema } from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/chargestations',
    describeRoute({
      description: 'List all Chargestations',
      operationId: 'getChargeStations',
      responses: { '200': { description: 'An array of chargestation objects' } },
      tags: ['Charge Stations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          organization: Type.Optional(Type.String()),
          location: Type.Optional(Type.String()),
          online: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          public: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_location: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_evses: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/chargestations',
    describeRoute({
      description: 'Create a new charge station',
      operationId: 'postChargeStations',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    chargestation: Type.Optional(Type.Object({})),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the newly created chargestion object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('json', toStandardSchemaV1(Schema1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/chargestations/:id',
    describeRoute({
      description: "Get a single charge station's data",
      operationId: 'getChargeStation',
      responses: { '200': { description: 'Returns a chargestion object' } },
      tags: ['Charge Stations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_location: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_evses: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/chargestations/:id',
    describeRoute({
      description: 'Use to delete a charge station',
      operationId: 'deleteChargeStation',
      responses: {
        '200': { description: 'Returns the deleted chargestion object' },
        '400': { description: 'Request Error' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/chargestations/:id',
    describeRoute({
      description: "Update a charge station's data",
      operationId: 'patchChargeStation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the updated chargestion object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(Schema1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/chargestations/:id/connectors',
    describeRoute({
      description: 'List connectors for a chargestation',
      operationId: 'getChargeStationConnectors',
      responses: {
        '200': { description: 'Returns an array of connector objects' },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_evse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/commands',
    describeRoute({
      description: 'Get Commands data',
      operationId: 'getCommands',
      responses: { '200': { description: 'Success' } },
      tags: ['Commands'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_chargestation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_transaction: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/commands/cancelreservation',
    describeRoute({
      description:
        'Use to request a delete an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'cancelreservation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ reservation: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/chargingschedule',
    describeRoute({
      description: 'Set one of charging power or current of a specific chargestation connector',
      operationId: 'setchargingschedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    command: Type.Optional(Type.Object({})),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Smart Charging'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          connector: Type.Optional(Type.String()),
          schedule: Type.Optional(
            Type.Array(
              Type.Object({
                endDate: Type.Optional(Type.String()),
                limit: Type.Optional(Type.Number()),
                startDate: Type.Optional(Type.String()),
                unit: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/commands/chargingschedule',
    describeRoute({
      description: 'Delete a smart charging schedule',
      operationId: 'deletechargingschedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    command: Type.Optional(Type.Object({})),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'Schedule not found' },
      },
      tags: ['Smart Charging'],
    }),
    validator('json', toStandardSchemaV1(Type.Object({ id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/remotestart',
    describeRoute({
      description:
        'Use to request a remote start command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'remotestart',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    command: Type.Optional(Type.Object({})),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          connector: Type.Optional(Type.String()),
          driver: Type.Optional(Type.String()),
          token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/remotestop',
    describeRoute({
      description:
        'Use to request a remote stop command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'remotestop',
      responses: {
        '201': { description: 'A successful response' },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          driver: Type.Optional(Type.String()),
          transaction: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/reserve',
    describeRoute({
      description:
        'Use to request a reserve command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'reserve',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    command: Type.Optional(Type.Object({})),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          connector: Type.Optional(Type.String()),
          driver: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/reset',
    describeRoute({
      description:
        'Use to request a reset command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'reset',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/unlockconnector',
    describeRoute({
      description:
        'Use to request an unlock command for a connector. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'unlockconnector',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    command: Type.Optional(Type.Object({})),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          connector: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commands/:id/variables',
    describeRoute({
      description: "Get a charge station's config variables",
      operationId: 'getVariables',
      responses: { '200': { description: 'Returns Cs configurations array' } },
      tags: ['Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/commands/:id/variables',
    describeRoute({
      description: 'Update config variables for a chargestation',
      operationId: 'patchChargeStationVariable',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(Type.String()),
          variable: Type.Optional(
            Type.Union([
              Type.Literal('MeterValueSampleInterval'),
              Type.Literal('HeartbeatInterval'),
              Type.Literal('ConnectionTimeOut'),
              Type.Literal('WebSocketPingInterval'),
              Type.Literal('TransactionMessageRetryInterval'),
              Type.Literal('TransactionMessageAttempts'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    describeRoute({
      description: 'Get Configurations data',
      operationId: 'getConfigurations',
      responses: { '200': { description: 'Success' } },
      tags: ['Configurations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    describeRoute({
      description: 'Create connector with parameters',
      operationId: 'postConfigurations',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Configurations'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:id',
    describeRoute({
      description: 'Get one Configuration data',
      operationId: 'getConfiguration',
      responses: { '200': { description: 'Success' } },
      tags: ['Configurations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors',
    describeRoute({
      description: 'List connectors',
      operationId: 'getConnectors',
      responses: { '200': { description: 'Returns an array of connector objects' } },
      tags: ['Connectors'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_evse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/connectors',
    describeRoute({
      description: 'Create a new connector',
      operationId: 'postConnectors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the new connector object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Connectors'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          power: Type.Optional(Type.Integer()),
          power_type: Type.Optional(Type.String()),
          rate: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:id',
    describeRoute({
      description: 'Get a connector',
      operationId: 'getConnector',
      responses: { '200': { description: 'Returns a connector object' } },
      tags: ['Connectors'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_evse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/connectors/:id',
    describeRoute({
      description: 'Delete a connector',
      operationId: 'deleteConnector',
      responses: { '200': { description: 'Returns the deleted connector object' } },
      tags: ['Connectors'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:id',
    describeRoute({
      description: "Update a connector's data",
      operationId: 'patchConnector',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the updated connector object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Connectors'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chargestation: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          power: Type.Optional(Type.Integer()),
          power_type: Type.Optional(Type.String()),
          rate: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drivers',
    describeRoute({
      description: 'List all drivers',
      operationId: 'getDrivers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a list of driver objects',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_tokens: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_group: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/drivers',
    describeRoute({
      description: 'Create a new driver',
      operationId: 'postDrivers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the newly created driver object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean({ default: true })),
          address: Type.Optional(
            Type.Object({
              city: Type.Optional(Type.String()),
              country: Type.Optional(Type.String()),
              postalCode: Type.Optional(Type.String()),
              streetAndNumber: Type.Optional(Type.String()),
            }),
          ),
          email: Type.Optional(Type.String()),
          firstname: Type.String(),
          lastname: Type.String(),
          phone: Type.Optional(
            Type.Object({
              home: Type.Optional(Type.String()),
              mobile: Type.Optional(Type.String()),
              work: Type.Optional(Type.String()),
            }),
          ),
          source: Type.Union([
            Type.Literal('physical'),
            Type.Literal('slack'),
            Type.Literal('telegram'),
            Type.Literal('sms'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drivers/:id',
    describeRoute({
      description: "Get a driver's data",
      operationId: 'getDriver',
      responses: { '200': { description: 'Returns a driver object' } },
      tags: ['Drivers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_tokens: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_group: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/drivers/:id',
    describeRoute({
      description: 'Delete a driver',
      operationId: 'deleteDriver',
      responses: { '200': { description: 'Returns the deleted driver object' } },
      tags: ['Drivers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/drivers/:id',
    describeRoute({
      description: "Update a driver's data",
      operationId: 'patchDriver',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the updated driver object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean()),
          address: Type.Optional(
            Type.Object({
              city: Type.Optional(Type.String()),
              country: Type.Optional(Type.String()),
              postalCode: Type.Optional(Type.String()),
              streetAndNumber: Type.Optional(Type.String()),
            }),
          ),
          email: Type.Optional(Type.String()),
          firstname: Type.Optional(Type.String()),
          lastname: Type.Optional(Type.String()),
          phone: Type.Optional(
            Type.Object({
              home: Type.Optional(Type.String()),
              mobile: Type.Optional(Type.String()),
              work: Type.Optional(Type.String()),
            }),
          ),
          source: Type.Optional(Type.String()),
          tokens: Type.Optional(Type.Array(Type.Any())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/location/:id',
    describeRoute({
      description: "Get a location's data",
      operationId: 'getLocation',
      responses: { '200': { description: 'Returns a location object' } },
      tags: ['Locations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_chargestations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/location/:id',
    describeRoute({
      description: 'Delete a location',
      operationId: 'deleteLocation',
      responses: { '200': { description: 'Returns the deleted location object' } },
      tags: ['Locations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/location/:id',
    describeRoute({
      description: "Update a location's data",
      operationId: 'patchLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the updated location object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean({ default: true })),
          address: Type.Optional(
            Type.Object({
              city: Type.Optional(Type.String()),
              country: Type.Optional(Type.String()),
              postalCode: Type.Optional(Type.String()),
              state: Type.Optional(Type.String()),
              streetAndNumber: Type.Optional(Type.String()),
            }),
          ),
          chargestations: Type.Optional(Type.Array(Type.Any())),
          coordinates: Type.Optional(
            Type.Object({
              latitude: Type.Optional(Type.Number()),
              longitude: Type.Optional(Type.Number()),
            }),
          ),
          openingHours: Type.Optional(
            Type.Object({
              '0': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
              '1': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
              '2': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
              '3': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
              '4': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
              '5': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
              '6': Type.Optional(
                Type.Array(
                  Type.Object({
                    endTime: Type.Optional(Type.String()),
                    startTime: Type.Optional(Type.String()),
                  }),
                ),
              ),
            }),
          ),
          operatorName: Type.Optional(Type.String()),
          timezone: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locations',
    describeRoute({
      description: 'Get Locations data',
      operationId: 'getLocations',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/locations',
    describeRoute({
      description: 'Create a new location',
      operationId: 'postLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the newly created location object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean({ default: true })),
          address: Type.Object({
            city: Type.Optional(Type.String()),
            country: Type.Optional(Type.String()),
            postalCode: Type.Optional(Type.String()),
            streetAndNumber: Type.Optional(Type.String()),
          }),
          chargestations: Type.Optional(Type.Array(Type.Any())),
          coordinates: Type.Object({
            latitude: Type.Optional(Type.Number()),
            longitude: Type.Optional(Type.Number()),
          }),
          operatorName: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations',
    describeRoute({
      description: 'Get an array of all Organizations',
      operationId: 'getOrganizations',
      responses: { '200': { description: 'Returns an array of Organization Objects' } },
      tags: ['Organizations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_locations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/organizations/:id',
    describeRoute({
      description: "Get one organization's data by id",
      operationId: 'getOrganization',
      responses: { '200': { description: 'Returns an Organization Object' } },
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_locations: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .patch(
    '/v1/organizations/:id',
    describeRoute({
      description: "Update an organization's data",
      operationId: 'patchOrganization',
      responses: {
        '201': { description: 'Returns the modified Organization Object' },
        '400': { description: 'A failure response' },
      },
      tags: ['Organizations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean()),
          address: Type.Optional(
            Type.Object({
              city: Type.Optional(Type.String()),
              country: Type.Optional(Type.String()),
              postalCode: Type.Optional(Type.String()),
              streetAndNumber: Type.Optional(Type.String()),
            }),
          ),
          channels: Type.Optional(
            Type.Object({
              slack: Type.Optional(Type.Object({})),
              telegram: Type.Optional(Type.Object({})),
            }),
          ),
          configurations: Type.Optional(
            Type.Object({
              basicAuthEnabled: Type.Optional(Type.Boolean()),
              basicAuthPassword: Type.Optional(Type.Boolean()),
            }),
          ),
          links: Type.Optional(
            Type.Object({
              about: Type.Optional(Type.String()),
              contact: Type.Optional(Type.String()),
              privacy: Type.Optional(Type.String()),
              support: Type.Optional(Type.String()),
            }),
          ),
          locations: Type.Optional(Type.Array(Type.Any())),
          logo: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          otp: Type.Optional(Type.String()),
          stripe_connected_account_id: Type.Optional(Type.String()),
          stripe_country: Type.Optional(Type.String()),
          stripe_currency: Type.Optional(Type.String()),
          stripe_reserve_amount: Type.Optional(Type.Integer()),
          support: Type.Optional(
            Type.Object({
              business_hours: Type.Optional(Type.String()),
              chat: Type.Optional(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
              contact_number: Type.Optional(Type.String()),
              email: Type.Optional(Type.String()),
            }),
          ),
          supportChat: Type.Optional(
            Type.Object({ id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
          ),
          theme: Type.Optional(
            Type.Object({
              colors: Type.Optional(
                Type.Object({
                  primary: Type.Optional(Type.String()),
                  secondary: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/realtime',
    describeRoute({
      description: 'Use to request a Websockets handshake',
      operationId: 'getRealtime',
      responses: { '101': { description: 'Upgrade connection' } },
      tags: ['Realtime'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'sec-websocket-protocol': Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations',
    describeRoute({
      description: 'Get Reservations data',
      operationId: 'getReservations',
      responses: { '200': { description: 'Success' } },
      tags: ['Reservations'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_chargestation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/reservations/:id',
    describeRoute({
      description: 'Get one reservation data',
      operationId: 'getReservation',
      responses: { '200': { description: 'Success' } },
      tags: ['Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_chargestation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .patch(
    '/v1/reservations/:id',
    describeRoute({
      description:
        'Use to request a update an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'updatereservation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          connector: Type.Optional(Type.Integer({ minimum: 1 })),
          driver: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          evse: Type.Optional(Type.Integer({ minimum: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    describeRoute({
      description: 'List tokens',
      operationId: 'getTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns an array of token objects',
        },
        '401': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/tokens',
    describeRoute({
      description: 'Create a new token',
      operationId: 'postTokens',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a newly created token object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean({ default: true })),
          channel: Type.Union([
            Type.Literal('physical'),
            Type.Literal('slack'),
            Type.Literal('telegram'),
            Type.Literal('sms'),
          ]),
          driver: Type.String(),
          physicalId: Type.String(),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    describeRoute({
      description: "Get a single token's data",
      operationId: 'getToken',
      responses: { '200': { description: 'Returns a token object' } },
      tags: ['Tokens'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/tokens/:id',
    describeRoute({
      description: 'Use to delete a token',
      operationId: 'deleteToken',
      responses: { '200': { description: 'Returns the deleted token object' } },
      tags: ['Tokens'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/tokens/:id',
    describeRoute({
      description: 'Update a token',
      operationId: 'patchToken',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the updated token',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(Type.Boolean({ default: true })),
          channel: Type.Optional(
            Type.Union([
              Type.Literal('physical'),
              Type.Literal('slack'),
              Type.Literal('telegram'),
              Type.Literal('sms'),
            ]),
          ),
          driver: Type.Optional(Type.String()),
          physicalId: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions',
    describeRoute({
      description: 'Get a list of transactions',
      operationId: 'getTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    hasNext: Type.Optional(Type.Boolean()),
                    hasPrevious: Type.Optional(Type.Boolean()),
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns an array of transaction objects',
        },
        '400': { description: 'Not Found' },
      },
      tags: ['Transactions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Union([Type.Literal('Started'), Type.Literal('Ended')])),
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_chargestation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_evse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_connector: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_token: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_reservation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/transactions/:id',
    describeRoute({
      description: 'Get a specific transaction',
      operationId: 'getTransaction',
      responses: {
        '200': { description: 'Returns a transaction object' },
        '401': { description: 'Not Found' },
      },
      tags: ['Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_chargestation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_evse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_connector: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_token: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_reservation: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_rate: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/transactions/:id/cost',
    describeRoute({
      description: "Get a specific transaction's cost",
      operationId: 'getTransactionCost',
      responses: {
        '200': { description: "Returns a transaction's cost object" },
        '401': { description: 'Not Found' },
      },
      tags: ['Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles',
    describeRoute({
      description: 'List all vehicles',
      operationId: 'getVehicles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Array(Type.Any())),
                  }),
                ),
              ),
            },
          },
          description: 'Returns a list of vehicle objects',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Vehicles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          paginate_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paginate_page: Type.Optional(Type.String()),
          paginate_enabled: Type.Optional(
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
          sort_by: Type.Optional(Type.String({ default: 'createdAt' })),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          'createdAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'createdAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$gte]': Type.Optional(Type.String({ format: 'date-time' })),
          'updatedAt[$lte]': Type.Optional(Type.String({ format: 'date-time' })),
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_token: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/vehicles/:id',
    describeRoute({
      description: "Get a vehicle's data",
      operationId: 'getVehicle',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_driver: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_token: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_organization: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
    '/v1/vehicles/:id/battery',
    describeRoute({
      description: "Get a vehicle's battery",
      operationId: 'getVehicleBattery',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/charge',
    describeRoute({
      description: "Get a vehicle's charge",
      operationId: 'getVehicleCharge',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vehicles/:id/charge',
    describeRoute({
      description: 'Change charge',
      operationId: 'postCharge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    ok: Type.Optional(Type.Boolean()),
                    result: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
          description: 'Returns the status of the command',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Vehicles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ action: Type.Union([Type.Literal('START'), Type.Literal('STOP')]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/location',
    describeRoute({
      description: "Get a vehicle's location",
      operationId: 'getVehicleLocation',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/odometer',
    describeRoute({
      description: "Get a vehicle's odometer",
      operationId: 'getVehicleOdometer',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
