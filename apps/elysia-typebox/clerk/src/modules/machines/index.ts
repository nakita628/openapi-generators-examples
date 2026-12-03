import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  MachineSchema,
  MachineScopeSchema,
  MachineWithoutScopedMachinesSchema,
} from '../../components/schemas'
import { MachinesModel } from './model'

export const machines = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    Machine: MachineSchema,
    MachineScope: MachineScopeSchema,
    MachineWithoutScopedMachines: MachineWithoutScopedMachinesSchema,
  })
  .get('/machines', ({ query }) => { throw new Error('Not implemented') }, {
    query: MachinesModel.ListMachinesQuery,
    response: {
      200: MachinesModel.ListMachinesResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Get a list of machines for an instance',
      description:
        'This request returns the list of machines for an instance. The machines are\nordered by descending creation date (i.e. most recent machines will be\nreturned first)',
      operationId: 'ListMachines',
    },
  })
  .post('/machines', ({ body }) => { throw new Error('Not implemented') }, {
    body: MachinesModel.CreateMachineBody,
    response: {
      200: MachinesModel.CreateMachineResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Create a machine',
      description: 'Creates a new machine.',
      operationId: 'CreateMachine',
    },
  })
  .get('/machines/:machine_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.GetMachineParams,
    response: {
      200: 'Machine',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Retrieve a machine',
      description: 'Returns the details of a machine.',
      operationId: 'GetMachine',
    },
  })
  .delete('/machines/:machine_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.DeleteMachineParams,
    response: {
      200: MachinesModel.DeleteMachineResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Delete a machine',
      description: 'Deletes a machine.',
      operationId: 'DeleteMachine',
    },
  })
  .patch('/machines/:machine_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.UpdateMachineParams,
    body: MachinesModel.UpdateMachineBody,
    response: {
      200: 'Machine',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Update a machine',
      description: 'Updates an existing machine.\nOnly the provided fields will be updated.',
      operationId: 'UpdateMachine',
    },
  })
  .get('/machines/:machine_id/secret_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.GetMachineSecretKeyParams,
    response: {
      200: MachinesModel.GetMachineSecretKeyResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Retrieve a machine secret key',
      description: 'Returns the secret key for a machine.',
      operationId: 'GetMachineSecretKey',
    },
  })
  .post('/machines/:machine_id/secret_key/rotate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.RotateMachineSecretKeyParams,
    body: MachinesModel.RotateMachineSecretKeyBody,
    response: {
      200: MachinesModel.RotateMachineSecretKeyResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: "Rotate a machine's secret key",
      description:
        "Rotates the machine's secret key.\nWhen the secret key is rotated, make sure to update it in your machine/application.\nThe previous secret key will remain valid for the duration specified by the previous_token_ttl parameter.",
      operationId: 'RotateMachineSecretKey',
    },
  })
  .post('/machines/:machine_id/scopes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.CreateMachineScopeParams,
    body: MachinesModel.CreateMachineScopeBody,
    response: {
      200: 'MachineScope',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Create a machine scope',
      description:
        'Creates a new machine scope, allowing the specified machine to access another machine.\nMaximum of 150 scopes per machine.',
      operationId: 'CreateMachineScope',
    },
  })
  .delete('/machines/:machine_id/scopes/:other_machine_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MachinesModel.DeleteMachineScopeParams,
    response: {
      200: MachinesModel.DeleteMachineScopeResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Machines'],
      summary: 'Delete a machine scope',
      description: 'Deletes a machine scope, removing access from one machine to another.',
      operationId: 'DeleteMachineScope',
    },
  })
