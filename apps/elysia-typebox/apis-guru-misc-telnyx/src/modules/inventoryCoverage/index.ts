import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  InventoryCoverageSchema,
  InventoryCoverageMetadataSchema,
} from '../../components/schemas'
import { InventoryCoverageModel } from './model'

export const inventoryCoverage = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    InventoryCoverage: InventoryCoverageSchema,
    InventoryCoverageMetadata: InventoryCoverageMetadataSchema,
  })
  .get('/inventory_coverage', ({ query }) => { throw new Error('Not implemented') }, {
    query: InventoryCoverageModel.createInventoryCoverageRequestQuery,
    response: {
      200: InventoryCoverageModel.createInventoryCoverageRequestResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Inventory Level'],
      summary: 'Create an inventory coverage request',
      description:
        'Creates an inventory coverage request. If locality, npa or national_destination_code is used in groupBy, and no region or locality filters are used, the whole paginated set is returned.',
      operationId: 'createInventoryCoverageRequest',
    },
  })
