import { Elysia, t } from 'elysia'
import {
  ListRegionsResponseSchema,
  RegionSchema,
  RegionGeoTargetAreaSchema,
  RegionPostalCodeAreaSchema,
  RegionPostalCodeAreaPostalCodeRangeSchema,
} from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({
    ListRegionsResponse: ListRegionsResponseSchema,
    Region: RegionSchema,
    RegionGeoTargetArea: RegionGeoTargetAreaSchema,
    RegionPostalCodeArea: RegionPostalCodeAreaSchema,
    RegionPostalCodeAreaPostalCodeRange: RegionPostalCodeAreaPostalCodeRangeSchema,
  })
  .get('/:cssGroupId/regions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.contentRegionsListParams,
    query: RegionsModel.contentRegionsListQuery,
    response: { 200: 'ListRegionsResponse' },
    detail: {
      tags: ['regions'],
      description: 'Lists the regions in your Merchant Center account.',
      operationId: 'content.regions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/regions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.contentRegionsCreateParams,
    query: RegionsModel.contentRegionsCreateQuery,
    body: 'Region',
    response: { 200: 'Region' },
    detail: {
      tags: ['regions'],
      description: 'Creates a region definition in your Merchant Center account.',
      operationId: 'content.regions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/regions/:regionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.contentRegionsGetParams,
    query: RegionsModel.contentRegionsGetQuery,
    response: { 200: 'Region' },
    detail: {
      tags: ['regions'],
      description: 'Retrieves a region defined in your Merchant Center account.',
      operationId: 'content.regions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/regions/:regionId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.contentRegionsDeleteParams,
    query: RegionsModel.contentRegionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['regions'],
      description: 'Deletes a region definition from your Merchant Center account.',
      operationId: 'content.regions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/:cssGroupId/regions/:regionId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RegionsModel.contentRegionsPatchParams,
    query: RegionsModel.contentRegionsPatchQuery,
    body: 'Region',
    response: { 200: 'Region' },
    detail: {
      tags: ['regions'],
      description: 'Updates a region definition in your Merchant Center account.',
      operationId: 'content.regions.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
