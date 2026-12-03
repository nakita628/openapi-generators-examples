import { Elysia } from 'elysia'
import {
  GoogleCloudAdvisorynotificationsV1AttachmentSchema,
  GoogleCloudAdvisorynotificationsV1CsvSchema,
  GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema,
  GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema,
  GoogleCloudAdvisorynotificationsV1MessageSchema,
  GoogleCloudAdvisorynotificationsV1MessageBodySchema,
  GoogleCloudAdvisorynotificationsV1NotificationSchema,
  GoogleCloudAdvisorynotificationsV1SubjectSchema,
  GoogleCloudAdvisorynotificationsV1TextSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudAdvisorynotificationsV1Attachment:
      GoogleCloudAdvisorynotificationsV1AttachmentSchema,
    GoogleCloudAdvisorynotificationsV1Csv: GoogleCloudAdvisorynotificationsV1CsvSchema,
    GoogleCloudAdvisorynotificationsV1CsvCsvRow: GoogleCloudAdvisorynotificationsV1CsvCsvRowSchema,
    GoogleCloudAdvisorynotificationsV1ListNotificationsResponse:
      GoogleCloudAdvisorynotificationsV1ListNotificationsResponseSchema,
    GoogleCloudAdvisorynotificationsV1Message: GoogleCloudAdvisorynotificationsV1MessageSchema,
    GoogleCloudAdvisorynotificationsV1MessageBody:
      GoogleCloudAdvisorynotificationsV1MessageBodySchema,
    GoogleCloudAdvisorynotificationsV1Notification:
      GoogleCloudAdvisorynotificationsV1NotificationSchema,
    GoogleCloudAdvisorynotificationsV1Subject: GoogleCloudAdvisorynotificationsV1SubjectSchema,
    GoogleCloudAdvisorynotificationsV1Text: GoogleCloudAdvisorynotificationsV1TextSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.advisorynotificationsOrganizationsLocationsNotificationsGetParams,
    query: V1Model.advisorynotificationsOrganizationsLocationsNotificationsGetQuery,
    response: { 200: 'GoogleCloudAdvisorynotificationsV1Notification' },
    detail: {
      tags: ['organizations'],
      description: 'Gets a notification.',
      operationId: 'advisorynotifications.organizations.locations.notifications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.advisorynotificationsOrganizationsLocationsNotificationsListParams,
    query: V1Model.advisorynotificationsOrganizationsLocationsNotificationsListQuery,
    response: { 200: 'GoogleCloudAdvisorynotificationsV1ListNotificationsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists notifications under a given parent.',
      operationId: 'advisorynotifications.organizations.locations.notifications.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
