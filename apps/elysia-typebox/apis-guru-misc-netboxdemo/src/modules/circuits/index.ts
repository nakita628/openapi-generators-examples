import { Elysia, t } from 'elysia'
import {
  CircuitSchema,
  CircuitCircuitTerminationSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedCableSchema,
  NestedCircuitSchema,
  NestedCircuitTypeSchema,
  NestedDeviceSchema,
  NestedInterfaceSchema,
  NestedProviderSchema,
  NestedSiteSchema,
  NestedTenantSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
} from '../../components/schemas'
import { CircuitsModel } from './model'

export const circuits = new Elysia()
  .model({
    Circuit: CircuitSchema,
    CircuitCircuitTermination: CircuitCircuitTerminationSchema,
    CircuitTermination: CircuitTerminationSchema,
    CircuitType: CircuitTypeSchema,
    NestedCable: NestedCableSchema,
    NestedCircuit: NestedCircuitSchema,
    NestedCircuitType: NestedCircuitTypeSchema,
    NestedDevice: NestedDeviceSchema,
    NestedInterface: NestedInterfaceSchema,
    NestedProvider: NestedProviderSchema,
    NestedSite: NestedSiteSchema,
    NestedTenant: NestedTenantSchema,
    Provider: ProviderSchema,
    WritableCircuit: WritableCircuitSchema,
    WritableCircuitTermination: WritableCircuitTerminationSchema,
  })
  .get('/circuits/circuit-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuitsCircuitTerminationsListQuery,
    response: { 200: CircuitsModel.circuitsCircuitTerminationsListResponse200 },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-terminations_list',
    },
  })
  .post('/circuits/circuit-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuitTermination',
    response: { 201: 'CircuitTermination' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-terminations_create' },
  })
  .get('/circuits/circuit-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTerminationsReadParams,
    response: { 200: 'CircuitTermination' },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-terminations_read',
    },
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
  .get('/circuits/circuit-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuitsCircuitTypesListQuery,
    response: { 200: CircuitsModel.circuitsCircuitTypesListResponse200 },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-types_list',
    },
  })
  .post('/circuits/circuit-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CircuitType',
    response: { 201: 'CircuitType' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuit-types_create' },
  })
  .get('/circuits/circuit-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuitsCircuitTypesReadParams,
    response: { 200: 'CircuitType' },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-types_read',
    },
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
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuits_list',
    },
  })
  .post('/circuits/circuits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCircuit',
    response: { 201: 'Circuit' },
    detail: { tags: ['circuits'], operationId: 'circuits_circuits_create' },
  })
  .get('/circuits/circuits/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_circuits_readParams,
    response: { 200: 'Circuit' },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuits_read',
    },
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
  .get('/circuits/providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: CircuitsModel.circuits_providers_listQuery,
    response: { 200: CircuitsModel.circuits_providers_listResponse200 },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_providers_list',
    },
  })
  .post('/circuits/providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Provider',
    response: { 201: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_create' },
  })
  .get('/circuits/providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_readParams,
    response: { 200: 'Provider' },
    detail: {
      tags: ['circuits'],
      description: 'Call to super to allow for caching',
      operationId: 'circuits_providers_read',
    },
  })
  .put('/circuits/providers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_updateParams,
    body: 'Provider',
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
    body: 'Provider',
    response: { 200: 'Provider' },
    detail: { tags: ['circuits'], operationId: 'circuits_providers_partial_update' },
  })
  .get('/circuits/providers/:id/graphs', ({ params }) => { throw new Error('Not implemented') }, {
    params: CircuitsModel.circuits_providers_graphsParams,
    response: { 200: 'Provider' },
    detail: {
      tags: ['circuits'],
      description: 'A convenience method for rendering graphs for a particular provider.',
      operationId: 'circuits_providers_graphs',
    },
  })
