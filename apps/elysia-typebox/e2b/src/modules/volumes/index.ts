import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  NewVolumeSchema,
  VolumeSchema,
  VolumeAndTokenSchema,
} from '../../components/schemas'
import { VolumesModel } from './model'

export const volumes = new Elysia()
  .model({
    Error: ErrorSchema,
    NewVolume: NewVolumeSchema,
    Volume: VolumeSchema,
    VolumeAndToken: VolumeAndTokenSchema,
  })
  .get('/volumes', () => { throw new Error('Not implemented') }, {
    response: { 200: VolumesModel.getVolumesResponse200, 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['volumes'],
      summary: 'List team volumes',
      description: 'List all team volumes',
      operationId: 'getVolumes',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .post('/volumes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewVolume',
    response: { 201: 'VolumeAndToken', 400: 'Error', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['volumes'],
      summary: 'Create team volume',
      description: 'Create a new team volume',
      operationId: 'postVolumes',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/volumes/:volumeID', ({ params }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.getVolumesByVolumeIDParams,
    response: { 200: 'VolumeAndToken', 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['volumes'],
      summary: 'Team volume',
      description: 'Get team volume info',
      operationId: 'getVolumesByVolumeID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .delete('/volumes/:volumeID', ({ params }) => { throw new Error('Not implemented') }, {
    params: VolumesModel.deleteVolumesByVolumeIDParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['volumes'],
      summary: 'Delete team volume',
      description: 'Delete a team volume',
      operationId: 'deleteVolumesByVolumeID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
