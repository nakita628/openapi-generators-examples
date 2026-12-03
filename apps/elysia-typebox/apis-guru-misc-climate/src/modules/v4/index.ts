import { Elysia, t } from 'elysia'
import {
  ApplicationActivitiesSchema,
  ApplicationActivitySummarySchema,
  AreaSchema,
  BoundariesSchema,
  BoundariesQuerySchema,
  BoundarySchema,
  BoundaryPropertiesSchema,
  BoundaryUploadSchema,
  CreatedExportSchema,
  CreatedUploadSchema,
  EmptySchema,
  ErrorSchema,
  ExportSchema,
  ExportStatusSchema,
  FarmOrganizationSchema,
  FieldSchema,
  FieldsSchema,
  GeometrySchema,
  HarvestActivitiesSchema,
  HarvestActivitySummarySchema,
  MetadataSchema,
  OperationSchema,
  OperationsSchema,
  ParentSchema,
  PlantingActivitiesSchema,
  PlantingActivitySummarySchema,
  PointSchema,
  ResourceOwnerSchema,
  ScoutingObservationSchema,
  ScoutingObservationAttachmentSchema,
  ScoutingObservationAttachmentsSchema,
  ScoutingObservationSummarySchema,
  ScoutingObservationsSchema,
  ScoutingTagSchema,
  UploadSchema,
  UploadStatusSchema,
  UploadStatusQuerySchema,
  UploadStatusesSchema,
  UploadedBoundaryIdSchema,
} from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({
    ApplicationActivities: ApplicationActivitiesSchema,
    ApplicationActivitySummary: ApplicationActivitySummarySchema,
    Area: AreaSchema,
    Boundaries: BoundariesSchema,
    BoundariesQuery: BoundariesQuerySchema,
    Boundary: BoundarySchema,
    BoundaryProperties: BoundaryPropertiesSchema,
    BoundaryUpload: BoundaryUploadSchema,
    CreatedExport: CreatedExportSchema,
    CreatedUpload: CreatedUploadSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
    Export: ExportSchema,
    ExportStatus: ExportStatusSchema,
    FarmOrganization: FarmOrganizationSchema,
    Field: FieldSchema,
    Fields: FieldsSchema,
    Geometry: GeometrySchema,
    HarvestActivities: HarvestActivitiesSchema,
    HarvestActivitySummary: HarvestActivitySummarySchema,
    Metadata: MetadataSchema,
    Operation: OperationSchema,
    Operations: OperationsSchema,
    Parent: ParentSchema,
    PlantingActivities: PlantingActivitiesSchema,
    PlantingActivitySummary: PlantingActivitySummarySchema,
    Point: PointSchema,
    ResourceOwner: ResourceOwnerSchema,
    ScoutingObservation: ScoutingObservationSchema,
    ScoutingObservationAttachment: ScoutingObservationAttachmentSchema,
    ScoutingObservationAttachments: ScoutingObservationAttachmentsSchema,
    ScoutingObservationSummary: ScoutingObservationSummarySchema,
    ScoutingObservations: ScoutingObservationsSchema,
    ScoutingTag: ScoutingTagSchema,
    Upload: UploadSchema,
    UploadStatus: UploadStatusSchema,
    UploadStatusQuery: UploadStatusQuerySchema,
    UploadStatuses: UploadStatusesSchema,
    UploadedBoundaryId: UploadedBoundaryIdSchema,
  })
  .post('/v4/boundaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BoundaryUpload',
    response: {
      200: 'UploadedBoundaryId',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Boundaries'],
      summary: 'Upload a boundary',
      description:
        'Upload a **Boundary** entry by passing the geometry of the boundary. This will store the boundary but will not create field in Climate FieldView and will not link to an existing field in Climate FieldView.\nThis is restricted to callers with **boundaries:write** scope.\nTo upload a field boundary for field creation in Climate FieldView, please use **POST /v4/uploads**.',
      operationId: 'uploadBoundary',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['boundaries:write'] }],
    },
  })
  .post('/v4/boundaries/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BoundariesQuery',
    response: {
      200: 'Boundaries',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Boundaries'],
      summary: 'Retrieve Boundaries in batch',
      description: 'Retrieve multiple **Boundaries** (up to 10 per request).',
      operationId: 'fetchBoundaries',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['fields:read'] }],
    },
  })
  .get('/v4/boundaries/:boundaryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.fetchBoundaryByIdParams,
    response: {
      200: 'Boundary',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Boundaries'],
      summary: 'Retrieve a Boundary by ID',
      description: 'Retrieve a **Boundary** by ID.',
      operationId: 'fetchBoundaryById',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
    },
  })
  .post('/v4/exports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Export',
    response: {
      201: 'CreatedExport',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Exports'],
      summary: 'Initiate a new export request.',
      description:
        'Step one in requesting a data product. The method will return an **Export** ID which the caller will use in subsequent `GET` requests.\nThe following `contentTypes` may be requested:\n  * __application/vnd.climate.acrsi.geojson__ (Beta)\n     Exports the planting activities accessible by the authenticated user and optionally filtered by resource owner\n     as a [GeoJSON Feature Collection](https://tools.ietf.org/html/rfc7946#page-12).\n\n     The export request definition must contain the following properties:\n       * plantingStartDate\n       * plantingEndDate\n       * resourceOwnerId\n\n     Requires `exports:read` and `plantingActivitySummary:read` scope.\n  \n  * __application/vnd.climate.harvest.geojson__\n     Exports the harvesting activities accessible by the authenticated user and optionally filtered by resource owner\n     as a [GeoJSON Feature Collection](https://tools.ietf.org/html/rfc7946#page-12).\n\n     The export request definition must contain the following properties:\n       * harvestStartDate\n       * harvestEndDate\n       * resourceOwnerId\n\n     Requires `exports:read` and `plantingActivitySummary:read` scope.',
      operationId: 'postExport',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['exports:read'] }],
    },
  })
  .get('/v4/exports/:exportId/contents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.fetchExportContentsByIdParams,
    headers: V4Model.fetchExportContentsByIdHeaders,
    response: {
      204: t.Void(),
      206: t.Void(),
      304: 'Empty',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      410: 'Error',
      416: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Exports'],
      summary: 'Retrieve the binary contents of a processed export request.',
      description:
        'Downloads larger than `5MiB` (`5242880 bytes`) in size must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB` (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`).',
      operationId: 'fetchExportContentsById',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['exports:read'] }],
    },
  })
  .get('/v4/exports/:exportId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.fetchExportStatusByIdParams,
    response: {
      200: 'ExportStatus',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Exports'],
      summary: 'Retrieve the status of an Export.',
      description: 'Check the status of an **Export** by ID.',
      operationId: 'fetchExportStatusById',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['exports:read'] }],
    },
  })
  .get('/v4/farmOrganizations/:farmOrganizationType/:farmOrganizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.fetchFarmOrganizationByTypeAndIdParams,
    response: {
      200: 'FarmOrganization',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['FarmOrganizations'],
      summary: 'Retrieve a specific farm organization by organization type and ID',
      description: 'Retrieve a given **farm organization** by organization type and ID.',
      operationId: 'fetchFarmOrganizationByTypeAndId',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['farmOrganizations:read'] }],
    },
  })
  .get('/v4/fields', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.fetchFieldsQuery,
    headers: V4Model.fetchFieldsHeaders,
    response: {
      200: 'Fields',
      206: 'Fields',
      304: 'Empty',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Fields'],
      summary: 'Retrieve list of Fields',
      description:
        'Retrieve list of **Fields**. Filter the results by field name if the `fieldName` query parameter is specified.',
      operationId: 'fetchFields',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
    },
  })
  .get('/v4/fields/all', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.fetchAllFieldsQuery,
    headers: V4Model.fetchAllFieldsHeaders,
    response: {
      200: 'Fields',
      206: 'Fields',
      304: 'Empty',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Fields'],
      summary: 'Retrieve list of all Fields the user has access to.',
      description:
        'Retrieve all fields the authenticated user has access to, including fields shared with the authenticated user from other resource owners. Filter the results by field name if the `fieldName` query parameter is specified.\nA 409 will be returned if the X-Next-Token has expired. When receiving a 409, the client should discard the X-Next-Token, discard all currently persisted fields for the user, and re-fetch fields from /fields/all.',
      operationId: 'fetchAllFields',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
    },
  })
  .get('/v4/fields/:fieldId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.fetchFieldByIdParams,
    response: {
      200: 'Field',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Fields'],
      summary: 'Retrieve a specific Field by ID',
      description: 'Retrieve a given **Field** by ID.',
      operationId: 'fetchFieldById',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
    },
  })
  .get('/v4/layers/asApplied', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.getV4LayersAsAppliedQuery,
    headers: V4Model.getV4LayersAsAppliedHeaders,
    response: {
      200: 'ApplicationActivities',
      206: 'ApplicationActivities',
      304: 'Empty',
      400: 'Error',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve a list of application activities',
      description:
        'Retrieve a list of application activities. The id in the response is used for  GET /v4/layers/asApplied/{activityId}/contents.',
      operationId: 'getV4LayersAsApplied',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'asApplied:read'] }],
    },
  })
  .get('/v4/layers/asApplied/:activityId/contents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.getV4LayersAsAppliedByActivityIdContentsParams,
    headers: V4Model.getV4LayersAsAppliedByActivityIdContentsHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      304: 'Empty',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      416: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve the raw application activity',
      description:
        'Retrieve an individual application activity by id.  Ids are retrieved via the  /layers/asApplied route. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB`  (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`). The data is compressed using .zip format.',
      operationId: 'getV4LayersAsAppliedByActivityIdContents',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['asApplied:read'] }],
    },
  })
  .get('/v4/layers/asHarvested', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.getV4LayersAsHarvestedQuery,
    headers: V4Model.getV4LayersAsHarvestedHeaders,
    response: { 200: 'HarvestActivities', 206: 'HarvestActivities', 304: 'Empty', 400: 'Error' },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve a list of harvest activities',
      description:
        'Retrieve a list of harvest activities. The id in the response is used for  GET /v4/layers/asHarvested/{activityId}/contents.',
      operationId: 'getV4LayersAsHarvested',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'asHarvested:read'] }],
    },
  })
  .get('/v4/layers/asHarvested/:activityId/contents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.getV4LayersAsHarvestedByActivityIdContentsParams,
    headers: V4Model.getV4LayersAsHarvestedByActivityIdContentsHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      304: 'Empty',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      416: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve the raw harvest activity',
      description:
        'Retrieve an individual harvest activity by id.  Ids are retrieved via the  /layers/asHarvested route. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB`  (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`). The data is compressed using .zip format.',
      operationId: 'getV4LayersAsHarvestedByActivityIdContents',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['asHarvested:read'] }],
    },
  })
  .get('/v4/layers/asPlanted', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.getV4LayersAsPlantedQuery,
    headers: V4Model.getV4LayersAsPlantedHeaders,
    response: { 200: 'PlantingActivities', 206: 'PlantingActivities', 304: 'Empty', 400: 'Error' },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve a list of planting activities',
      description:
        'Retrieve a list of planting activities. The id in the response is used for  GET /v4/layers/asPlanted/{activityId}/contents.',
      operationId: 'getV4LayersAsPlanted',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'asPlanted:read'] }],
    },
  })
  .get('/v4/layers/asPlanted/:activityId/contents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.getV4LayersAsPlantedByActivityIdContentsParams,
    headers: V4Model.getV4LayersAsPlantedByActivityIdContentsHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      304: 'Empty',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      416: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve the raw planting activity',
      description:
        'Retrieve an individual planting activity by id.  Ids are retrieved via the  /layers/asPlanted route. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB`  (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`).  The data is compressed using .zip format.',
      operationId: 'getV4LayersAsPlantedByActivityIdContents',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['asPlanted:read'] }],
    },
  })
  .get('/v4/layers/scoutingObservations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.getV4LayersScoutingObservationsQuery,
    headers: V4Model.getV4LayersScoutingObservationsHeaders,
    response: {
      200: 'ScoutingObservations',
      206: 'ScoutingObservations',
      304: 'Empty',
      400: 'Error',
    },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve a list of scouting observations',
      description:
        'Retrieve a list of scouting observations created or updated by the user identified by the Authorization header.',
      operationId: 'getV4LayersScoutingObservations',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
    },
  })
  .get('/v4/layers/scoutingObservations/:scoutingObservationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.getV4LayersScoutingObservationsByScoutingObservationIdParams,
    response: { 200: 'ScoutingObservation', 400: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Layers'],
      summary: 'Retrieve individual scouting observation',
      description:
        'Retrieve an individual scouting observation by id.  Ids are retrieved via the /layers/scoutingObservations route.',
      operationId: 'getV4LayersScoutingObservationsByScoutingObservationId',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
    },
  })
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V4Model.getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsParams,
      headers: V4Model.getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsHeaders,
      response: {
        200: 'ScoutingObservationAttachments',
        206: 'ScoutingObservationAttachments',
        304: 'Empty',
        400: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Layers'],
        summary: 'Retrieve attachments associated with a given scouting observation.',
        description:
          'Retrieve attachments associated with a given scouting observation. Photos added to scouting notes in the FieldView app are capped to 20MB, and we won’t store photos larger than that in a scouting note.',
        operationId: 'getV4LayersScoutingObservationsByScoutingObservationIdAttachments',
        security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
      },
    },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments/:attachmentId/contents',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        V4Model.getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsByAttachmentIdContentsParams,
      headers:
        V4Model.getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsByAttachmentIdContentsHeaders,
      response: {
        200: t.Void(),
        206: t.Void(),
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        416: 'Error',
        500: 'Error',
        503: 'Error',
      },
      detail: {
        tags: ['Layers'],
        summary: 'Retrieve the binary contents of a scouting observation’s attachment.',
        description:
          'Photos added to scouting notes in the FieldView app are capped to `20MiB` (`20971520 bytes`), and we won’t store photos larger than that in a scouting note. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB` (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`).',
        operationId:
          'getV4LayersScoutingObservationsByScoutingObservationIdAttachmentsByAttachmentIdContents',
        security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
      },
    },
  )
  .get('/v4/operations/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.fetchOperationsQuery,
    response: {
      200: 'Operations',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Operations'],
      summary: 'Retrieve the operations accessible to a a given user.',
      description:
        'Retrieve the **operations** accessible to the authenticated user. Filter the results by resource owner if the `resourceOwnerId` query parameter is specified.',
      operationId: 'fetchOperations',
      security: [{ api_key: [] }, { oauth2_authorization_code: ['operations:read'] }],
    },
  })
  .get('/v4/resourceOwners/:resourceOwnerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.getResourceOwnerParams,
    response: { 200: 'ResourceOwner', 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['ResourceOwners'],
      summary: 'Retrieve a resource owner by ID',
      description: 'Retrieve a resource owner for the given `resourceOwnerId`.',
      operationId: 'getResourceOwner',
      security: [
        { api_key: [] },
        { oauth2_authorization_code: ['platform', 'resourceOwners:read'] },
      ],
    },
  })
  .post('/v4/uploads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.postUploadHeaders,
    body: 'Upload',
    response: {
      201: 'CreatedUpload',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Initiate a new upload',
      description:
        "Step one in uploading a data product. The method will return an **Upload** ID which the caller will use in subsequent `PUT` requests.\nThe following `contentTypes` may be uploaded:\n    <details><summary>__image/vnd.climate.thermal.geotiff__</summary>\n\n    Allows for the upload of a thermal image. The image is a single band geotiff with 64 bit signed floating point values in degrees Celsius. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary>__image/vnd.climate.ndvi.geotiff__</summary>\n\n    Allows for the upload of a NDVI image. The image is a single band geotiff with 64 bit signed floating point values in the range of -1 to 1 inclusive. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary> __image/vnd.climate.rgb.geotiff__</summary>\n\n    Allows for the upload of a true color image. The image is a multi band geotiff with 24-bit composite values. Each band is 8 bits with values in the range of 0 to 255. The Coordinate Reference System (CRS) must be UTM with WGS84 datum. The geotiff must contain 3 bands in the order Red, Green, Blue.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * reflectanceComputeMethod - either TOA or GROUND\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary> __image/vnd.climate.rgb-nir.geotiff__</summary>\n\n    Allows for the upload of a Near Infrared (NIR) image. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * reflectanceComputeMethod - either TOA or GROUND\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary>__image/vnd.climate.rgb-cir.geotiff__</summary>\n\n    Allows for the upload of a Color Infrared (CIR) image. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * reflectanceComputeMethod - either TOA or GROUND\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary> __application/vnd.climate.rx.planting.shp__</summary>\n\n    Allows for the upload of a planting prescription in shapefile format.  The upload must be an archive in the zip format.  It should contain one and only one of each of the following file types:\n      * .shp\n      * .shx\n      * .dbf\n\n    All files with the above suffixes must have the same prefix, ie Back40.shp, Back40.shx and Back40.dbf.\n\n    Requires either rx:write or platform scope.\n  </details>\n  <details><summary> __application/vnd.climate.prescription.zones.shp__</summary>\n\n    Allows for the upload of a zones prescription in shapefile format.  The upload must be an archive in the zip format.  It should contain one and only one of each of the following file types:\n      * .shp\n      * .shx\n      * .dbf\n\n    All files with the above suffixes must have the same prefix, ie Back40.shp, Back40.shx and Back40.dbf.\n\n    The following metadata entries are required:\n      * fieldId - field identifier for prescription zones.\n    \n    Requires either rxZones:write or platform scope.\n  </details>\n  <details><summary> __application/vnd.climate.modus.xml__</summary>\n\n    Allows for the upload of a soil sampling file in the modus 1.0 format with some restrictions.  The upload must be a single xml file.\n\n    The following elements are required to be present in the modus file.\n      * EventCode - Max length of 64 bytes\n      * EventDate - Must be in ISO8601\n      * SoilSample - Has a maxOccurs of 20k\n      * Depth - Has a maxOccurs of 50\n      * LabName - Must be non-empty.\n      * StartingDepth - 0 to 36 inclusive, default 0\n      * EndingDepth - 1 - 36 inclusive, default 1\n      * ColumnDepth\n      * DepthUnit - must be inches\n      * Geometry - point in wgs84\n    \n    Requires the soil:write scope.\n   </details>\n   <details><summary> __application/vnd.climate.stand-count.geojson__</summary>\n\n    Allows for the upload of a valid [geojson feature collection](https://tools.ietf.org/html/rfc7946#section-3.3).\n\n    Each feature in the collection must contain the following entry in its properties section:\n      * StandPPA - A count of the number of plants per acre:\n\n    Additionally, the type field of each feature's geometry field must be:\n      * Point\n\n    Requires `imagery:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.weed-count.geojson__</summary>\n\n    Allows for the upload of a valid [geojson feature collection](https://tools.ietf.org/html/rfc7946#section-3.3).\n\n    Each feature in the collection must contain the following entry in its properties section:\n      * StandPPA - A count of the number of plants per acre:\n\n    Additionally, the type field of each feature's geometry field must be:\n      * Point\n\n    Requires `imagery:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.as-applied.zip__</summary>\n\n    Allows for the upload of a valid application data [supported formats](https://support.climate.com/kt#/kA02A000000DjvOSAS/en_US).\n\n    The following metadata entries are required:\n      * fileName - name of the file being uploaded.\n\n    The following metadata entries are optional:\n      * resourceOwner - the grower's account email, where dealer/partner wants to upload data. As a prerequisite the grower must share their operation with the dealer/partner.\n\n    Requires `asApplied:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.as-planted.zip__</summary>\n\n    Allows for the upload of a valid planting data [supported formats](https://support.climate.com/kt#/kA02A000000DjvOSAS/en_US).\n\n    The following metadata entries are required:\n      * fileName - name of the file being uploaded.\n\n    The following metadata entries are optional:\n      * resourceOwner - the grower's account email, where dealer/partner wants to upload data. As a prerequisite the grower must share their operation with the dealer/partner.\n\n    Requires `asPlanted:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.as-harvested.zip__</summary>\n\n    Allows for the upload of a valid harvest data [supported formats](https://support.climate.com/kt#/kA02A000000DjvOSAS/en_US).\n\n    The following metadata entries are required:\n      * fileName - name of the file being uploaded.\n\n    The following metadata entries are optional:\n      * resourceOwner - the grower's account email, where dealer/partner wants to upload data. As a prerequisite the grower must share their operation with the dealer/partner.\n\n    Requires `asHarvested:write` scope.\n   </details>",
      operationId: 'postUpload',
      security: [
        { api_key: [] },
        {
          oauth2_authorization_code: [
            'platform',
            'fields:write',
            'imagery:write',
            'rx:write',
            'standCount:write',
            'weedCount:write',
            'asApplied:write',
            'asPlanted:write',
            'asHarvested:write',
          ],
        },
      ],
    },
  })
  .post('/v4/uploads/status/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadStatusQuery',
    response: {
      200: 'UploadStatuses',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Retrieve Upload statuses in batch',
      description: 'Check the status of multiple **Uploads** (up to 100 per request).',
      operationId: 'fetchUploadStatuses',
      security: [
        { api_key: [] },
        {
          oauth2_authorization_code: [
            'platform',
            'fields:write',
            'imagery:write',
            'rx:write',
            'asApplied:write',
            'asPlanted:write',
            'asHarvested:write',
          ],
        },
      ],
    },
  })
  .put('/v4/uploads/:uploadId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.chunkedUploadParams,
    headers: V4Model.chunkedUploadHeaders,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Chunked upload of data',
      description: 'Send chunked data for an **Upload**.',
      operationId: 'chunkedUpload',
      security: [
        { api_key: [] },
        {
          oauth2_authorization_code: [
            'platform',
            'fields:write',
            'imagery:write',
            'rx:write',
            'soil:write',
            'asApplied:write',
            'asPlanted:write',
            'asHarvested:write',
          ],
        },
      ],
    },
  })
  .get('/v4/uploads/:uploadId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.fetchUploadStatusByIdParams,
    response: {
      200: 'UploadStatus',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Uploads'],
      summary: 'Retrieve Upload status',
      description: 'Check the status of an **Upload** by ID.',
      operationId: 'fetchUploadStatusById',
      security: [
        { api_key: [] },
        {
          oauth2_authorization_code: [
            'platform',
            'fields:write',
            'imagery:write',
            'rx:write',
            'asApplied:write',
            'asPlanted:write',
            'asHarvested:write',
          ],
        },
      ],
    },
  })
