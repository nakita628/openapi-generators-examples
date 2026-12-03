import { Elysia } from 'elysia'
import { BrandSchema, BrandListSchema, ErrorSchema } from '../../components/schemas'
import { BrandsModel } from './model'

export const brands = new Elysia()
  .model({ Brand: BrandSchema, BrandList: BrandListSchema, Error: ErrorSchema })
  .get('/brands', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: BrandsModel.listBrandsHeaders,
    response: { 200: 'BrandList', 401: 'Error' },
    detail: {
      tags: ['Brands'],
      summary: 'List all brands',
      description:
        'Retrieves all brands for the workspace, including the default brand.\nThe default brand id always matches the workspace id.\n\nRequires the `read_brands` OAuth scope.\n',
      operationId: 'listBrands',
    },
  })
  .get('/brands/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BrandsModel.retrieveBrandParams,
    headers: BrandsModel.retrieveBrandHeaders,
    response: { 200: 'Brand', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Brands'],
      summary: 'Retrieve a brand',
      description:
        'Fetches a specific brand by its unique identifier\n\nRequires the `read_brands` OAuth scope.\n',
      operationId: 'retrieveBrand',
    },
  })
