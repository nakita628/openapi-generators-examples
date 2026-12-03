import { Hono } from 'hono'
import {
  getApiV1BusinessItemIdHandler,
  getApiV1LayingBodyHandler,
  getApiV1ProcedureHandler,
  getApiV1ProcedureIdHandler,
  getApiV1ProposedNegativeStatutoryInstrumentHandler,
  getApiV1ProposedNegativeStatutoryInstrumentIdHandler,
  getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsHandler,
  getApiV1StatutoryInstrumentHandler,
  getApiV1StatutoryInstrumentIdHandler,
  getApiV1StatutoryInstrumentIdBusinessItemsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/BusinessItem/:id',
    getApiV1BusinessItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/LayingBody',
    getApiV1LayingBodyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Procedure',
    getApiV1ProcedureHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Procedure/:id',
    getApiV1ProcedureIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument',
    getApiV1ProposedNegativeStatutoryInstrumentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id',
    getApiV1ProposedNegativeStatutoryInstrumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id/BusinessItems',
    getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/StatutoryInstrument',
    getApiV1StatutoryInstrumentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/StatutoryInstrument/:id',
    getApiV1StatutoryInstrumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/StatutoryInstrument/:id/BusinessItems',
    getApiV1StatutoryInstrumentIdBusinessItemsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
