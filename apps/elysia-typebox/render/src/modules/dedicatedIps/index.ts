import { Elysia, t } from 'elysia'
import {
  DedicatedIPSchema,
  DedicatedIPPATCHSchema,
  DedicatedIPPOSTSchema,
  DedicatedIPStatusSchema,
  ErrorSchema,
  RegionSchema,
} from '../../components/schemas'
import { DedicatedIpsModel } from './model'

export const dedicatedIps = new Elysia()
  .model({
    DedicatedIP: DedicatedIPSchema,
    DedicatedIPPATCH: DedicatedIPPATCHSchema,
    DedicatedIPPOST: DedicatedIPPOSTSchema,
    DedicatedIPStatus: DedicatedIPStatusSchema,
    Error: ErrorSchema,
    Region: RegionSchema,
  })
  .get('/dedicated-ips', ({ query }) => { throw new Error('Not implemented') }, {
    query: DedicatedIpsModel.listDedicatedIpsQuery,
    response: {
      200: DedicatedIpsModel.listDedicatedIpsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      406: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Dedicated IPs'],
      summary: 'List dedicated IPs',
      description: 'List dedicated IP sets for a workspace.\n',
      operationId: 'list-dedicated-ips',
    },
  })
  .post('/dedicated-ips', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DedicatedIPPOST',
    response: {
      201: 'DedicatedIP',
      400: 'Error',
      401: 'Error',
      402: 'Error',
      403: 'Error',
      406: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Dedicated IPs'],
      summary: 'Create dedicated IP set',
      description:
        'Create a dedicated IP set. Provisioning an IP set is asynchronous. The response returns immediately with `status: CREATING` and `ips: []`. When provisioning completes, status changes to `RUNNING` and `ips` contains your assigned addresses.\n\nIf `environmentIds` is omitted or empty, this IP set applies to all services in the workspace in the selected region. Otherwise, it applies only to services in the listed environments in that region.\n',
      operationId: 'create-dedicated-ip',
    },
  })
  .get('/dedicated-ips/:dedicatedIpId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DedicatedIpsModel.retrieveDedicatedIpParams,
    response: {
      200: 'DedicatedIP',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Dedicated IPs'],
      summary: 'Retrieve dedicated IP set',
      description: 'Retrieve the dedicated IP set with the provided ID.',
      operationId: 'retrieve-dedicated-ip',
    },
  })
  .delete('/dedicated-ips/:dedicatedIpId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DedicatedIpsModel.deleteDedicatedIpParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Dedicated IPs'],
      summary: 'Delete dedicated IP set',
      description: 'Delete the dedicated IP set with the provided ID.\n',
      operationId: 'delete-dedicated-ip',
    },
  })
  .patch('/dedicated-ips/:dedicatedIpId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DedicatedIpsModel.updateDedicatedIpParams,
    body: 'DedicatedIPPATCH',
    response: {
      200: 'DedicatedIP',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      409: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Dedicated IPs'],
      summary: 'Update dedicated IP set',
      description:
        'Update the dedicated IP set with the provided ID. All fields are optional. Omitted fields are left unchanged. To switch from environment-scoped to workspace-scoped, provide `environmentIds: []`.\n',
      operationId: 'update-dedicated-ip',
    },
  })
