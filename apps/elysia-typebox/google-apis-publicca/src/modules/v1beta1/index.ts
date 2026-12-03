import { Elysia } from 'elysia'
import { ExternalAccountKeySchema } from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({ ExternalAccountKey: ExternalAccountKeySchema })
  .post('/v1beta1/:parent/externalAccountKeys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.publiccaProjectsLocationsExternalAccountKeysCreateParams,
    query: V1beta1Model.publiccaProjectsLocationsExternalAccountKeysCreateQuery,
    body: 'ExternalAccountKey',
    response: { 200: 'ExternalAccountKey' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ExternalAccountKey bound to the project.',
      operationId: 'publicca.projects.locations.externalAccountKeys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
