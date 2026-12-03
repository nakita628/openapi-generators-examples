import { Elysia } from 'elysia'
import {
  GoogleCloudPolicyanalyzerV1beta1ActivitySchema,
  GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema,
  GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudPolicyanalyzerV1beta1Activity: GoogleCloudPolicyanalyzerV1beta1ActivitySchema,
    GoogleCloudPolicyanalyzerV1beta1ObservationPeriod:
      GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema,
    GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse:
      GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema,
  })
  .get('/v1beta1/:parent/activities:query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.policyanalyzerProjectsLocationsActivityTypesActivitiesQueryParams,
    query: V1beta1Model.policyanalyzerProjectsLocationsActivityTypesActivitiesQueryQuery,
    response: { 200: 'GoogleCloudPolicyanalyzerV1beta1QueryActivityResponse' },
    detail: {
      tags: ['projects'],
      description: 'Queries policy activities on GCP resources.',
      operationId: 'policyanalyzer.projects.locations.activityTypes.activities.query',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
