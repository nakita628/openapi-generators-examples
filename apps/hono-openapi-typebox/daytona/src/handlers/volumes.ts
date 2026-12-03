import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VolumeDtoSchema, CreateVolumeSchema } from '../components'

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

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    describeRoute({
      operationId: 'listVolumes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VolumeDtoSchema))),
            },
          },
          description: 'List of all volumes',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all volumes',
      tags: ['volumes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDeleted: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/volumes',
    describeRoute({
      operationId: 'createVolume',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VolumeDtoSchema)) },
          },
          description: 'The volume has been successfully created.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new volume',
      tags: ['volumes'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateVolumeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/:volumeId',
    describeRoute({
      operationId: 'getVolume',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VolumeDtoSchema)) },
          },
          description: 'Volume details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get volume details',
      tags: ['volumes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ volumeId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/:volumeId',
    describeRoute({
      operationId: 'deleteVolume',
      responses: {
        '200': { description: 'Volume has been marked for deletion' },
        '409': { description: 'Volume is in use by one or more sandboxes' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete volume',
      tags: ['volumes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ volumeId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/by-name/:name',
    describeRoute({
      operationId: 'getVolumeByName',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VolumeDtoSchema)) },
          },
          description: 'Volume details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get volume details by name',
      tags: ['volumes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
