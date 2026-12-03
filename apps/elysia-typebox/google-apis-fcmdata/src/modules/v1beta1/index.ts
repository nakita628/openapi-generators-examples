import { Elysia } from 'elysia'
import {
  GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema,
  GoogleFirebaseFcmDataV1beta1DataSchema,
  GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema,
  GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema,
  GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema,
  GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema,
  GoogleTypeDateSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleFirebaseFcmDataV1beta1AndroidDeliveryData:
      GoogleFirebaseFcmDataV1beta1AndroidDeliveryDataSchema,
    GoogleFirebaseFcmDataV1beta1Data: GoogleFirebaseFcmDataV1beta1DataSchema,
    GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercents:
      GoogleFirebaseFcmDataV1beta1DeliveryPerformancePercentsSchema,
    GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse:
      GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponseSchema,
    GoogleFirebaseFcmDataV1beta1MessageInsightPercents:
      GoogleFirebaseFcmDataV1beta1MessageInsightPercentsSchema,
    GoogleFirebaseFcmDataV1beta1MessageOutcomePercents:
      GoogleFirebaseFcmDataV1beta1MessageOutcomePercentsSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
  })
  .get('/v1beta1/:parent/deliveryData', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.fcmdataProjectsAndroidAppsDeliveryDataListParams,
    query: V1beta1Model.fcmdataProjectsAndroidAppsDeliveryDataListQuery,
    response: { 200: 'GoogleFirebaseFcmDataV1beta1ListAndroidDeliveryDataResponse' },
    detail: {
      tags: ['projects'],
      description: 'List aggregate delivery data for the given Android application.',
      operationId: 'fcmdata.projects.androidApps.deliveryData.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
