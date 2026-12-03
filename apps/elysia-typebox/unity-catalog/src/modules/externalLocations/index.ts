import { Elysia, t } from 'elysia'
import {
  CreateExternalLocationSchema,
  ExternalLocationInfoSchema,
  ListExternalLocationsResponseSchema,
  UpdateExternalLocationSchema,
} from '../../components/schemas'
import { ExternalLocationsModel } from './model'

export const externalLocations = new Elysia()
  .model({
    CreateExternalLocation: CreateExternalLocationSchema,
    ExternalLocationInfo: ExternalLocationInfoSchema,
    ListExternalLocationsResponse: ListExternalLocationsResponseSchema,
    UpdateExternalLocation: UpdateExternalLocationSchema,
  })
  .get('/external-locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExternalLocationsModel.listExternalLocationsQuery,
    response: { 200: 'ListExternalLocationsResponse' },
    detail: {
      tags: ['External Locations'],
      summary: 'List external locations',
      description:
        'Gets an array of external locations (ExternalLocationInfo objects) from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nLocations visible only through BROWSE are included only with include_browse=true\nand return discovery metadata with browse_only=true.\n',
      operationId: 'listExternalLocations',
    },
  })
  .post('/external-locations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateExternalLocation',
    response: { 200: 'ExternalLocationInfo' },
    detail: {
      tags: ['External Locations'],
      summary: 'Create an external location',
      description:
        'Creates a new external location entry in the metastore. The caller must be a metastore admin to be able to create external locations.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.\n',
      operationId: 'createExternalLocation',
    },
  })
  .get('/external-locations/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExternalLocationsModel.getExternalLocationParams,
    query: ExternalLocationsModel.getExternalLocationQuery,
    response: { 200: 'ExternalLocationInfo' },
    detail: {
      tags: ['External Locations'],
      summary: 'Get an external location',
      description:
        'Gets an external location from the metastore. The caller must be a metastore admin, the owner of the external location, or a user with some privilege on the external location.\nA BROWSE grant alone requires include_browse=true and returns discovery metadata\nwith browse_only=true.\n',
      operationId: 'getExternalLocation',
    },
  })
  .delete('/external-locations/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExternalLocationsModel.deleteExternalLocationParams,
    query: ExternalLocationsModel.deleteExternalLocationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['External Locations'],
      summary: 'Delete an external location',
      description:
        'Deletes the specified external location from the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, the deletion fails while the location is in use: a table, volume\nor registered model is stored under it, a catalog or schema keeps its managed storage\nunder it, or a storage cleanup is pending there.',
      operationId: 'deleteExternalLocation',
    },
  })
  .patch('/external-locations/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExternalLocationsModel.updateExternalLocationParams,
    body: 'UpdateExternalLocation',
    response: { 200: 'ExternalLocationInfo' },
    detail: {
      tags: ['External Locations'],
      summary: 'Update an external location',
      description:
        'Updates an external location in the metastore.\nThe caller must be a metastore admin, the external location owner,\nor have MANAGE on the external location.\nUnless force is true, changing the url fails if the location is in use (as described for\ndeleting it), unless the new url is the same as, or a parent of, the old one.\nEXPERIMENTAL: a location whose credential is `s3_compatible` must have an `s3://` URL;\notherwise the request fails with `INVALID_ARGUMENT`.',
      operationId: 'updateExternalLocation',
    },
  })
