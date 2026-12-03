import { Elysia, t } from 'elysia'
import {
  BatchTrackerCollectionSchema,
  BatchTrackerCollectionDefinitionsLinkDescriptionListSchema,
  CarrierSchema,
  DateNoTimeSchema,
  DateTimeSchema,
  DefinitionsLinkDescriptionListSchema,
  DefinitionsTrackerIdentifierListSchema,
  ErrorSchema,
  ErrorDefinitionsLinkDescriptionListSchema,
  ErrorDetails2Schema,
  ErrorDetailsListSchema,
  ErrorListSchema,
  LinkDescriptionSchema,
  LinkDescription2Schema,
  LinkDescriptionListSchema,
  TrackerSchema,
  TrackerCollectionSchema,
  TrackerIdentifierSchema,
  TrackerIdentifierCollectionSchema,
  TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema,
  TrackerIdentifierListSchema,
  TrackerListSchema,
  TrackingNumberTypeSchema,
  TrackingStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    BatchTrackerCollection: BatchTrackerCollectionSchema,
    BatchTrackerCollectionDefinitionsLinkDescriptionList:
      BatchTrackerCollectionDefinitionsLinkDescriptionListSchema,
    Carrier: CarrierSchema,
    DateNoTime: DateNoTimeSchema,
    DateTime: DateTimeSchema,
    DefinitionsLinkDescriptionList: DefinitionsLinkDescriptionListSchema,
    DefinitionsTrackerIdentifierList: DefinitionsTrackerIdentifierListSchema,
    Error: ErrorSchema,
    ErrorDefinitionsLinkDescriptionList: ErrorDefinitionsLinkDescriptionListSchema,
    ErrorDetails2: ErrorDetails2Schema,
    ErrorDetailsList: ErrorDetailsListSchema,
    ErrorList: ErrorListSchema,
    LinkDescription: LinkDescriptionSchema,
    LinkDescription2: LinkDescription2Schema,
    LinkDescriptionList: LinkDescriptionListSchema,
    Tracker: TrackerSchema,
    TrackerCollection: TrackerCollectionSchema,
    TrackerIdentifier: TrackerIdentifierSchema,
    TrackerIdentifierCollection: TrackerIdentifierCollectionSchema,
    TrackerIdentifierCollectionDefinitionsLinkDescriptionList:
      TrackerIdentifierCollectionDefinitionsLinkDescriptionListSchema,
    TrackerIdentifierList: TrackerIdentifierListSchema,
    TrackerList: TrackerListSchema,
    TrackingNumberType: TrackingNumberTypeSchema,
    TrackingStatus: TrackingStatusSchema,
  })
  .post('/v1/shipping/trackers-batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TrackerCollection',
    response: {
      200: 'BatchTrackerCollection',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['trackers-batch'],
      summary: 'Add tracking information for multiple PayPal transactions',
      description:
        '<blockquote><strong>Deprecation notice:</strong> Adding tracking details for an order through <code>/v1/shipping/trackers-batch</code> is deprecated as its a legacy way of integration. Use the new <a href="/docs/tracking/orders-api/integrate/">Orders v2 API</a> to share tracking details with PayPal.</blockquote>Adds tracking information, with or without tracking numbers, for multiple PayPal transactions. Accepts up to 20 tracking IDs. For more information, see <a href="/docs/tracking/tracking-api/integrate/#link-addtrackinginformationwithtrackingnumbers">Add tracking information with tracking numbers</a> and <a href="/docs/tracking/tracking-api/integrate/#link-addtrackinginformationwithouttrackingnumbers">Add tracking information without tracking numbers</a>.',
      operationId: 'trackers-batch.post',
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
    },
  })
  .get('/v1/shipping/trackers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.trackersBatchGetQuery,
    response: { 200: 'Tracker', default: 'Error' },
    detail: {
      tags: ['trackers'],
      summary: 'List tracking information',
      description:
        'Lists tracking information that meet search criteria. The tracking ID is required but the tracking number is optional.',
      operationId: 'trackers-batch.get',
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/shipping/trackers/read',
            'https://uri.paypal.com/services/shipping/trackers/readwrite',
          ],
        },
      ],
    },
  })
  .post('/v1/shipping/trackers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TrackerCollection',
    response: { 200: 'TrackerIdentifierCollection', default: 'Error' },
    detail: {
      tags: ['trackers'],
      summary: 'Add tracking information for PayPal transaction',
      description: 'Adds tracking information for a PayPal transaction.',
      operationId: 'trackers.post',
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
    },
  })
  .get('/v1/shipping/trackers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.trackersGetParams,
    query: V1Model.trackersGetQuery,
    response: { 200: 'Tracker', default: 'Error' },
    detail: {
      tags: ['trackers'],
      summary: 'Show tracking information',
      description: 'Shows tracking information, by tracker ID, for a PayPal transaction.',
      operationId: 'trackers.get',
      security: [
        {
          Oauth2: [
            'https://uri.paypal.com/services/shipping/trackers/read',
            'https://uri.paypal.com/services/shipping/trackers/readwrite',
          ],
        },
      ],
    },
  })
  .put('/v1/shipping/trackers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.trackersPutParams,
    body: 'Tracker',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['trackers'],
      summary: 'Update or cancel tracking information for PayPal transaction',
      description:
        'Updates or cancels the tracking information for a PayPal transaction, by ID. To cancel tracking information, call this method and set the status to CANCELLED. For more information, see <a href="/docs/tracking/tracking-api/integrate/#link-updateorcanceltrackinginformation">Update or cancel tracking information</a>.',
      operationId: 'trackers.put',
      security: [{ Oauth2: ['https://uri.paypal.com/services/shipping/trackers/readwrite'] }],
    },
  })
