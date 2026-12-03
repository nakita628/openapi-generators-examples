import { Elysia } from 'elysia'
import {
  AirportSchema,
  AirportResourceSchema,
  AirportResponseSchema,
  CoordinateSchema,
  LinkSchema,
  NameSchema,
} from '../../components/schemas'
import { ReferencesModel } from './model'

export const references = new Elysia()
  .model({
    Airport: AirportSchema,
    AirportResource: AirportResourceSchema,
    AirportResponse: AirportResponseSchema,
    Coordinate: CoordinateSchema,
    Link: LinkSchema,
    Name: NameSchema,
  })
  .get('/references/aircraft/:aircraftCode', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ReferencesModel.ReferencesAircraftByAircraftCodeGetParams,
    query: ReferencesModel.ReferencesAircraftByAircraftCodeGetQuery,
    headers: ReferencesModel.ReferencesAircraftByAircraftCodeGetHeaders,
    response: { 200: ReferencesModel.ReferencesAircraftByAircraftCodeGetResponse200 },
    detail: {
      tags: ['Reference Data'],
      summary: 'Aircraft',
      description: 'List all aircraft types or one specific aircraft type.',
      operationId: 'ReferencesAircraftByAircraftCodeGet',
      security: [{ auth: [] }],
    },
  })
  .get('/references/airlines/:airlineCode', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ReferencesModel.ReferencesAirlinesByAirlineCodeGetParams,
    query: ReferencesModel.ReferencesAirlinesByAirlineCodeGetQuery,
    headers: ReferencesModel.ReferencesAirlinesByAirlineCodeGetHeaders,
    response: { 200: ReferencesModel.ReferencesAirlinesByAirlineCodeGetResponse200 },
    detail: {
      tags: ['Reference Data'],
      summary: 'Airlines',
      description: 'List all airlines or one specific airline.',
      operationId: 'ReferencesAirlinesByAirlineCodeGet',
      security: [{ auth: [] }],
    },
  })
  .get('/references/airports/:airportCode', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ReferencesModel.ReferencesAirportsByAirportCodeGetParams,
    query: ReferencesModel.ReferencesAirportsByAirportCodeGetQuery,
    headers: ReferencesModel.ReferencesAirportsByAirportCodeGetHeaders,
    response: { 200: 'AirportResponse' },
    detail: {
      tags: ['Reference Data'],
      summary: 'Airports',
      description:
        'List all airports or one specific airport. All airports response is very large. It is possible to request the response in a specific language.',
      operationId: 'ReferencesAirportsByAirportCodeGet',
      security: [{ auth: [] }],
    },
  })
  .get('/references/cities/:cityCode', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ReferencesModel.ReferencesCitiesByCityCodeGetParams,
    query: ReferencesModel.ReferencesCitiesByCityCodeGetQuery,
    headers: ReferencesModel.ReferencesCitiesByCityCodeGetHeaders,
    response: { 200: ReferencesModel.ReferencesCitiesByCityCodeGetResponse200 },
    detail: {
      tags: ['Reference Data'],
      summary: 'Cities',
      description:
        'List all cities or one specific city. It is possible to request the response in a specific language.',
      operationId: 'ReferencesCitiesByCityCodeGet',
      security: [{ auth: [] }],
    },
  })
  .get('/references/countries/:countryCode', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ReferencesModel.ReferencesCountriesByCountryCodeGetParams,
    query: ReferencesModel.ReferencesCountriesByCountryCodeGetQuery,
    headers: ReferencesModel.ReferencesCountriesByCountryCodeGetHeaders,
    response: { 200: ReferencesModel.ReferencesCountriesByCountryCodeGetResponse200 },
    detail: {
      tags: ['Reference Data'],
      summary: 'Countries',
      description:
        'List all countries or one specific country. It is possible to request the response in a specific language.',
      operationId: 'ReferencesCountriesByCountryCodeGet',
      security: [{ auth: [] }],
    },
  })
