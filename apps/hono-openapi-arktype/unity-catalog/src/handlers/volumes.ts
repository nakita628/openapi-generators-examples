import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(ListVolumesResponseContentSchema),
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
      type({
        catalog_name: 'string',
        schema_name: 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 10000',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
              schema: resolver(VolumeInfoSchema),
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
    validator('json', CreateVolumeRequestContentSchema),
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
              schema: resolver(VolumeInfoSchema),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ name: 'string' })),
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
              schema: resolver(VolumeInfoSchema),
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
    validator('param', type({ name: 'string' })),
    validator('json', UpdateVolumeRequestContentSchema),
    (c) => { throw new Error('Not implemented') },
  )
