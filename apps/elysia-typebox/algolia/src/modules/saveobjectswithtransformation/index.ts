import { Elysia } from 'elysia'
import {
  CreatedAt2Schema,
  ErrorBaseSchema,
  EventSchema,
  EventIDSchema,
  EventStatusSchema,
  EventTypeSchema,
  PublishedAtSchema,
  RunIDSchema,
  WatchResponseSchema,
} from '../../components/schemas'
import { SaveobjectswithtransformationModel } from './model'

export const saveobjectswithtransformation = new Elysia()
  .model({
    CreatedAt2: CreatedAt2Schema,
    ErrorBase: ErrorBaseSchema,
    Event: EventSchema,
    EventID: EventIDSchema,
    EventStatus: EventStatusSchema,
    EventType: EventTypeSchema,
    PublishedAt: PublishedAtSchema,
    RunID: RunIDSchema,
    WatchResponse: WatchResponseSchema,
  })
  .get('/saveObjectsWithTransformation', ({ query }) => { throw new Error('Not implemented') }, {
    query: SaveobjectswithtransformationModel.saveObjectsWithTransformationQuery,
    response: {
      200: SaveobjectswithtransformationModel.saveObjectsWithTransformationResponse200,
      400: 'ErrorBase',
    },
    detail: {
      tags: ['search'],
      summary:
        'Save objects to an Algolia index by leveraging the Transformation pipeline setup using the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push)',
      description:
        'Helper: Similar to the `saveObjects` method but requires a Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push) to be created first, in order to transform records before indexing them to Algolia. The `region` must have been passed to the client instantiation method.\n',
      operationId: 'saveObjectsWithTransformation',
    },
  })
