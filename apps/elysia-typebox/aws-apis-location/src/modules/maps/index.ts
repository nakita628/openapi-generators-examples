import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BlobSchema,
  ConflictExceptionSchema,
  CreateMapResponseSchema,
  DeleteMapResponseSchema,
  DescribeMapResponseSchema,
  GeoArnSchema,
  GetMapGlyphsResponseSchema,
  GetMapSpritesResponseSchema,
  GetMapStyleDescriptorResponseSchema,
  GetMapTileResponseSchema,
  InternalServerExceptionSchema,
  ListMapsResponseSchema,
  ListMapsResponseEntrySchema,
  ListMapsResponseEntryListSchema,
  MapConfigurationSchema,
  MapStyleSchema,
  PricingPlanSchema,
  ResourceDescriptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TokenSchema,
  UpdateMapResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { MapsModel } from './model'

export const maps = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Blob: BlobSchema,
    ConflictException: ConflictExceptionSchema,
    CreateMapResponse: CreateMapResponseSchema,
    DeleteMapResponse: DeleteMapResponseSchema,
    DescribeMapResponse: DescribeMapResponseSchema,
    GeoArn: GeoArnSchema,
    GetMapGlyphsResponse: GetMapGlyphsResponseSchema,
    GetMapSpritesResponse: GetMapSpritesResponseSchema,
    GetMapStyleDescriptorResponse: GetMapStyleDescriptorResponseSchema,
    GetMapTileResponse: GetMapTileResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListMapsResponse: ListMapsResponseSchema,
    ListMapsResponseEntry: ListMapsResponseEntrySchema,
    ListMapsResponseEntryList: ListMapsResponseEntryListSchema,
    MapConfiguration: MapConfigurationSchema,
    MapStyle: MapStyleSchema,
    PricingPlan: PricingPlanSchema,
    ResourceDescription: ResourceDescriptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UpdateMapResponse: UpdateMapResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/maps/v0/maps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MapsModel.CreateMapHeaders,
    body: MapsModel.CreateMapBody,
    response: {
      200: 'CreateMapResponse',
      480: 'InternalServerException',
      481: 'ConflictException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a map resource in your Amazon Web Services account, which provides map tiles of different styles sourced from global location data providers.</p> <note> <p>If your application is tracking or routing assets you use in your business, such as delivery vehicles or employees, you must not use Esri as your geolocation provider. See section 82 of the <a href="http://aws.amazon.com/service-terms">Amazon Web Services service terms</a> for more details.</p> </note>',
      operationId: 'CreateMap',
    },
  })
  .get('/maps/v0/maps/:MapName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MapsModel.DescribeMapParams,
    headers: MapsModel.DescribeMapHeaders,
    response: {
      200: 'DescribeMapResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the map resource details.',
      operationId: 'DescribeMap',
    },
  })
  .delete('/maps/v0/maps/:MapName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MapsModel.DeleteMapParams,
    headers: MapsModel.DeleteMapHeaders,
    response: {
      200: 'DeleteMapResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a map resource from your Amazon Web Services account.</p> <note> <p>This operation deletes the resource permanently. If the map is being used in an application, the map may not render.</p> </note>',
      operationId: 'DeleteMap',
    },
  })
  .patch('/maps/v0/maps/:MapName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MapsModel.UpdateMapParams,
    headers: MapsModel.UpdateMapHeaders,
    body: MapsModel.UpdateMapBody,
    response: {
      200: 'UpdateMapResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified properties of a given map resource.',
      operationId: 'UpdateMap',
    },
  })
  .get(
    '/maps/v0/maps/:MapName/glyphs/:FontStack/:FontUnicodeRange',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: MapsModel.GetMapGlyphsParams,
      query: MapsModel.GetMapGlyphsQuery,
      headers: MapsModel.GetMapGlyphsHeaders,
      response: {
        200: 'GetMapGlyphsResponse',
        480: 'InternalServerException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'ValidationException',
        484: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description: 'Retrieves glyphs used to display labels on a map.',
        operationId: 'GetMapGlyphs',
      },
    },
  )
  .get('/maps/v0/maps/:MapName/sprites/:FileName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MapsModel.GetMapSpritesParams,
    query: MapsModel.GetMapSpritesQuery,
    headers: MapsModel.GetMapSpritesHeaders,
    response: {
      200: 'GetMapSpritesResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the sprite sheet corresponding to a map resource. The sprite sheet is a PNG image paired with a JSON document describing the offsets of individual icons that will be displayed on a rendered map.',
      operationId: 'GetMapSprites',
    },
  })
  .get('/maps/v0/maps/:MapName/style-descriptor', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MapsModel.GetMapStyleDescriptorParams,
    query: MapsModel.GetMapStyleDescriptorQuery,
    headers: MapsModel.GetMapStyleDescriptorHeaders,
    response: {
      200: 'GetMapStyleDescriptorResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the map style descriptor from a map resource. </p> <p>The style descriptor contains speciﬁcations on how features render on a map. For example, what data to display, what order to display the data in, and the style for the data. Style descriptors follow the Mapbox Style Specification.</p>',
      operationId: 'GetMapStyleDescriptor',
    },
  })
  .get('/maps/v0/maps/:MapName/tiles/:Z/:X/:Y', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: MapsModel.GetMapTileParams,
    query: MapsModel.GetMapTileQuery,
    headers: MapsModel.GetMapTileHeaders,
    response: {
      200: 'GetMapTileResponse',
      480: 'InternalServerException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves a vector data tile from the map resource. Map tiles are used by clients to render a map. they're addressed using a grid arrangement with an X coordinate, Y coordinate, and Z (zoom) level. </p> <p>The origin (0, 0) is the top left of the map. Increasing the zoom level by 1 doubles both the X and Y dimensions, so a tile containing data for the entire world at (0/0/0) will be split into 4 tiles at zoom 1 (1/0/0, 1/0/1, 1/1/0, 1/1/1).</p>",
      operationId: 'GetMapTile',
    },
  })
  .post('/maps/v0/list-maps', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: MapsModel.ListMapsQuery,
    headers: MapsModel.ListMapsHeaders,
    body: MapsModel.ListMapsBody,
    response: {
      200: 'ListMapsResponse',
      480: 'InternalServerException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Lists map resources in your Amazon Web Services account.',
      operationId: 'ListMaps',
    },
  })
