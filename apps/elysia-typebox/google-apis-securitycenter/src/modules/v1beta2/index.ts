import { Elysia } from 'elysia'
import { ConfigSchema, ContainerThreatDetectionSettingsSchema } from '../../components/schemas'
import { V1beta2Model } from './model'

export const v1beta2 = new Elysia()
  .model({
    Config: ConfigSchema,
    ContainerThreatDetectionSettings: ContainerThreatDetectionSettingsSchema,
  })
  .get('/v1beta2/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta2Model.securitycenterProjectsLocationsClustersGetContainerThreatDetectionSettingsParams,
    query:
      V1beta2Model.securitycenterProjectsLocationsClustersGetContainerThreatDetectionSettingsQuery,
    response: { 200: 'ContainerThreatDetectionSettings' },
    detail: {
      tags: ['projects'],
      description:
        'Get the ContainerThreatDetectionSettings resource. In the returned settings response, a missing field only indicates that it was not explicitly set, so no assumption should be made about these fields. In other words, GetContainerThreatDetectionSettings does not calculate the effective service settings for the resource, which accounts for inherited settings and defaults. Instead, use CalculateContainerThreatDetectionSettings for this purpose.',
      operationId: 'securitycenter.projects.locations.clusters.getContainerThreatDetectionSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta2/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params:
      V1beta2Model.securitycenterProjectsLocationsClustersUpdateContainerThreatDetectionSettingsParams,
    query:
      V1beta2Model.securitycenterProjectsLocationsClustersUpdateContainerThreatDetectionSettingsQuery,
    body: 'ContainerThreatDetectionSettings',
    response: { 200: 'ContainerThreatDetectionSettings' },
    detail: {
      tags: ['projects'],
      description: 'Update the ContainerThreatDetectionSettings resource.',
      operationId:
        'securitycenter.projects.locations.clusters.updateContainerThreatDetectionSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
