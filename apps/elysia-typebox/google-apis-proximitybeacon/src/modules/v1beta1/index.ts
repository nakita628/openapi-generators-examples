import { Elysia } from 'elysia'
import {
  AdvertisedIdSchema,
  AttachmentInfoSchema,
  BeaconSchema,
  BeaconAttachmentSchema,
  BeaconInfoSchema,
  DateSchema,
  DeleteAttachmentsResponseSchema,
  DiagnosticsSchema,
  EmptySchema,
  EphemeralIdRegistrationSchema,
  EphemeralIdRegistrationParamsSchema,
  GetInfoForObservedBeaconsRequestSchema,
  GetInfoForObservedBeaconsResponseSchema,
  IndoorLevelSchema,
  LatLngSchema,
  ListBeaconAttachmentsResponseSchema,
  ListBeaconsResponseSchema,
  ListDiagnosticsResponseSchema,
  ListNamespacesResponseSchema,
  NamespaceSchema,
  ObservationSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AdvertisedId: AdvertisedIdSchema,
    AttachmentInfo: AttachmentInfoSchema,
    Beacon: BeaconSchema,
    BeaconAttachment: BeaconAttachmentSchema,
    BeaconInfo: BeaconInfoSchema,
    Date: DateSchema,
    DeleteAttachmentsResponse: DeleteAttachmentsResponseSchema,
    Diagnostics: DiagnosticsSchema,
    Empty: EmptySchema,
    EphemeralIdRegistration: EphemeralIdRegistrationSchema,
    EphemeralIdRegistrationParams: EphemeralIdRegistrationParamsSchema,
    GetInfoForObservedBeaconsRequest: GetInfoForObservedBeaconsRequestSchema,
    GetInfoForObservedBeaconsResponse: GetInfoForObservedBeaconsResponseSchema,
    IndoorLevel: IndoorLevelSchema,
    LatLng: LatLngSchema,
    ListBeaconAttachmentsResponse: ListBeaconAttachmentsResponseSchema,
    ListBeaconsResponse: ListBeaconsResponseSchema,
    ListDiagnosticsResponse: ListDiagnosticsResponseSchema,
    ListNamespacesResponse: ListNamespacesResponseSchema,
    Namespace: NamespaceSchema,
    Observation: ObservationSchema,
  })
  .post('/v1beta1/beaconinfo:getforobserved', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.proximitybeaconBeaconinfoGetforobservedQuery,
    body: 'GetInfoForObservedBeaconsRequest',
    response: { 200: 'GetInfoForObservedBeaconsResponse' },
    detail: {
      tags: ['beaconinfo'],
      description:
        'Given one or more beacon observations, returns any beacon information and attachments accessible to your application. Authorize by using the [API key](https://developers.google.com/beacons/proximity/get-started#request_a_browser_api_key) for the application.',
      operationId: 'proximitybeacon.beaconinfo.getforobserved',
    },
  })
  .get('/v1beta1/beacons', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.proximitybeaconBeaconsListQuery,
    response: { 200: 'ListBeaconsResponse' },
    detail: {
      tags: ['beacons'],
      description:
        'Searches the beacon registry for beacons that match the given search criteria. Only those beacons that the client has permission to list will be returned. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .post('/v1beta1/beacons:register', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.proximitybeaconBeaconsRegisterQuery,
    body: 'Beacon',
    response: { 200: 'Beacon' },
    detail: {
      tags: ['beacons'],
      description:
        'Registers a previously unregistered beacon given its `advertisedId`. These IDs are unique within the system. An ID can be registered only once. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.register',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .get('/v1beta1/eidparams', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.proximitybeaconGetEidparamsQuery,
    response: { 200: 'EphemeralIdRegistrationParams' },
    detail: {
      tags: ['v1beta1'],
      description:
        "Gets the Proximity Beacon API's current public key and associated parameters used to initiate the Diffie-Hellman key exchange required to register a beacon that broadcasts the Eddystone-EID format. This key changes periodically; clients may cache it and re-use the same public key to provision and register multiple beacons. However, clients should be prepared to refresh this key when they encounter an error registering an Eddystone-EID beacon.",
      operationId: 'proximitybeacon.getEidparams',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .get('/v1beta1/namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.proximitybeaconNamespacesListQuery,
    response: { 200: 'ListNamespacesResponse' },
    detail: {
      tags: ['namespaces'],
      description:
        'Lists all attachment namespaces owned by your Google Developers Console project. Attachment data associated with a beacon must include a namespaced type, and the namespace must be owned by your project. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.namespaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .delete('/v1beta1/:attachmentName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsAttachmentsDeleteParams,
    query: V1beta1Model.proximitybeaconBeaconsAttachmentsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['beacons'],
      description:
        'Deletes the specified attachment for the given beacon. Each attachment has a unique attachment name (`attachmentName`) which is returned when you fetch the attachment data via this API. You specify this with the delete request to control which attachment is removed. This operation cannot be undone. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.attachments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .get('/v1beta1/:attachmentName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsGetParams,
    query: V1beta1Model.proximitybeaconBeaconsGetQuery,
    response: { 200: 'Beacon' },
    detail: {
      tags: ['beacons'],
      description:
        "Returns detailed information about the specified beacon. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project. Requests may supply an Eddystone-EID beacon name in the form: `beacons/4!beaconId` where the `beaconId` is the base16 ephemeral ID broadcast by the beacon. The returned `Beacon` object will contain the beacon's stable Eddystone-UID. Clients not authorized to resolve the beacon's ephemeral Eddystone-EID broadcast will receive an error.",
      operationId: 'proximitybeacon.beacons.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .put('/v1beta1/:attachmentName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsUpdateParams,
    query: V1beta1Model.proximitybeaconBeaconsUpdateQuery,
    body: 'Beacon',
    response: { 200: 'Beacon' },
    detail: {
      tags: ['beacons'],
      description:
        'Updates the information about the specified beacon. **Any field that you do not populate in the submitted beacon will be permanently erased**, so you should follow the "read, modify, write" pattern to avoid inadvertently destroying data. Changes to the beacon status via this method will be silently ignored. To update beacon status, use the separate methods on this API for activation, deactivation, and decommissioning. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .delete('/v1beta1/:attachmentName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsDeleteParams,
    query: V1beta1Model.proximitybeaconBeaconsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['beacons'],
      description:
        'Deletes the specified beacon including all diagnostics data for the beacon as well as any attachments on the beacon (including those belonging to other projects). This operation cannot be undone. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .get('/v1beta1/:attachmentName/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsAttachmentsListParams,
    query: V1beta1Model.proximitybeaconBeaconsAttachmentsListQuery,
    response: { 200: 'ListBeaconAttachmentsResponse' },
    detail: {
      tags: ['beacons'],
      description:
        'Returns the attachments for the specified beacon that match the specified namespaced-type pattern. To control which namespaced types are returned, you add the `namespacedType` query parameter to the request. You must either use `*/*`, to return all attachments, or the namespace must be one of the ones returned from the `namespaces` endpoint. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.attachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .post('/v1beta1/:attachmentName/attachments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsAttachmentsCreateParams,
    query: V1beta1Model.proximitybeaconBeaconsAttachmentsCreateQuery,
    body: 'BeaconAttachment',
    response: { 200: 'BeaconAttachment' },
    detail: {
      tags: ['beacons'],
      description:
        'Associates the given data with the specified beacon. Attachment data must contain two parts: - A namespaced type. - The actual attachment data itself. The namespaced type consists of two parts, the namespace and the type. The namespace must be one of the values returned by the `namespaces` endpoint, while the type can be a string of any characters except for the forward slash (`/`) up to 100 characters in length. Attachment data can be up to 1024 bytes long. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.attachments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .post('/v1beta1/:attachmentName/attachments:batchDelete', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsAttachmentsBatchDeleteParams,
    query: V1beta1Model.proximitybeaconBeaconsAttachmentsBatchDeleteQuery,
    response: { 200: 'DeleteAttachmentsResponse' },
    detail: {
      tags: ['beacons'],
      description:
        'Deletes multiple attachments on a given beacon. This operation is permanent and cannot be undone. You can optionally specify `namespacedType` to choose which attachments should be deleted. If you do not specify `namespacedType`, all your attachments on the given beacon will be deleted. You also may explicitly specify `*/*` to delete all. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.attachments.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .get('/v1beta1/:attachmentName/diagnostics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconBeaconsDiagnosticsListParams,
    query: V1beta1Model.proximitybeaconBeaconsDiagnosticsListQuery,
    response: { 200: 'ListDiagnosticsResponse' },
    detail: {
      tags: ['beacons'],
      description:
        'List the diagnostics for a single beacon. You can also list diagnostics for all the beacons owned by your Google Developers Console project by using the beacon name `beacons/-`. Authenticate using an [OAuth access token](https://developers.google.com/identity/protocols/OAuth2) from a signed-in user with **viewer**, **Is owner** or **Can edit** permissions in the Google Developers Console project.',
      operationId: 'proximitybeacon.beacons.diagnostics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
  .put('/v1beta1/:attachmentName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.proximitybeaconNamespacesUpdateParams,
    query: V1beta1Model.proximitybeaconNamespacesUpdateQuery,
    body: 'Namespace',
    response: { 200: 'Namespace' },
    detail: {
      tags: ['namespaces'],
      description:
        'Updates the information about the specified namespace. Only the namespace visibility can be updated.',
      operationId: 'proximitybeacon.namespaces.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
          Oauth2c: ['https://www.googleapis.com/auth/userlocation.beacon.registry'],
        },
      ],
    },
  })
