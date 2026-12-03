import { Hono } from 'hono'
import {
  getCircuitsCircuitTerminationsIndexHandler,
  postCircuitsCircuitTerminationsIndexHandler,
  getCircuitsCircuitTerminationsIdIndexHandler,
  putCircuitsCircuitTerminationsIdIndexHandler,
  deleteCircuitsCircuitTerminationsIdIndexHandler,
  patchCircuitsCircuitTerminationsIdIndexHandler,
  getCircuitsCircuitTypesIndexHandler,
  postCircuitsCircuitTypesIndexHandler,
  getCircuitsCircuitTypesIdIndexHandler,
  putCircuitsCircuitTypesIdIndexHandler,
  deleteCircuitsCircuitTypesIdIndexHandler,
  patchCircuitsCircuitTypesIdIndexHandler,
  getCircuitsCircuitsIndexHandler,
  postCircuitsCircuitsIndexHandler,
  getCircuitsCircuitsIdIndexHandler,
  putCircuitsCircuitsIdIndexHandler,
  deleteCircuitsCircuitsIdIndexHandler,
  patchCircuitsCircuitsIdIndexHandler,
  getCircuitsProvidersIndexHandler,
  postCircuitsProvidersIndexHandler,
  getCircuitsProvidersIdIndexHandler,
  putCircuitsProvidersIdIndexHandler,
  deleteCircuitsProvidersIdIndexHandler,
  patchCircuitsProvidersIdIndexHandler,
  getCircuitsProvidersIdGraphsIndexHandler,
} from '../routes'

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    getCircuitsCircuitTerminationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/circuit-terminations/',
    postCircuitsCircuitTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/circuit-terminations/:id/',
    getCircuitsCircuitTerminationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/circuit-terminations/:id/',
    putCircuitsCircuitTerminationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/circuit-terminations/:id/',
    deleteCircuitsCircuitTerminationsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/circuit-terminations/:id/',
    patchCircuitsCircuitTerminationsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/circuit-types/',
    getCircuitsCircuitTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/circuit-types/',
    postCircuitsCircuitTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/circuit-types/:id/',
    getCircuitsCircuitTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/circuit-types/:id/',
    putCircuitsCircuitTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/circuit-types/:id/',
    deleteCircuitsCircuitTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/circuit-types/:id/',
    patchCircuitsCircuitTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/circuits/',
    getCircuitsCircuitsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/circuits/',
    postCircuitsCircuitsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/circuits/:id/',
    getCircuitsCircuitsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/circuits/:id/',
    putCircuitsCircuitsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/circuits/:id/',
    deleteCircuitsCircuitsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/circuits/:id/',
    patchCircuitsCircuitsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/providers/',
    getCircuitsProvidersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/providers/',
    postCircuitsProvidersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/providers/:id/',
    getCircuitsProvidersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/providers/:id/',
    putCircuitsProvidersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/providers/:id/',
    deleteCircuitsProvidersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/providers/:id/',
    patchCircuitsProvidersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/providers/:id/graphs/',
    getCircuitsProvidersIdGraphsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
