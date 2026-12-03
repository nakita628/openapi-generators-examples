import { Elysia, t } from 'elysia'
import { CatchementAreasModel } from './model'

export const catchementAreas = new Elysia()
  .get('/catchement_areas', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: CatchementAreasModel.ListAllCatchementAreasHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Catchement Areas'],
      summary: 'List all catchement areas',
      operationId: 'List all catchement areas',
    },
  })
  .get('/catchement_areas/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CatchementAreasModel.GetACatchementAreaParams,
    headers: CatchementAreasModel.GetACatchementAreaHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Catchement Areas'],
      summary: 'Get a Catchement Area',
      operationId: 'Get a Catchement Area',
    },
  })
