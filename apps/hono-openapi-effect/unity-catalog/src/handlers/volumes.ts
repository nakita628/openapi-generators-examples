import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  UpdateVolumeRequestContentSchema,
  VolumeInfoSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(ListVolumesResponseContentSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_name: Schema.String,
          schema_name: Schema.String,
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(10000)),
          ),
          page_token: Schema.optionalKey(Schema.String),
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
              schema: resolver(Schema.toStandardSchemaV1(VolumeInfoSchema)),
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
    validator('json', Schema.toStandardSchemaV1(CreateVolumeRequestContentSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(VolumeInfoSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_browse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(VolumeInfoSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateVolumeRequestContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
