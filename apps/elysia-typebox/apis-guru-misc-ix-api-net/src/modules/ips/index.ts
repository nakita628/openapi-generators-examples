import { Elysia } from 'elysia'
import {
  IpAddressSchema,
  IpAddressPartialSchema,
  IpAddressRequestSchema,
  IpAddressRequestPartialSchema,
  IpAddressUpdateSchema,
  IpAddressUpdatePartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { IpsModel } from './model'

export const ips = new Elysia()
  .model({
    IpAddress: IpAddressSchema,
    IpAddressPartial: IpAddressPartialSchema,
    IpAddressRequest: IpAddressRequestSchema,
    IpAddressRequestPartial: IpAddressRequestPartialSchema,
    IpAddressUpdate: IpAddressUpdateSchema,
    IpAddressUpdatePartial: IpAddressUpdatePartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/ips', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpsModel.ips_listQuery,
    response: {
      200: IpsModel.ips_listResponse200,
      400: IpsModel.ips_listResponse400,
      401: IpsModel.ips_listResponse401,
      403: IpsModel.ips_listResponse403,
    },
    detail: {
      tags: ['ips'],
      description: 'List all ip addresses (and prefixes).',
      operationId: 'ips_list',
    },
  })
  .post('/ips', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IpAddressRequest',
    response: { 201: 'IpAddress' },
    detail: {
      tags: ['ips'],
      description: 'Add an ip host address or network prefix.',
      operationId: 'ips_create',
    },
  })
  .get('/ips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.ips_readParams,
    response: {
      200: 'IpAddress',
      401: IpsModel.ips_readResponse401,
      403: IpsModel.ips_readResponse403,
      404: IpsModel.ips_readResponse404,
    },
    detail: {
      tags: ['ips'],
      description: "Get a single ip addresses by it's id.",
      operationId: 'ips_read',
    },
  })
  .put('/ips/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpsModel.ips_updateParams,
    body: 'IpAddressUpdate',
    response: {
      200: 'IpAddress',
      400: IpsModel.ips_updateResponse400,
      401: IpsModel.ips_updateResponse401,
      403: IpsModel.ips_updateResponse403,
      404: IpsModel.ips_updateResponse404,
    },
    detail: {
      tags: ['ips'],
      description:
        'Update an ip address object.\n\nYou can only update\nIP addresses within your current scope. Not all\naddresses you can read you can update.\n\nIf the ip address was allocated for you, you might\nnot be able to change anything but the `fqdn`.',
      operationId: 'ips_update',
    },
  })
  .patch('/ips/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpsModel.ips_partial_updateParams,
    response: {
      200: 'IpAddress',
      400: IpsModel.ips_partial_updateResponse400,
      401: IpsModel.ips_partial_updateResponse401,
      403: IpsModel.ips_partial_updateResponse403,
      404: IpsModel.ips_partial_updateResponse404,
    },
    detail: {
      tags: ['ips'],
      description:
        "Update parts of an ip address.\n\n\nAs with the `PUT` opertaion, IP addresses, where you\ndon't have update rights, will yield a `resource access denied`\nerror when attempting an update.\n\nIf the ip address was allocated for you, you might\nnot be able to change anything but the `fqdn`.",
      operationId: 'ips_partial_update',
    },
  })
