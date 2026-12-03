import { Elysia, t } from 'elysia'
import { NamesModel } from './model'

export const names = new Elysia()
  .get('/names/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesChangesQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search for names with metadata changes in a given period',
      description:
        'Search for information about geographical names which have changed most recently within a specified time window.  Changes may include status cupdates and metadata corrections.',
      operationId: 'getNamesChanges',
    },
  })
  .get('/names/decisions/recent', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesDecisionsRecentQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search for names affected by recent naming decision',
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) within the last X days.",
      operationId: 'getNamesDecisionsRecent',
    },
  })
  .get('/names/decisions/year', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesDecisionsYearQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search for names affected by naming decisions in a given year',
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) in a given year.",
      operationId: 'getNamesDecisionsYear',
    },
  })
  .get('/names/inside', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesInsideQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search in a geographic area',
      description:
        'Search for information about geographical names that correspond to features within a geographic bounding box.  Various options and filter parameters are available to refine the search.',
      operationId: 'getNamesInside',
    },
  })
  .get('/names/near', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesNearQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search near to a geographic point',
      description:
        'Search for information about geographical names that correspond to features within a geographic area defined by a centre point and a radius.  Various options and filter parameters are available to refine the search.',
      operationId: 'getNamesNear',
    },
  })
  .get('/names/notOfficial/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesNotOfficialSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search by name, limit to unofficial names only',
      description:
        'Search for information about unofficial geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      operationId: 'getNamesNotOfficialSearch',
    },
  })
  .get('/names/official/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesOfficialSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search by name, limit to official names only',
      description:
        'Search for information about official geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      operationId: 'getNamesOfficialSearch',
    },
  })
  .get('/names/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['search', 'name'],
      summary: 'Search by name',
      description:
        'Search for information about geographical names by the text of the name itself.  The response will include both official and unofficial names.  Various options and filter parameters are available to refine the search.',
      operationId: 'getNamesSearch',
    },
  })
