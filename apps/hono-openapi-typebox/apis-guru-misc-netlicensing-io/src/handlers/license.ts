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

export const licenseHandler = new Hono()
  .get(
    '/license',
    describeRoute({
      description: 'Return a list of all Licenses for the current Vendor',
      operationId: 'listLicenses',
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
      summary: 'List Licenses',
      tags: ['License'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license',
    describeRoute({
      description: 'Creates a new License',
      operationId: 'createLicense',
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
      summary: 'Create License',
      tags: ['License'],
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
          currency: Type.Optional(
            Type.String({
              description:
                'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
            }),
          ),
          hidden: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          licenseTemplateNumber: Type.String(),
          licenseeNumber: Type.String(),
          name: Type.Optional(
            Type.String({
              description:
                'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
            }),
          ),
          number: Type.Optional(Type.String()),
          parentfeature: Type.Optional(
            Type.String({
              description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
            }),
          ),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quantity: Type.Optional(
            Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
          startDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: "Mandatory for 'TIMEVOLUME' License Type.",
            }),
          ),
          timeVolume: Type.Optional(
            Type.String({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolumePeriod: Type.Optional(
            Type.String({ description: "For 'TIMEVOLUME' License Type." }),
          ),
          usedQuantity: Type.Optional(
            Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/license/:licenseNumber',
    describeRoute({
      description: "Get License by a 'licenseNumber'",
      operationId: 'getLicense',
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
      summary: 'Get License',
      tags: ['License'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseNumber: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/:licenseNumber',
    describeRoute({
      description: "Update License by a 'licenseNumber'",
      operationId: 'updateLicense',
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
      summary: 'Update License',
      tags: ['License'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseNumber: Type.String() }))),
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
          currency: Type.Optional(
            Type.String({
              description:
                'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
            }),
          ),
          hidden: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name: Type.Optional(
            Type.String({
              description:
                'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
            }),
          ),
          number: Type.Optional(
            Type.String({
              description:
                'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
            }),
          ),
          parentfeature: Type.Optional(Type.String()),
          price: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quantity: Type.Optional(
            Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
          startDate: Type.Optional(
            Type.String({ format: 'date-time', description: "For 'TIMEVOLUME' License type" }),
          ),
          timeVolume: Type.Optional(
            Type.String({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
          ),
          timeVolumePeriod: Type.Optional(
            Type.String({ description: "For 'TIMEVOLUME' License Type." }),
          ),
          usedQuantity: Type.Optional(
            Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/license/:licenseNumber',
    describeRoute({
      description: "Delete License by a 'licenseNumber'",
      operationId: 'deleteLicense',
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
      summary: 'Delete License',
      tags: ['License'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ licenseNumber: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
