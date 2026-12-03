import { Elysia, t } from 'elysia'
import { MapsModel } from './model'

export const maps = new Elysia()
  .get('/maps/chr/:chromosome/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: MapsModel.getChromosomeByAssemblyUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chromosome', 'Map'],
      summary: 'Return a list of chromosomes',
      operationId: 'getChromosomeByAssemblyUsingGET',
    },
  })
  .get('/maps/chr/:chromosome', ({ params }) => { throw new Error('Not implemented') }, {
    params: MapsModel.getChromosomesByAssemblyUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Chromosome', 'Map'],
      summary: 'Return a list of chromosomes',
      operationId: 'getChromosomesByAssemblyUsingGET',
    },
  })
  .get('/maps/:speciesTypeKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: MapsModel.getMapsBySpeciesUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Map'],
      summary: 'Return a list of assemblies',
      operationId: 'getMapsBySpeciesUsingGET',
    },
  })
