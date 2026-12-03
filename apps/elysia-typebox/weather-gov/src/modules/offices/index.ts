import { Elysia, t } from 'elysia'
import { OfficesModel } from './model'

export const offices = new Elysia()
  .get('/offices/:officeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.officeParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a NWS forecast office',
      operationId: 'office',
    },
  })
  .get('/offices/:officeId/briefing', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_briefingParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns active briefing for an NWS office',
      operationId: 'office_briefing',
    },
  })
  .get('/offices/:officeId/briefing/download/latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_briefing_download_latestParams,
    response: { 302: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the latest briefing for an office',
      operationId: 'office_briefing_download_latest',
    },
  })
  .get('/offices/:officeId/briefing/download/:briefingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_briefing_downloadParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a briefing for an office',
      operationId: 'office_briefing_download',
    },
  })
  .get('/offices/:officeId/headlines/:headlineId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_headlineParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a specific news headline for a given NWS office',
      operationId: 'office_headline',
    },
  })
  .get('/offices/:officeId/headlines', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_headlinesParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of news headlines for a given NWS office',
      operationId: 'office_headlines',
    },
  })
  .get('/offices/:officeId/weatherstories', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_weatherstoryParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns active weather stories for an NWS office',
      operationId: 'office_weatherstory',
    },
  })
  .get('/offices/:officeId/weatherstories/download/:imageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OfficesModel.office_weatherstory_imageParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the image for a weather story',
      operationId: 'office_weatherstory_image',
    },
  })
