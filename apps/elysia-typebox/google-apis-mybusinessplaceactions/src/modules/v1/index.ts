import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListPlaceActionLinksResponseSchema,
  ListPlaceActionTypeMetadataResponseSchema,
  PlaceActionLinkSchema,
  PlaceActionTypeMetadataSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListPlaceActionLinksResponse: ListPlaceActionLinksResponseSchema,
    ListPlaceActionTypeMetadataResponse: ListPlaceActionTypeMetadataResponseSchema,
    PlaceActionLink: PlaceActionLinkSchema,
    PlaceActionTypeMetadata: PlaceActionTypeMetadataSchema,
  })
  .get('/v1/placeActionTypeMetadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.mybusinessplaceactionsPlaceActionTypeMetadataListQuery,
    response: { 200: 'ListPlaceActionTypeMetadataResponse' },
    detail: {
      tags: ['placeActionTypeMetadata'],
      description: 'Returns the list of available place action types for a location or country.',
      operationId: 'mybusinessplaceactions.placeActionTypeMetadata.list',
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksGetParams,
    query: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksGetQuery,
    response: { 200: 'PlaceActionLink' },
    detail: {
      tags: ['locations'],
      description: 'Gets the specified place action link.',
      operationId: 'mybusinessplaceactions.locations.placeActionLinks.get',
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksDeleteParams,
    query: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['locations'],
      description: 'Deletes a place action link from the specified location.',
      operationId: 'mybusinessplaceactions.locations.placeActionLinks.delete',
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksPatchParams,
    query: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksPatchQuery,
    body: 'PlaceActionLink',
    response: { 200: 'PlaceActionLink' },
    detail: {
      tags: ['locations'],
      description: 'Updates the specified place action link and returns it.',
      operationId: 'mybusinessplaceactions.locations.placeActionLinks.patch',
    },
  })
  .get('/v1/:parent/placeActionLinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksListParams,
    query: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksListQuery,
    response: { 200: 'ListPlaceActionLinksResponse' },
    detail: {
      tags: ['locations'],
      description: 'Lists the place action links for the specified location.',
      operationId: 'mybusinessplaceactions.locations.placeActionLinks.list',
    },
  })
  .post('/v1/:parent/placeActionLinks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksCreateParams,
    query: V1Model.mybusinessplaceactionsLocationsPlaceActionLinksCreateQuery,
    body: 'PlaceActionLink',
    response: { 200: 'PlaceActionLink' },
    detail: {
      tags: ['locations'],
      description:
        'Creates a place action link associated with the specified location, and returns it. The request is considered duplicate if the `parent`, `place_action_link.uri` and `place_action_link.place_action_type` are the same as a previous request.',
      operationId: 'mybusinessplaceactions.locations.placeActionLinks.create',
    },
  })
