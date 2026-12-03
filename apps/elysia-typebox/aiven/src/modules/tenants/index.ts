import { Elysia } from 'elysia'
import {
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
} from '../../components/schemas'
import { TenantsModel } from './model'

export const tenants = new Elysia()
  .model({
    OsAvailablePluginsResponse: OsAvailablePluginsResponseSchema,
    PgAvailableExtensionsResponse: PgAvailableExtensionsResponseSchema,
    PublicPrivatelinkAvailabilityListResponse: PublicPrivatelinkAvailabilityListResponseSchema,
    PublicStaticIPAvailabilityListResponse: PublicStaticIPAvailabilityListResponseSchema,
  })
  .get('/tenants/:tenant/privatelink-availability', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenantsModel.PublicPrivatelinkAvailabilityListParams,
    response: { 200: 'PublicPrivatelinkAvailabilityListResponse' },
    detail: {
      tags: ['Cloud_platforms'],
      summary: 'List privatelink clouds and prices',
      description:
        '<p>Returns a list of cloud platforms supporting privatelink along with privatelink costs for specific cloud platforms.</p>',
      operationId: 'PublicPrivatelinkAvailabilityList',
    },
  })
  .get('/tenants/:tenant/static-ip-availability', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenantsModel.PublicStaticIPAvailabilityListParams,
    response: { 200: 'PublicStaticIPAvailabilityListResponse' },
    detail: {
      tags: ['Cloud_platforms'],
      summary: 'List static IP clouds and prices',
      description:
        '<p>Returns a list of cloud platforms supporting static IP addresses along with static IP addresses costs for specific cloud platforms.</p>',
      operationId: 'PublicStaticIPAvailabilityList',
    },
  })
  .get('/tenants/:tenant/os-available-plugins', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenantsModel.OsAvailablePluginsParams,
    response: {
      200: 'OsAvailablePluginsResponse',
      500: TenantsModel.OsAvailablePluginsResponse500,
    },
    detail: {
      tags: ['Service'],
      summary: 'List OpenSearch plugins available for this tenant grouped by OpenSearch version',
      operationId: 'OsAvailablePlugins',
    },
  })
  .get('/tenants/:tenant/pg-available-extensions', ({ params }) => { throw new Error('Not implemented') }, {
    params: TenantsModel.PgAvailableExtensionsParams,
    response: { 200: 'PgAvailableExtensionsResponse' },
    detail: {
      tags: ['Service'],
      summary: 'List PostgreSQL extensions available for this tenant grouped by PG version',
      operationId: 'PgAvailableExtensions',
    },
  })
