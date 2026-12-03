import { Elysia, t } from 'elysia'
import {
  CircuitSchema,
  CircuitCircuitTerminationSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedASNSchema,
  NestedCableSchema,
  NestedCircuitSchema,
  NestedCircuitTypeSchema,
  NestedProviderSchema,
  NestedProviderNetworkSchema,
  NestedSiteSchema,
  NestedTagSchema,
  NestedTenantSchema,
  ProviderSchema,
  ProviderNetworkSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableProviderSchema,
  WritableProviderNetworkSchema,
} from '../../components/schemas'
import { CircuitsModel } from './model'

export const circuits = new Elysia()
  .model({
    Circuit: CircuitSchema,
    CircuitCircuitTermination: CircuitCircuitTerminationSchema,
    CircuitTermination: CircuitTerminationSchema,
    CircuitType: CircuitTypeSchema,
    NestedASN: NestedASNSchema,
    NestedCable: NestedCableSchema,
    NestedCircuit: NestedCircuitSchema,
    NestedCircuitType: NestedCircuitTypeSchema,
    NestedProvider: NestedProviderSchema,
    NestedProviderNetwork: NestedProviderNetworkSchema,
    NestedSite: NestedSiteSchema,
    NestedTag: NestedTagSchema,
    NestedTenant: NestedTenantSchema,
    Provider: ProviderSchema,
    ProviderNetwork: ProviderNetworkSchema,
    WritableCircuit: WritableCircuitSchema,
    WritableCircuitTermination: WritableCircuitTerminationSchema,
    WritableProvider: WritableProviderSchema,
    WritableProviderNetwork: WritableProviderNetworkSchema,
  })
  .get('/circuits/circuit-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuitsCircuitTerminationsListQuery,
    response: { 200: CircuitsModel.circuitsCircuitTerminationsListResponse200 },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_list' },
  })
  .put('/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuitTermination',
    response: { 200: 'CircuitTermination' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_bulk_update' },
  })
  .post('/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuitTermination',
    response: { 201: 'CircuitTermination' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_create' },
  })
  .delete('/circuits/circuit-terminations', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_bulk_delete' },
  })
  .patch('/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuitTermination',
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      operationId: 'circuits_circuit-terminations_bulk_partial_update',
    },
  })
  .get('/circuits/circuit-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTerminationsReadParams,
    response: { 200: 'CircuitTermination' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_read' },
  })
  .put('/circuits/circuit-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTerminationsUpdateParams,
    body: 'WritableCircuitTermination',
    response: { 200: 'CircuitTermination' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_update' },
  })
  .delete('/circuits/circuit-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTerminationsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_delete' },
  })
  .patch('/circuits/circuit-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTerminationsPartialUpdateParams,
    body: 'WritableCircuitTermination',
    response: { 200: 'CircuitTermination' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_partial_update' },
  })
  .get('/circuits/circuit-terminations/:id/paths', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTerminationsPathsParams,
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'circuits_circuit-terminations_paths',
    },
  })
  .get('/circuits/circuit-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuitsCircuitTypesListQuery,
    response: { 200: CircuitsModel.circuitsCircuitTypesListResponse200 },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_list' },
  })
  .put('/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CircuitType',
    response: { 200: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_bulk_update' },
  })
  .post('/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CircuitType',
    response: { 201: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_create' },
  })
  .delete('/circuits/circuit-types', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_bulk_delete' },
  })
  .patch('/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CircuitType',
    response: { 200: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_bulk_partial_update' },
  })
  .get('/circuits/circuit-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTypesReadParams,
    response: { 200: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_read' },
  })
  .put('/circuits/circuit-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTypesUpdateParams,
    body: 'CircuitType',
    response: { 200: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_update' },
  })
  .delete('/circuits/circuit-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTypesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_delete' },
  })
  .patch('/circuits/circuit-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTypesPartialUpdateParams,
    body: 'CircuitType',
    response: { 200: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_partial_update' },
  })
  .get('/circuits/circuits', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuits_circuits_listQuery,
    response: { 200: CircuitsModel.circuits_circuits_listResponse200 },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_list' },
  })
  .put('/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuit',
    response: { 200: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_bulk_update' },
  })
  .post('/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuit',
    response: { 201: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_create' },
  })
  .delete('/circuits/circuits', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_bulk_delete' },
  })
  .patch('/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuit',
    response: { 200: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_bulk_partial_update' },
  })
  .get('/circuits/circuits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_circuits_readParams,
    response: { 200: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_read' },
  })
  .put('/circuits/circuits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_circuits_updateParams,
    body: 'WritableCircuit',
    response: { 200: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_update' },
  })
  .delete('/circuits/circuits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_circuits_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_delete' },
  })
  .patch('/circuits/circuits/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_circuits_partial_updateParams,
    body: 'WritableCircuit',
    response: { 200: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_partial_update' },
  })
  .get('/circuits/provider-networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuitsProviderNetworksListQuery,
    response: { 200: CircuitsModel.circuitsProviderNetworksListResponse200 },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_list' },
  })
  .put('/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableProviderNetwork',
    response: { 200: 'ProviderNetwork' },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_bulk_update' },
  })
  .post('/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableProviderNetwork',
    response: { 201: 'ProviderNetwork' },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_create' },
  })
  .delete('/circuits/provider-networks', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_bulk_delete' },
  })
  .patch('/circuits/provider-networks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableProviderNetwork',
    response: { 200: 'ProviderNetwork' },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_bulk_partial_update' },
  })
  .get('/circuits/provider-networks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsProviderNetworksReadParams,
    response: { 200: 'ProviderNetwork' },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_read' },
  })
  .put('/circuits/provider-networks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsProviderNetworksUpdateParams,
    body: 'WritableProviderNetwork',
    response: { 200: 'ProviderNetwork' },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_update' },
  })
  .delete('/circuits/provider-networks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsProviderNetworksDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_delete' },
  })
  .patch('/circuits/provider-networks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsProviderNetworksPartialUpdateParams,
    body: 'WritableProviderNetwork',
    response: { 200: 'ProviderNetwork' },
    detail: { tags: ['circuits'], operationId: 'circuits_provider-networks_partial_update' },
  })
  .get('/circuits/providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuits_providers_listQuery,
    response: { 200: CircuitsModel.circuits_providers_listResponse200 },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_list' },
  })
  .put('/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableProvider',
    response: { 200: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_bulk_update' },
  })
  .post('/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableProvider',
    response: { 201: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_create' },
  })
  .delete('/circuits/providers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_bulk_delete' },
  })
  .patch('/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableProvider',
    response: { 200: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_bulk_partial_update' },
  })
  .get('/circuits/providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_readParams,
    response: { 200: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_read' },
  })
  .put('/circuits/providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_updateParams,
    body: 'WritableProvider',
    response: { 200: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_update' },
  })
  .delete('/circuits/providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_delete' },
  })
  .patch('/circuits/providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_partial_updateParams,
    body: 'WritableProvider',
    response: { 200: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_partial_update' },
  })
