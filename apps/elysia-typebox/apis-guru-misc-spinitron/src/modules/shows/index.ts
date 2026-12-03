import { Elysia } from 'elysia'
import {
  BaseIndexResponseSchema,
  ErrorSchema,
  LinkSchema,
  PaginationSchema,
  ShowSchema,
} from '../../components/schemas'
import { ShowsModel } from './model'

export const shows = new Elysia()
  .model({
    BaseIndexResponse: BaseIndexResponseSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Pagination: PaginationSchema,
    Show: ShowSchema,
  })
  .get('/shows', ({ query }) => { throw new Error('Not implemented') }, {
    query: ShowsModel.getShowsQuery,
    response: { 200: ShowsModel.getShowsResponse200, 422: 'Error' },
    detail: {
      tags: ['Show'],
      summary: 'Returns scheduled shows optionally filtered by {start} and/or {end} datetimes',
      description:
        "**Terminology**: Spinitron defines a *show* as a radio program. A show can have one or more *schedules*,\neach of which may specify either an *occurence* or a *repetition*, which represents a set of occurences.\nThus scheduled shows have occurences that, for example, may be displayed in a calendar.\n\nIn the response, `items` is an array of objects representing occurences of scheduled shows.\n\nYou may optionally filter `items` to a datetime *range* by including in the request {start} and/or {end}\nparameters, both of which must be no more than one hour in the past. An occurence starting at {end} is\nincluded in the reponse.\n\n`itmes` can include occurences that begin *or* end within the filter range. A show that goes on air before\n{start} appears in `items` if it ends *after* but not *at* {start}. An occurence starting at or before {end}\nis included.\n\nIf the request omits the {start} parameter, the server sets its value to the current time so that the filter\nrange's start is always defined. If the request specifies {end} then the requested range is *bounded*,\notherwise it is *unbounded*.\n\nFor a bounded request, `items` includes *every* occurence of all shows occuring in the range. The only\ndifference between objects in `items` representing a given show will be the `start` field value.\n\nFor an unbounded request, `items` includes *only one* occurence per show, specifically, the\nnext occurrence after {start} of all shows occuring after {start}.\n\nUse an unbounded request to get a straight list all shows. Use a bounded request to get a calendar/agenda\nof shows expanded into occurrences by thir shedules and repetitions.\n\nObjects in `items` are ordered first by `datetime` and then by `id`.\n",
      operationId: 'getShows',
    },
  })
  .get('/shows/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShowsModel.getShowsByIdParams,
    query: ShowsModel.getShowsByIdQuery,
    response: { 200: 'Show', 404: 'Error' },
    detail: {
      tags: ['Show'],
      summary: 'Get a Show by id',
      description:
        'The response object represents the next occurence of the show specified by {id}.\n\nStatus 404 is returned if a show with {id} does not exist or if it does but all its scheduled occurences elapsed in the past.\n',
      operationId: 'getShowsById',
    },
  })
