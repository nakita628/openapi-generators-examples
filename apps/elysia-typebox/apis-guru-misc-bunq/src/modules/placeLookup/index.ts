import { Elysia } from 'elysia'
import { ErrorSchema, PlacePhotoLookupContentListingSchema } from '../../components/schemas'
import { PlaceLookupModel } from './model'

export const placeLookup = new Elysia()
  .model({
    Error: ErrorSchema,
    PlacePhotoLookupContentListing: PlacePhotoLookupContentListingSchema,
  })
  .get('/place-lookup/:place-lookupID/photo/:photoID/content', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PlaceLookupModel.List_all_Content_for_PlaceLookup_PhotoParams,
    headers: PlaceLookupModel.List_all_Content_for_PlaceLookup_PhotoHeaders,
    response: {
      200: PlaceLookupModel.List_all_Content_for_PlaceLookup_PhotoResponse200,
      400: PlaceLookupModel.List_all_Content_for_PlaceLookup_PhotoResponse400,
    },
    detail: {
      tags: ['content'],
      description: 'View endpoint for place opening periods.',
      operationId: 'List_all_Content_for_PlaceLookup_Photo',
    },
  })
