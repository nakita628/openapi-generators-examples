import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BoundariesQuerySchema,
  BoundaryUploadSchema,
  ExportSchema,
  UploadSchema,
  UploadStatusQuerySchema,
  _204Response,
  _304Response,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _409Response,
  _416Response,
  _429Response,
  _500Response,
  _503Response,
  FetchApplicationActivitiesOkResponse,
  FetchApplicationActivitiesPartialResponse,
  FetchApplicationActivityOkResponse,
  FetchApplicationActivityPartialResponse,
  FetchBoundariesOkResponse,
  FetchBoundaryByIdOkResponse,
  FetchExportContentsByIdPartialResponse,
  FetchExportStatusByIdOkResponse,
  FetchFarmOrganizationByTypeAndIdOkResponse,
  FetchFieldByIdOkResponse,
  FetchFieldsOkResponse,
  FetchFieldsPartialResponse,
  FetchHarvestActivitiesOkResponse,
  FetchHarvestActivitiesPartialResponse,
  FetchHarvestActivityOkResponse,
  FetchHarvestActivityPartialResponse,
  FetchOperationsOkResponse,
  FetchPlantingActivitiesOkResponse,
  FetchPlantingActivitiesPartialResponse,
  FetchPlantingActivityOkResponse,
  FetchPlantingActivityPartialResponse,
  FetchResourceOwnerOkResponse,
  FetchScoutingObservationAttachmentContentsOkResponse,
  FetchScoutingObservationAttachmentContentsPartialResponse,
  FetchScoutingObservationAttachmentsOkResponse,
  FetchScoutingObservationAttachmentsPartialResponse,
  FetchScoutingObservationByIdOkResponse,
  FetchScoutingObservationsOkResponse,
  FetchScoutingObservationsPartialResponse,
  FetchUploadStatusByIdOkResponse,
  FetchUploadStatusesOkResponse,
  PostExportOkResponse,
  PostUploadOkResponse,
  ReportConflictResponse,
  ReportGoneResponse,
  UploadBoundaryOkResponse,
} from '../components'

export const v4Handler = new Hono()
  .post(
    '/v4/boundaries',
    describeRoute({
      description:
        'Upload a **Boundary** entry by passing the geometry of the boundary. This will store the boundary but will not create field in Climate FieldView and will not link to an existing field in Climate FieldView.\nThis is restricted to callers with **boundaries:write** scope.\nTo upload a field boundary for field creation in Climate FieldView, please use **POST /v4/uploads**.',
      operationId: 'uploadBoundary',
      responses: {
        '200': UploadBoundaryOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['boundaries:write'] }],
      summary: 'Upload a boundary',
      tags: ['Boundaries'],
    }),
    validator('json', BoundaryUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/boundaries/query',
    describeRoute({
      description: 'Retrieve multiple **Boundaries** (up to 10 per request).',
      operationId: 'fetchBoundaries',
      responses: {
        '200': FetchBoundariesOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['fields:read'] }],
      summary: 'Retrieve Boundaries in batch',
      tags: ['Boundaries'],
    }),
    validator('json', BoundariesQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/boundaries/:boundaryId',
    describeRoute({
      description: 'Retrieve a **Boundary** by ID.',
      operationId: 'fetchBoundaryById',
      responses: {
        '200': FetchBoundaryByIdOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
      summary: 'Retrieve a Boundary by ID',
      tags: ['Boundaries'],
    }),
    validator(
      'param',
      v.object({
        boundaryId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/exports',
    describeRoute({
      description:
        'Step one in requesting a data product. The method will return an **Export** ID which the caller will use in subsequent `GET` requests.\nThe following `contentTypes` may be requested:\n  * __application/vnd.climate.acrsi.geojson__ (Beta)\n     Exports the planting activities accessible by the authenticated user and optionally filtered by resource owner\n     as a [GeoJSON Feature Collection](https://tools.ietf.org/html/rfc7946#page-12).\n\n     The export request definition must contain the following properties:\n       * plantingStartDate\n       * plantingEndDate\n       * resourceOwnerId\n\n     Requires `exports:read` and `plantingActivitySummary:read` scope.\n  \n  * __application/vnd.climate.harvest.geojson__\n     Exports the harvesting activities accessible by the authenticated user and optionally filtered by resource owner\n     as a [GeoJSON Feature Collection](https://tools.ietf.org/html/rfc7946#page-12).\n\n     The export request definition must contain the following properties:\n       * harvestStartDate\n       * harvestEndDate\n       * resourceOwnerId\n\n     Requires `exports:read` and `plantingActivitySummary:read` scope.',
      operationId: 'postExport',
      responses: {
        '201': PostExportOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['exports:read'] }],
      summary: 'Initiate a new export request.',
      tags: ['Exports'],
    }),
    validator('json', ExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/exports/:exportId/contents',
    describeRoute({
      description:
        'Downloads larger than `5MiB` (`5242880 bytes`) in size must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB` (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`).',
      operationId: 'fetchExportContentsById',
      responses: {
        '204': _204Response,
        '206': FetchExportContentsByIdPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': ReportConflictResponse,
        '410': ReportGoneResponse,
        '416': _416Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['exports:read'] }],
      summary: 'Retrieve the binary contents of a processed export request.',
      tags: ['Exports'],
    }),
    validator(
      'param',
      v.object({
        exportId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ accept: v.string(), range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/exports/:exportId/status',
    describeRoute({
      description: 'Check the status of an **Export** by ID.',
      operationId: 'fetchExportStatusById',
      responses: {
        '200': FetchExportStatusByIdOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['exports:read'] }],
      summary: 'Retrieve the status of an Export.',
      tags: ['Exports'],
    }),
    validator(
      'param',
      v.object({
        exportId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/farmOrganizations/:farmOrganizationType/:farmOrganizationId',
    describeRoute({
      description: 'Retrieve a given **farm organization** by organization type and ID.',
      operationId: 'fetchFarmOrganizationByTypeAndId',
      responses: {
        '200': FetchFarmOrganizationByTypeAndIdOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['farmOrganizations:read'] }],
      summary: 'Retrieve a specific farm organization by organization type and ID',
      tags: ['FarmOrganizations'],
    }),
    validator(
      'param',
      v.object({
        farmOrganizationType: v.literal('farm'),
        farmOrganizationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields',
    describeRoute({
      description:
        'Retrieve list of **Fields**. Filter the results by field name if the `fieldName` query parameter is specified.',
      operationId: 'fetchFields',
      responses: {
        '200': FetchFieldsOkResponse,
        '206': FetchFieldsPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
      summary: 'Retrieve list of Fields',
      tags: ['Fields'],
    }),
    validator('query', v.partial(v.object({ fieldName: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-next-token': v.string(),
          'x-limit': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields/all',
    describeRoute({
      description:
        'Retrieve all fields the authenticated user has access to, including fields shared with the authenticated user from other resource owners. Filter the results by field name if the `fieldName` query parameter is specified.\nA 409 will be returned if the X-Next-Token has expired. When receiving a 409, the client should discard the X-Next-Token, discard all currently persisted fields for the user, and re-fetch fields from /fields/all.',
      operationId: 'fetchAllFields',
      responses: {
        '200': FetchFieldsOkResponse,
        '206': FetchFieldsPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
      summary: 'Retrieve list of all Fields the user has access to.',
      tags: ['Fields'],
    }),
    validator('query', v.partial(v.object({ fieldName: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-next-token': v.string(),
          'x-limit': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/fields/:fieldId',
    describeRoute({
      description: 'Retrieve a given **Field** by ID.',
      operationId: 'fetchFieldById',
      responses: {
        '200': FetchFieldByIdOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'fields:read'] }],
      summary: 'Retrieve a specific Field by ID',
      tags: ['Fields'],
    }),
    validator(
      'param',
      v.object({
        fieldId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asApplied',
    describeRoute({
      description:
        'Retrieve a list of application activities. The id in the response is used for  GET /v4/layers/asApplied/{activityId}/contents.',
      responses: {
        '200': FetchApplicationActivitiesOkResponse,
        '206': FetchApplicationActivitiesPartialResponse,
        '304': _304Response,
        '400': _400Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'asApplied:read'] }],
      summary: 'Retrieve a list of application activities',
      tags: ['Layers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          resourceOwnerId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          occurredAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          occurredBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.string(),
        'x-next-token': v.optional(v.string()),
        'x-limit': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asApplied/:activityId/contents',
    describeRoute({
      description:
        'Retrieve an individual application activity by id.  Ids are retrieved via the  /layers/asApplied route. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB`  (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`). The data is compressed using .zip format.',
      responses: {
        '200': FetchApplicationActivityOkResponse,
        '206': FetchApplicationActivityPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '416': _416Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['asApplied:read'] }],
      summary: 'Retrieve the raw application activity',
      tags: ['Layers'],
    }),
    validator(
      'param',
      v.object({
        activityId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ accept: v.string(), range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested',
    describeRoute({
      description:
        'Retrieve a list of harvest activities. The id in the response is used for  GET /v4/layers/asHarvested/{activityId}/contents.',
      responses: {
        '200': FetchHarvestActivitiesOkResponse,
        '206': FetchHarvestActivitiesPartialResponse,
        '304': _304Response,
        '400': _400Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'asHarvested:read'] }],
      summary: 'Retrieve a list of harvest activities',
      tags: ['Layers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          resourceOwnerId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          occurredAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          occurredBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.string(),
        'x-next-token': v.optional(v.string()),
        'x-limit': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asHarvested/:activityId/contents',
    describeRoute({
      description:
        'Retrieve an individual harvest activity by id.  Ids are retrieved via the  /layers/asHarvested route. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB`  (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`). The data is compressed using .zip format.',
      responses: {
        '200': FetchHarvestActivityOkResponse,
        '206': FetchHarvestActivityPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '416': _416Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['asHarvested:read'] }],
      summary: 'Retrieve the raw harvest activity',
      tags: ['Layers'],
    }),
    validator(
      'param',
      v.object({
        activityId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ accept: v.string(), range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted',
    describeRoute({
      description:
        'Retrieve a list of planting activities. The id in the response is used for  GET /v4/layers/asPlanted/{activityId}/contents.',
      responses: {
        '200': FetchPlantingActivitiesOkResponse,
        '206': FetchPlantingActivitiesPartialResponse,
        '304': _304Response,
        '400': _400Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'asPlanted:read'] }],
      summary: 'Retrieve a list of planting activities',
      tags: ['Layers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          resourceOwnerId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          occurredAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          occurredBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        accept: v.string(),
        'x-next-token': v.optional(v.string()),
        'x-limit': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/asPlanted/:activityId/contents',
    describeRoute({
      description:
        'Retrieve an individual planting activity by id.  Ids are retrieved via the  /layers/asPlanted route. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB`  (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`).  The data is compressed using .zip format.',
      responses: {
        '200': FetchPlantingActivityOkResponse,
        '206': FetchPlantingActivityPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '416': _416Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['asPlanted:read'] }],
      summary: 'Retrieve the raw planting activity',
      tags: ['Layers'],
    }),
    validator(
      'param',
      v.object({
        activityId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ accept: v.string(), range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations',
    describeRoute({
      description:
        'Retrieve a list of scouting observations created or updated by the user identified by the Authorization header.',
      responses: {
        '200': FetchScoutingObservationsOkResponse,
        '206': FetchScoutingObservationsPartialResponse,
        '304': _304Response,
        '400': _400Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
      summary: 'Retrieve a list of scouting observations',
      tags: ['Layers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          occurredAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          occurredBefore: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-next-token': v.string(),
          'x-limit': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId',
    describeRoute({
      description:
        'Retrieve an individual scouting observation by id.  Ids are retrieved via the /layers/scoutingObservations route.',
      responses: {
        '200': FetchScoutingObservationByIdOkResponse,
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
      summary: 'Retrieve individual scouting observation',
      tags: ['Layers'],
    }),
    validator(
      'param',
      v.object({
        scoutingObservationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments',
    describeRoute({
      description:
        'Retrieve attachments associated with a given scouting observation. Photos added to scouting notes in the FieldView app are capped to 20MB, and we won’t store photos larger than that in a scouting note.',
      responses: {
        '200': FetchScoutingObservationAttachmentsOkResponse,
        '206': FetchScoutingObservationAttachmentsPartialResponse,
        '304': _304Response,
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
      summary: 'Retrieve attachments associated with a given scouting observation.',
      tags: ['Layers'],
    }),
    validator(
      'param',
      v.object({
        scoutingObservationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-next-token': v.string(),
          'x-limit': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/layers/scoutingObservations/:scoutingObservationId/attachments/:attachmentId/contents',
    describeRoute({
      description:
        'Photos added to scouting notes in the FieldView app are capped to `20MiB` (`20971520 bytes`), and we won’t store photos larger than that in a scouting note. Downloads larger than `5MiB` (`5242880 bytes`) in size, must be downloaded in chunks no larger than `5MiB` (`5242880 bytes`) and no smaller than `1MiB` (`1048576 bytes`). The last chunk could be less than `1MiB` (`1048576 bytes`).',
      responses: {
        '200': FetchScoutingObservationAttachmentContentsOkResponse,
        '206': FetchScoutingObservationAttachmentContentsPartialResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '416': _416Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['platform', 'scouting:read'] }],
      summary: 'Retrieve the binary contents of a scouting observation’s attachment.',
      tags: ['Layers'],
    }),
    validator(
      'param',
      v.object({
        scoutingObservationId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        attachmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ accept: v.string(), range: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/operations/all',
    describeRoute({
      description:
        'Retrieve the **operations** accessible to the authenticated user. Filter the results by resource owner if the `resourceOwnerId` query parameter is specified.',
      operationId: 'fetchOperations',
      responses: {
        '200': FetchOperationsOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
      security: [{ api_key: [] }, { oauth2_authorization_code: ['operations:read'] }],
      summary: 'Retrieve the operations accessible to a a given user.',
      tags: ['Operations'],
    }),
    validator('query', v.partial(v.object({ resourceOwnerId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/resourceOwners/:resourceOwnerId',
    describeRoute({
      description: 'Retrieve a resource owner for the given `resourceOwnerId`.',
      operationId: 'getResourceOwner',
      responses: {
        '200': FetchResourceOwnerOkResponse,
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [
        { api_key: [] },
        { oauth2_authorization_code: ['platform', 'resourceOwners:read'] },
      ],
      summary: 'Retrieve a resource owner by ID',
      tags: ['ResourceOwners'],
    }),
    validator(
      'param',
      v.object({
        resourceOwnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads',
    describeRoute({
      description:
        "Step one in uploading a data product. The method will return an **Upload** ID which the caller will use in subsequent `PUT` requests.\nThe following `contentTypes` may be uploaded:\n    <details><summary>__image/vnd.climate.thermal.geotiff__</summary>\n\n    Allows for the upload of a thermal image. The image is a single band geotiff with 64 bit signed floating point values in degrees Celsius. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary>__image/vnd.climate.ndvi.geotiff__</summary>\n\n    Allows for the upload of a NDVI image. The image is a single band geotiff with 64 bit signed floating point values in the range of -1 to 1 inclusive. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary> __image/vnd.climate.rgb.geotiff__</summary>\n\n    Allows for the upload of a true color image. The image is a multi band geotiff with 24-bit composite values. Each band is 8 bits with values in the range of 0 to 255. The Coordinate Reference System (CRS) must be UTM with WGS84 datum. The geotiff must contain 3 bands in the order Red, Green, Blue.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * reflectanceComputeMethod - either TOA or GROUND\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary> __image/vnd.climate.rgb-nir.geotiff__</summary>\n\n    Allows for the upload of a Near Infrared (NIR) image. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * reflectanceComputeMethod - either TOA or GROUND\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary>__image/vnd.climate.rgb-cir.geotiff__</summary>\n\n    Allows for the upload of a Color Infrared (CIR) image. The Coordinate Reference System (CRS) must be UTM with WGS84 datum.\n\n    The following metadata entries are required to be embedded in the geotiff:\n      * acquisitionStartDate - ISO8601 date\n      * acquisitionEndDate - ISO8601 date\n      * isCalibrated - boolean\n\n    The following metadata entries are optional:\n      * sourceId - uuid referencing the asset in the partner's system\n      * fieldId - uuid referencing a field in the Climate system\n      * boundaryId - uuid referencing a boundary in the Climate system\n      * brandId - uuid referencing a partner's branding in the Climate system\n      * reflectanceComputeMethod - either TOA or GROUND\n      * name - name of the layer. The maximum number of characters that will be accepted as input is 20.\n\n    Requires either imagery:write or platform scope.\n  </details>\n  <details><summary> __application/vnd.climate.rx.planting.shp__</summary>\n\n    Allows for the upload of a planting prescription in shapefile format.  The upload must be an archive in the zip format.  It should contain one and only one of each of the following file types:\n      * .shp\n      * .shx\n      * .dbf\n\n    All files with the above suffixes must have the same prefix, ie Back40.shp, Back40.shx and Back40.dbf.\n\n    Requires either rx:write or platform scope.\n  </details>\n  <details><summary> __application/vnd.climate.prescription.zones.shp__</summary>\n\n    Allows for the upload of a zones prescription in shapefile format.  The upload must be an archive in the zip format.  It should contain one and only one of each of the following file types:\n      * .shp\n      * .shx\n      * .dbf\n\n    All files with the above suffixes must have the same prefix, ie Back40.shp, Back40.shx and Back40.dbf.\n\n    The following metadata entries are required:\n      * fieldId - field identifier for prescription zones.\n    \n    Requires either rxZones:write or platform scope.\n  </details>\n  <details><summary> __application/vnd.climate.modus.xml__</summary>\n\n    Allows for the upload of a soil sampling file in the modus 1.0 format with some restrictions.  The upload must be a single xml file.\n\n    The following elements are required to be present in the modus file.\n      * EventCode - Max length of 64 bytes\n      * EventDate - Must be in ISO8601\n      * SoilSample - Has a maxOccurs of 20k\n      * Depth - Has a maxOccurs of 50\n      * LabName - Must be non-empty.\n      * StartingDepth - 0 to 36 inclusive, default 0\n      * EndingDepth - 1 - 36 inclusive, default 1\n      * ColumnDepth\n      * DepthUnit - must be inches\n      * Geometry - point in wgs84\n    \n    Requires the soil:write scope.\n   </details>\n   <details><summary> __application/vnd.climate.stand-count.geojson__</summary>\n\n    Allows for the upload of a valid [geojson feature collection](https://tools.ietf.org/html/rfc7946#section-3.3).\n\n    Each feature in the collection must contain the following entry in its properties section:\n      * StandPPA - A count of the number of plants per acre:\n\n    Additionally, the type field of each feature's geometry field must be:\n      * Point\n\n    Requires `imagery:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.weed-count.geojson__</summary>\n\n    Allows for the upload of a valid [geojson feature collection](https://tools.ietf.org/html/rfc7946#section-3.3).\n\n    Each feature in the collection must contain the following entry in its properties section:\n      * StandPPA - A count of the number of plants per acre:\n\n    Additionally, the type field of each feature's geometry field must be:\n      * Point\n\n    Requires `imagery:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.as-applied.zip__</summary>\n\n    Allows for the upload of a valid application data [supported formats](https://support.climate.com/kt#/kA02A000000DjvOSAS/en_US).\n\n    The following metadata entries are required:\n      * fileName - name of the file being uploaded.\n\n    The following metadata entries are optional:\n      * resourceOwner - the grower's account email, where dealer/partner wants to upload data. As a prerequisite the grower must share their operation with the dealer/partner.\n\n    Requires `asApplied:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.as-planted.zip__</summary>\n\n    Allows for the upload of a valid planting data [supported formats](https://support.climate.com/kt#/kA02A000000DjvOSAS/en_US).\n\n    The following metadata entries are required:\n      * fileName - name of the file being uploaded.\n\n    The following metadata entries are optional:\n      * resourceOwner - the grower's account email, where dealer/partner wants to upload data. As a prerequisite the grower must share their operation with the dealer/partner.\n\n    Requires `asPlanted:write` scope.\n   </details>\n   <details><summary> __application/vnd.climate.as-harvested.zip__</summary>\n\n    Allows for the upload of a valid harvest data [supported formats](https://support.climate.com/kt#/kA02A000000DjvOSAS/en_US).\n\n    The following metadata entries are required:\n      * fileName - name of the file being uploaded.\n\n    The following metadata entries are optional:\n      * resourceOwner - the grower's account email, where dealer/partner wants to upload data. As a prerequisite the grower must share their operation with the dealer/partner.\n\n    Requires `asHarvested:write` scope.\n   </details>",
      operationId: 'postUpload',
      responses: {
        '201': PostUploadOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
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
      summary: 'Initiate a new upload',
      tags: ['Uploads'],
    }),
    validator('header', v.partial(v.object({ 'x-recipient-email': v.string() }))),
    validator('json', UploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/uploads/status/query',
    describeRoute({
      description: 'Check the status of multiple **Uploads** (up to 100 per request).',
      operationId: 'fetchUploadStatuses',
      responses: {
        '200': FetchUploadStatusesOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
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
      summary: 'Retrieve Upload statuses in batch',
      tags: ['Uploads'],
    }),
    validator('json', UploadStatusQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v4/uploads/:uploadId',
    describeRoute({
      description: 'Send chunked data for an **Upload**.',
      operationId: 'chunkedUpload',
      responses: {
        '204': _204Response,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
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
      summary: 'Chunked upload of data',
      tags: ['Uploads'],
    }),
    validator(
      'param',
      v.object({
        uploadId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'content-range': v.string(), 'content-type': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/uploads/:uploadId/status',
    describeRoute({
      description: 'Check the status of an **Upload** by ID.',
      operationId: 'fetchUploadStatusById',
      responses: {
        '200': FetchUploadStatusByIdOkResponse,
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '429': _429Response,
        '500': _500Response,
        '503': _503Response,
      },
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
      summary: 'Retrieve Upload status',
      tags: ['Uploads'],
    }),
    validator(
      'param',
      v.object({
        uploadId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
