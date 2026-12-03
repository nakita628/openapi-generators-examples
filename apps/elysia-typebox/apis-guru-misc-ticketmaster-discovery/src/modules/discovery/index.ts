import { Elysia, t } from 'elysia'
import { DiscoveryModel } from './model'

export const discovery = new Elysia()
  .get('/discovery/v2/attractions', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoveryModel.findQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Attraction Search',
      description:
        'Find attractions (artists, sports, packages, plays and so on) and filter your search by name, and much more.',
      operationId: 'find',
    },
  })
  .get('/discovery/v2/attractions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getParams,
    query: DiscoveryModel.getQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Attraction Details',
      description:
        'Get details for a specific attraction using the unique identifier for the attraction.',
      operationId: 'get',
    },
  })
  .get('/discovery/v2/classifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoveryModel.getDiscoveryV2ClassificationsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Classification Search',
      description:
        'Find classifications and filter your search by name, and much more. Classifications help define the nature of attractions and events.',
      operationId: 'getDiscoveryV2Classifications',
    },
  })
  .get('/discovery/v2/classifications/genres/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getGenreParams,
    query: DiscoveryModel.getGenreQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Genre Details',
      description: 'Get details for a specific genre using its unique identifier.',
      operationId: 'getGenre',
    },
  })
  .get('/discovery/v2/classifications/segments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getSegmentParams,
    query: DiscoveryModel.getSegmentQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Segment Details',
      description: 'Get details for a specific segment using its unique identifier.',
      operationId: 'getSegment',
    },
  })
  .get('/discovery/v2/classifications/subgenres/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getSubgenreParams,
    query: DiscoveryModel.getSubgenreQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Sub-Genre Details',
      description: 'Get details for a specific sub-genre using its unique identifier.',
      operationId: 'getSubgenre',
    },
  })
  .get('/discovery/v2/classifications/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getDiscoveryV2ClassificationsByIdParams,
    query: DiscoveryModel.getDiscoveryV2ClassificationsByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Classification Details',
      description:
        'Get details for a specific segment, genre, or sub-genre using its unique identifier.',
      operationId: 'getDiscoveryV2ClassificationsById',
    },
  })
  .get('/discovery/v2/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoveryModel.getDiscoveryV2EventsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Event Search',
      description:
        'Find events and filter your search by location, date, availability, and much more.',
      operationId: 'getDiscoveryV2Events',
    },
  })
  .get('/discovery/v2/events/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getDiscoveryV2EventsByIdParams,
    query: DiscoveryModel.getDiscoveryV2EventsByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Event Details',
      description:
        'Get details for a specific event using the unique identifier for the event. This includes the venue and location, the attraction(s), and the Ticketmaster Website URL for purchasing tickets for the event.',
      operationId: 'getDiscoveryV2EventsById',
    },
  })
  .get('/discovery/v2/events/:id/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getImagesParams,
    query: DiscoveryModel.getImagesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Event Images',
      description: 'Get images for a specific event using the unique identifier for the event.',
      operationId: 'getImages',
    },
  })
  .get('/discovery/v2/suggest', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoveryModel.getDiscoveryV2SuggestQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['v2'],
      summary: 'Find Suggest',
      description: 'Find search suggestions and filter your suggestions by location, source, etc.',
      operationId: 'getDiscoveryV2Suggest',
    },
  })
  .get('/discovery/v2/venues', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoveryModel.getDiscoveryV2VenuesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Venue Search',
      description: 'Find venues and filter your search by name, and much more.',
      operationId: 'getDiscoveryV2Venues',
    },
  })
  .get('/discovery/v2/venues/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoveryModel.getDiscoveryV2VenuesByIdParams,
    query: DiscoveryModel.getDiscoveryV2VenuesByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Venue Details',
      description: 'Get details for a specific venue using the unique identifier for the venue.',
      operationId: 'getDiscoveryV2VenuesById',
    },
  })
