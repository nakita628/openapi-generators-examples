import { Elysia } from 'elysia'
import {
  CodeHexSchema,
  ConfigRequestSchema,
  CustomSchema,
  GeoCoordsReadOnlySchema,
  IdReadOnlySchema,
  ItemSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ItemUpdateSchema,
  LabelSchema,
  ListOfSetIdsSchema,
  LocationSchema,
  LocationRequestSchema,
  MetadataSchema,
  MoveCountSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({
    CodeHex: CodeHexSchema,
    ConfigRequest: ConfigRequestSchema,
    Custom: CustomSchema,
    GeoCoordsReadOnly: GeoCoordsReadOnlySchema,
    IdReadOnly: IdReadOnlySchema,
    Item: ItemSchema,
    ItemProtocol: ItemProtocolSchema,
    ItemType: ItemTypeSchema,
    ItemUpdate: ItemUpdateSchema,
    Label: LabelSchema,
    ListOfSetIds: ListOfSetIdsSchema,
    Location: LocationSchema,
    LocationRequest: LocationRequestSchema,
    Metadata: MetadataSchema,
    MoveCount: MoveCountSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    Technology: TechnologySchema,
    TimeCreated: TimeCreatedSchema,
    TimeMoved: TimeMovedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ItemsModel.getItemsQuery,
    response: { 200: ItemsModel.getItemsResponse200 },
    detail: { tags: ['items'], summary: 'Get all items', operationId: 'getItems' },
  })
  .post('/items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Item',
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['items'], summary: 'Create item', operationId: 'addItem' },
  })
  .get('/items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.getItemByIdParams,
    response: { 200: 'Item' },
    detail: { tags: ['items'], summary: 'Get item', operationId: 'getItemById' },
  })
  .put('/items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.updateItemParams,
    body: 'ItemUpdate',
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['items'], summary: 'Update existing item', operationId: 'updateItem' },
  })
  .delete('/items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.deleteItemParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: { tags: ['items'], summary: 'Delete item', operationId: 'deleteItem' },
  })
