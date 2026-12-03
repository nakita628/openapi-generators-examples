import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NetlicensingSchema } from '../components'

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

export const licenseeHandler = new Hono()
  .get(
    '/licensee',
    describeRoute({
      description: 'Return a list of all Licensees for the current Vendor',
      operationId: 'listLicensees',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Licensees',
      tags: ['Licensee'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee',
    describeRoute({
      description: 'Creates a new Licensee',
      operationId: 'createLicensee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '402': { description: 'Quota exceeded' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create Licensee',
      tags: ['Licensee'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          active: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          markedForTransfer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.Optional(Type.String()),
          number: Type.Optional(
            Type.String({
              description:
                'Unique number (across all Products of a Vendor) that identifies the Licensee. Vendor can assign this number when creating a Licensee or let NetLicensing generate one. Read-only after creation of the first License for the Licensee',
            }),
          ),
          productNumber: Type.String({
            description: "'productNumber' to assign new Licensee object",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/licensee/:licenseeNumber',
    describeRoute({
      description: "Return a Licensee by 'licenseeNumber'",
      operationId: 'getLicensee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get Licensee',
      tags: ['Licensee'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseeNumber: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber',
    describeRoute({
      description: 'Sets the provided properties to a Licensee. Return an updated Licensee',
      operationId: 'updateLicensee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '402': { description: 'Quota exceeded' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update Licensee',
      tags: ['Licensee'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseeNumber: Type.String() }))),
    validator(
      'form',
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
          markedForTransfer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.Optional(Type.String()),
          number: Type.Optional(Type.String({ description: 'New Licensee number (update).' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/licensee/:licenseeNumber',
    describeRoute({
      description: "Delete a Licensee by 'number'",
      operationId: 'deleteLicensee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Delete Licensee',
      tags: ['Licensee'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseeNumber: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          forceCascade: Type.Optional(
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
    '/licensee/:licenseeNumber/transfer',
    describeRoute({
      description: 'Licenses transfer between Licensees',
      operationId: 'transferLicenses',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Transfer Licenses',
      tags: ['Licensee'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseeNumber: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          sourceLicenseeNumber: Type.String({
            description: 'Licensee number which Licenses to be transferred',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/licensee/:licenseeNumber/validate',
    describeRoute({
      description: 'Validates active Licenses of the Licensee',
      operationId: 'validateLicensee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Validate Licensee',
      tags: ['Licensee'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseeNumber: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('checkOut'), Type.Literal('checkIn')], {
              description:
                "'Floating' licensing model: check-out or check-in session action, to allocate or return it from/to the pool of available sessions",
            }),
          ),
          licenseeName: Type.Optional(
            Type.String({
              description:
                'Human-readable name for the auto-created Licensee (will be set as custom Licensee property)',
            }),
          ),
          nodeSecret: Type.Optional(
            Type.String({ description: "'Node-Locked' licensing model: specifies unique secret" }),
          ),
          productModuleNumber: Type.Optional(
            Type.String({ description: "'Node-Locked' licensing model: product module number" }),
          ),
          productNumber: Type.Optional(
            Type.String({
              description:
                "Product number, must be provided when 'Licensee auto-create' is enabled (see also Product JavaDoc). Identifies the Product to which new Licensee should be added",
            }),
          ),
          sessionId: Type.Optional(
            Type.String({
              description: "'Floating' licensing model: specifies unique session identifier",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
