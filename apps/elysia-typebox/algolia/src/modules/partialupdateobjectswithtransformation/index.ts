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
import { PartialupdateobjectswithtransformationModel } from './model'

export const partialupdateobjectswithtransformation = new Elysia()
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
  .post('/partialUpdateObjectsWithTransformation', ({ query }) => { throw new Error('Not implemented') }, {
    query: PartialupdateobjectswithtransformationModel.partialUpdateObjectsWithTransformationQuery,
    response: {
      200: PartialupdateobjectswithtransformationModel.partialUpdateObjectsWithTransformationResponse200,
      400: 'ErrorBase',
    },
    detail: {
      tags: ['search'],
      summary:
        'Save objects to an Algolia index by leveraging the Transformation pipeline setup using the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push)',
      description:
        'Helper: Similar to the `partialUpdateObjects` method but requires a Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push) to be created first, in order to transform records before indexing them to Algolia. The `region` must have been passed to the client instantiation method.\n',
      operationId: 'partialUpdateObjectsWithTransformation',
    },
  })
