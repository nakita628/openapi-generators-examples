import { Elysia, t } from 'elysia'
import { IpAddressEntitySchema, PublicIpAddressEntitySchema } from '../../components/schemas'
import { IpAddressesModel } from './model'

export const ipAddresses = new Elysia()
  .model({
    IpAddressEntity: IpAddressEntitySchema,
    PublicIpAddressEntity: PublicIpAddressEntitySchema,
  })
  .get('/ip_addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpAddressesModel.GetIpAddressesQuery,
    response: {
      200: IpAddressesModel.GetIpAddressesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['ip_addresses'],
      summary: 'List IP Addresses associated with the current site',
      description: 'List IP Addresses associated with the current site',
      operationId: 'GetIpAddresses',
    },
  })
  .get('/ip_addresses/exavault-reserved', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpAddressesModel.GetIpAddressesExavaultReservedQuery,
    response: {
      200: IpAddressesModel.GetIpAddressesExavaultReservedResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['ip_addresses'],
      summary: 'List all possible public ExaVault IP addresses',
      description: 'List all possible public ExaVault IP addresses',
      operationId: 'GetIpAddressesExavaultReserved',
    },
  })
  .get('/ip_addresses/reserved', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpAddressesModel.GetIpAddressesReservedQuery,
    response: {
      200: IpAddressesModel.GetIpAddressesReservedResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['ip_addresses'],
      summary: 'List all possible public IP addresses',
      description: 'List all possible public IP addresses',
      operationId: 'GetIpAddressesReserved',
    },
  })
