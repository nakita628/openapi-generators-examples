import { Elysia } from 'elysia'
import {
  CreateVolumeRequestContentSchema,
  ListVolumesResponseContentSchema,
  UpdateVolumeRequestContentSchema,
  VolumeInfoSchema,
  VolumeTypeSchema,
} from '../../components/schemas'
import { VolumesModel } from './model'

export const volumes = new Elysia()
  .model({
    CreateVolumeRequestContent: CreateVolumeRequestContentSchema,
    ListVolumesResponseContent: ListVolumesResponseContentSchema,
    UpdateVolumeRequestContent: UpdateVolumeRequestContentSchema,
    VolumeInfo: VolumeInfoSchema,
    VolumeType: VolumeTypeSchema,
  })
  .get('/volumes', ({ query }) => { throw new Error('Not implemented') }, {
    query: VolumesModel.listVolumesQuery,
    response: { 200: 'ListVolumesResponseContent' },
    detail: {
      tags: ['Volumes'],
      summary: 'List Volumes',
      description:
        'Gets an array of available volumes under the parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      operationId: 'listVolumes',
    },
  })
  .post('/volumes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateVolumeRequestContent',
    response: { 200: 'VolumeInfo' },
    detail: {
      tags: ['Volumes'],
      summary: 'Create a Volume',
      description: 'Creates a new volume.\n',
      operationId: 'createVolume',
    },
  })
  .get('/volumes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.getVolumeParams,
    query: VolumesModel.getVolumeQuery,
    response: { 200: 'VolumeInfo' },
    detail: {
      tags: ['Volumes'],
      summary: 'Get a Volume',
      description: 'Gets a volume for a specific catalog and schema.\n',
      operationId: 'getVolume',
    },
  })
  .delete('/volumes/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.deleteVolumeParams,
    response: { 200: VolumesModel.deleteVolumeResponse200 },
    detail: {
      tags: ['Volumes'],
      summary: 'Delete a Volume',
      description: 'Deletes a volume from the specified parent catalog and schema.\n',
      operationId: 'deleteVolume',
    },
  })
  .patch('/volumes/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.updateVolumeParams,
    body: 'UpdateVolumeRequestContent',
    response: { 200: 'VolumeInfo' },
    detail: {
      tags: ['Volumes'],
      summary: 'Update a Volume',
      description:
        "Updates the specified volume under the specified parent catalog and schema.\n\nYou can update the volume's name, comment, or owner.\n",
      operationId: 'updateVolume',
    },
  })
