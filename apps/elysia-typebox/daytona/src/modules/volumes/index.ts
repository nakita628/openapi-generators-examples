import { Elysia, t } from 'elysia'
import { CreateVolumeSchema, VolumeDtoSchema, VolumeStateSchema } from '../../components/schemas'
import { VolumesModel } from './model'

export const volumes = new Elysia()
  .model({
    CreateVolume: CreateVolumeSchema,
    VolumeDto: VolumeDtoSchema,
    VolumeState: VolumeStateSchema,
  })
  .get('/volumes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VolumesModel.listVolumesQuery,
    headers: VolumesModel.listVolumesHeaders,
    response: { 200: VolumesModel.listVolumesResponse200 },
    detail: {
      tags: ['volumes'],
      summary: 'List all volumes',
      operationId: 'listVolumes',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/volumes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VolumesModel.createVolumeHeaders,
    body: 'CreateVolume',
    response: { 200: 'VolumeDto' },
    detail: {
      tags: ['volumes'],
      summary: 'Create a new volume',
      operationId: 'createVolume',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/volumes/:volumeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.getVolumeParams,
    headers: VolumesModel.getVolumeHeaders,
    response: { 200: 'VolumeDto' },
    detail: {
      tags: ['volumes'],
      summary: 'Get volume details',
      operationId: 'getVolume',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/volumes/:volumeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.deleteVolumeParams,
    headers: VolumesModel.deleteVolumeHeaders,
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['volumes'],
      summary: 'Delete volume',
      operationId: 'deleteVolume',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/volumes/by-name/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.getVolumeByNameParams,
    headers: VolumesModel.getVolumeByNameHeaders,
    response: { 200: 'VolumeDto' },
    detail: {
      tags: ['volumes'],
      summary: 'Get volume details by name',
      operationId: 'getVolumeByName',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
