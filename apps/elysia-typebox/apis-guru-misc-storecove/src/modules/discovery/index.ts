import { Elysia, t } from 'elysia'
import {
  CountrySchema,
  CountrySpecificationSchema,
  CountrySpecificationIdentifierSchema,
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
  ErrorModelSchema,
} from '../../components/schemas'
import { DiscoveryModel } from './model'

export const discovery = new Elysia()
  .model({
    Country: CountrySchema,
    CountrySpecification: CountrySpecificationSchema,
    CountrySpecificationIdentifier: CountrySpecificationIdentifierSchema,
    CountrySpecifications: CountrySpecificationsSchema,
    DiscoverableParticipant: DiscoverableParticipantSchema,
    DiscoveredParticipant: DiscoveredParticipantSchema,
    ErrorModel: ErrorModelSchema,
  })
  .post('/discovery/exists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscoverableParticipant',
    response: {
      200: 'DiscoveredParticipant',
      401: t.Void(),
      403: t.Void(),
      422: DiscoveryModel.discovery_existsResponse422,
    },
    detail: {
      tags: ['Discovery'],
      summary: 'Discover Network Participant Existence',
      description: 'Discover if a network participant exists.',
      operationId: 'discovery_exists',
    },
  })
  .get('/discovery/identifiers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CountrySpecifications', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Discovery'],
      summary: 'Discover Country Identifiers ** EXPERIMENTAL',
      description:
        'Discover the identifiers used in each country, for routing, for legal identification as well as for tax identification purposes. We are currently testing this endpoint with selected Customers. If you would like to participate, please contact us.',
      operationId: 'discovery_identifiers',
    },
  })
  .post('/discovery/receives', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiscoverableParticipant',
    response: {
      200: 'DiscoveredParticipant',
      401: t.Void(),
      403: t.Void(),
      422: DiscoveryModel.discovery_receivesResponse422,
    },
    detail: {
      tags: ['Discovery'],
      summary: 'Disover Network Participant',
      description: 'Discover a network participant and capabilities.',
      operationId: 'discovery_receives',
    },
  })
