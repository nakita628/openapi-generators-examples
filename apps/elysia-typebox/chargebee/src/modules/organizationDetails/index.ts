import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  OrganizationDetailSchema,
} from '../../components/schemas'
import { OrganizationDetailsModel } from './model'

export const organizationDetails = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    OrganizationDetail: OrganizationDetailSchema,
  })
  .get('/organization_details', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OrganizationDetailsModel.list_organization_detailsQuery,
    headers: OrganizationDetailsModel.list_organization_detailsHeaders,
    response: {
      200: OrganizationDetailsModel.list_organization_detailsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['organization_details'],
      summary: 'List organization details',
      operationId: 'list_organization_details',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/organization_details', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganizationDetailsModel.update_organization_detailsHeaders,
    body: OrganizationDetailsModel.update_organization_detailsBody,
    response: {
      200: OrganizationDetailsModel.update_organization_detailsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['organization_details'],
      summary: 'Update organization details',
      operationId: 'update_organization_details',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/organization_details/:organization-detail-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrganizationDetailsModel.retrieve_organization_detailsParams,
    headers: OrganizationDetailsModel.retrieve_organization_detailsHeaders,
    response: {
      200: OrganizationDetailsModel.retrieve_organization_detailsResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['organization_details'],
      summary: 'Retrieve organization details',
      operationId: 'retrieve_organization_details',
      security: [{ BasicAuth: [] }],
    },
  })
