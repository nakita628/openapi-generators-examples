import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  UpdateVolumeRequestContentSchema,
  VolumeInfoSchema,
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

export const volumesHandler = new Hono()
  .get(
    '/volumes',
    describeRoute({
      tags: ['Volumes'],
      operationId: 'listVolumes',
      summary: 'List Volumes',
      description:
        'Gets an array of available volumes under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The volume list was successfully retrieved',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVolumesResponseContentSchema)),
              examples: {
                ListVolumesExample: {
                  summary: 'Response of success retrieval of the volumes',
                  description:
                    'A list of volume properties will be returned if the operation succeeds',
                  value: {
                    volumes: [
                      {
                        catalog_name: 'main',
                        schema_name: 'default',
                        name: 'my_volume',
                        volume_type: 'EXTERNAL',
                        created_at: 1666369196203,
                        updated_at: 1666369196203,
                        comment: 'This is my first volume',
                      },
                      {
                        catalog_name: 'main',
                        schema_name: 'default',
                        name: 'my_another_volume',
                        volume_type: 'EXTERNAL',
                        created_at: 1666369196203,
                        updated_at: 1666369196203,
                        comment: 'This is my other volume',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalog_name: Type.String(),
          schema_name: Type.String(),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          include_browse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
    '/volumes',
    describeRoute({
      tags: ['Volumes'],
      operationId: 'createVolume',
      summary: 'Create a Volume',
      description: 'Creates a new volume.\n',
      responses: {
        '200': {
          description: 'Successfully created the volume',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VolumeInfoSchema)),
              examples: {
                CreateVolumeExample: {
                  summary: 'Response of successful creation',
                  description:
                    'The properties of the volume will be returned if the operation succeeds',
                  value: {
                    catalog_name: 'main',
                    schema_name: 'default',
                    name: 'my_volume',
                    volume_type: 'EXTERNAL',
                    created_at: 1666369196203,
                    updated_at: 1666369196203,
                    comment: 'This is my first volume',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateVolumeRequestContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/volumes/:name',
    describeRoute({
      tags: ['Volumes'],
      operationId: 'getVolume',
      summary: 'Get a Volume',
      description: 'Gets a volume for a specific catalog and schema.\n',
      responses: {
        '200': {
          description: 'Successfully retrieved the properties of the volume',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VolumeInfoSchema)),
              examples: {
                GetVolumeExample: {
                  summary: 'Response of successful retrieval of an existing volume',
                  description:
                    'The properties of the volume will be returned if the operation succeeds',
                  value: {
                    catalog_name: 'main',
                    schema_name: 'default',
                    name: 'my_volume',
                    volume_type: 'EXTERNAL',
                    created_at: 1666369196203,
                    updated_at: 1666369196203,
                    comment: 'This is my first volume',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_browse: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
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
    '/volumes/:name',
    describeRoute({
      tags: ['Volumes'],
      operationId: 'deleteVolume',
      summary: 'Delete a Volume',
      description: 'Deletes a volume from the specified parent catalog and schema.\n',
      responses: {
        '200': {
          description: 'Successfully deleted the volume',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/volumes/:name',
    describeRoute({
      tags: ['Volumes'],
      operationId: 'updateVolume',
      summary: 'Update a Volume',
      description:
        "Updates the specified volume under the specified parent catalog and schema.\n\nYou can update the volume's name, comment, or owner.\n",
      responses: {
        '200': {
          description: 'Successfully updated the properties of the volume',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VolumeInfoSchema)),
              examples: {
                UpdateVolumeName: {
                  summary: 'Update the name of the volume',
                  description:
                    'The new properties of the volume will be returned if the operation succeeds',
                  value: {
                    catalog_name: 'main',
                    schema_name: 'default',
                    name: 'my_new_volume',
                    volume_type: 'EXTERNAL',
                    created_at: 1666369196203,
                    updated_at: 1666369207415,
                    comment: 'This is my new volume',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateVolumeRequestContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
