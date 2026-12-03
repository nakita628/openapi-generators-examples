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
  PresenceSchema,
  ProximitySchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { PresencesModel } from './model'

export const presences = new Elysia()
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
    Presence: PresenceSchema,
    Proximity: ProximitySchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    Technology: TechnologySchema,
    TimeCreated: TimeCreatedSchema,
    TimeMoved: TimeMovedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/presences', ({ query }) => { throw new Error('Not implemented') }, {
    query: PresencesModel.getPresencesQuery,
    response: { 200: PresencesModel.getPresencesResponse200 },
    detail: { tags: ['presences'], summary: 'Get all presences', operationId: 'getPresences' },
  })
  .get('/presences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PresencesModel.getPresenceByIdParams,
    response: { 200: 'Presence' },
    detail: { tags: ['presences'], summary: 'Get presence', operationId: 'getPresenceById' },
  })
