import { Hono } from 'hono'
import {
  getCircuitsCircuitTerminationsIndexHandler,
  putCircuitsCircuitTerminationsIndexHandler,
  postCircuitsCircuitTerminationsIndexHandler,
  deleteCircuitsCircuitTerminationsIndexHandler,
  patchCircuitsCircuitTerminationsIndexHandler,
  getCircuitsCircuitTerminationsIdIndexHandler,
  putCircuitsCircuitTerminationsIdIndexHandler,
  deleteCircuitsCircuitTerminationsIdIndexHandler,
  patchCircuitsCircuitTerminationsIdIndexHandler,
  getCircuitsCircuitTerminationsIdPathsIndexHandler,
  getCircuitsCircuitTypesIndexHandler,
  putCircuitsCircuitTypesIndexHandler,
  postCircuitsCircuitTypesIndexHandler,
  deleteCircuitsCircuitTypesIndexHandler,
  patchCircuitsCircuitTypesIndexHandler,
  getCircuitsCircuitTypesIdIndexHandler,
  putCircuitsCircuitTypesIdIndexHandler,
  deleteCircuitsCircuitTypesIdIndexHandler,
  patchCircuitsCircuitTypesIdIndexHandler,
  getCircuitsCircuitsIndexHandler,
  putCircuitsCircuitsIndexHandler,
  postCircuitsCircuitsIndexHandler,
  deleteCircuitsCircuitsIndexHandler,
  patchCircuitsCircuitsIndexHandler,
  getCircuitsCircuitsIdIndexHandler,
  putCircuitsCircuitsIdIndexHandler,
  deleteCircuitsCircuitsIdIndexHandler,
  patchCircuitsCircuitsIdIndexHandler,
  getCircuitsProviderNetworksIndexHandler,
  putCircuitsProviderNetworksIndexHandler,
  postCircuitsProviderNetworksIndexHandler,
  deleteCircuitsProviderNetworksIndexHandler,
  patchCircuitsProviderNetworksIndexHandler,
  getCircuitsProviderNetworksIdIndexHandler,
  putCircuitsProviderNetworksIdIndexHandler,
  deleteCircuitsProviderNetworksIdIndexHandler,
  patchCircuitsProviderNetworksIdIndexHandler,
  getCircuitsProvidersIndexHandler,
  putCircuitsProvidersIndexHandler,
  postCircuitsProvidersIndexHandler,
  deleteCircuitsProvidersIndexHandler,
  patchCircuitsProvidersIndexHandler,
  getCircuitsProvidersIdIndexHandler,
  putCircuitsProvidersIdIndexHandler,
  deleteCircuitsProvidersIdIndexHandler,
  patchCircuitsProvidersIdIndexHandler,
} from '../routes'

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    getCircuitsCircuitTerminationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/circuit-terminations/',
    putCircuitsCircuitTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/circuit-terminations/',
    postCircuitsCircuitTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/circuit-terminations/',
    deleteCircuitsCircuitTerminationsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/circuit-terminations/',
    patchCircuitsCircuitTerminationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/circuits/circuit-terminations/:id/paths/',
    getCircuitsCircuitTerminationsIdPathsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/circuit-types/',
    getCircuitsCircuitTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/circuit-types/',
    putCircuitsCircuitTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/circuit-types/',
    postCircuitsCircuitTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/circuit-types/',
    deleteCircuitsCircuitTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/circuit-types/',
    patchCircuitsCircuitTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/circuits/circuits/',
    putCircuitsCircuitsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/circuits/',
    postCircuitsCircuitsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/circuits/',
    deleteCircuitsCircuitsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/circuits/',
    patchCircuitsCircuitsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/circuits/provider-networks/',
    getCircuitsProviderNetworksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/provider-networks/',
    putCircuitsProviderNetworksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/provider-networks/',
    postCircuitsProviderNetworksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/provider-networks/',
    deleteCircuitsProviderNetworksIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/provider-networks/',
    patchCircuitsProviderNetworksIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/provider-networks/:id/',
    getCircuitsProviderNetworksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/provider-networks/:id/',
    putCircuitsProviderNetworksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/provider-networks/:id/',
    deleteCircuitsProviderNetworksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/provider-networks/:id/',
    patchCircuitsProviderNetworksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/circuits/providers/',
    getCircuitsProvidersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/circuits/providers/',
    putCircuitsProvidersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/circuits/providers/',
    postCircuitsProvidersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/circuits/providers/',
    deleteCircuitsProvidersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/circuits/providers/',
    patchCircuitsProvidersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
