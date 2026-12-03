import { Elysia } from 'elysia'
import {
  AccessConfigurationSchema,
  AccessTypeSchema,
  DefaultSegmentDeliveryConfigurationSchema,
  HttpConfigurationSchema,
  ListSourceLocationsResponseSchema,
  SecretsManagerAccessTokenConfigurationSchema,
  SegmentDeliveryConfigurationSchema,
  SourceLocationSchema,
  ListOfSegmentDeliveryConfigurationSchema,
  ListOfSourceLocationSchema,
  MapOfStringSchema,
  StringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'
import { SourcelocationsModel } from './model'

export const sourcelocations = new Elysia()
  .model({
    AccessConfiguration: AccessConfigurationSchema,
    AccessType: AccessTypeSchema,
    DefaultSegmentDeliveryConfiguration: DefaultSegmentDeliveryConfigurationSchema,
    HttpConfiguration: HttpConfigurationSchema,
    ListSourceLocationsResponse: ListSourceLocationsResponseSchema,
    SecretsManagerAccessTokenConfiguration: SecretsManagerAccessTokenConfigurationSchema,
    SegmentDeliveryConfiguration: SegmentDeliveryConfigurationSchema,
    SourceLocation: SourceLocationSchema,
    ListOfSegmentDeliveryConfiguration: ListOfSegmentDeliveryConfigurationSchema,
    ListOfSourceLocation: ListOfSourceLocationSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
    TimestampUnix: TimestampUnixSchema,
  })
  .get('/sourceLocations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SourcelocationsModel.ListSourceLocationsQuery,
    headers: SourcelocationsModel.ListSourceLocationsHeaders,
    response: { 200: 'ListSourceLocationsResponse' },
    detail: {
      tags: [],
      description:
        'Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources.',
      operationId: 'ListSourceLocations',
    },
  })
