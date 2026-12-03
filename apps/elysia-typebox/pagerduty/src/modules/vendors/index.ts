import { Elysia } from 'elysia'
import { PaginationSchema, VendorSchema } from '../../components/schemas'
import { VendorsModel } from './model'

export const vendors = new Elysia()
  .model({ Pagination: PaginationSchema, Vendor: VendorSchema })
  .get('/vendors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VendorsModel.listVendorsQuery,
    headers: VendorsModel.listVendorsHeaders,
    response: {
      200: VendorsModel.listVendorsResponse200,
      400: VendorsModel.listVendorsResponse400,
      401: VendorsModel.listVendorsResponse401,
      403: VendorsModel.listVendorsResponse403,
      429: VendorsModel.listVendorsResponse429,
    },
    detail: {
      tags: ['Vendors'],
      summary: 'List vendors',
      description:
        'List all vendors.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
      operationId: 'listVendors',
    },
  })
  .get('/vendors/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VendorsModel.getVendorParams,
    headers: VendorsModel.getVendorHeaders,
    response: {
      200: VendorsModel.getVendorResponse200,
      400: VendorsModel.getVendorResponse400,
      401: VendorsModel.getVendorResponse401,
      403: VendorsModel.getVendorResponse403,
      404: VendorsModel.getVendorResponse404,
      429: VendorsModel.getVendorResponse429,
    },
    detail: {
      tags: ['Vendors'],
      summary: 'Get a vendor',
      description:
        'Get details about one specific vendor.\n\nA PagerDuty Vendor represents a specific type of integration. AWS Cloudwatch, Splunk, Datadog are all examples of vendors\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#vendors)\n\nScoped OAuth requires: `vendors.read`\n',
      operationId: 'getVendor',
    },
  })
