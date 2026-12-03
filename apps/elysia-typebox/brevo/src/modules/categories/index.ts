import { Elysia, t } from 'elysia'
import { GetCategoryDetailsSchema } from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({ GetCategoryDetails: GetCategoryDetailsSchema })
  .get('/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.getCategoriesQuery,
    response: {
      200: CategoriesModel.getCategoriesResponse200,
      400: CategoriesModel.getCategoriesResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Return all your categories',
      description:
        'Retrieve a paginated list of all ecommerce categories stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by category IDs, name, modification date, creation date, or deletion status. The response includes a `count` field with the total number of matching categories, and pagination defaults to 50 categories per page (maximum 100).',
      operationId: 'getCategories',
    },
  })
  .post('/categories', ({ body }) => { throw new Error('Not implemented') }, {
    body: CategoriesModel.createUpdateCategoryBody,
    response: {
      201: CategoriesModel.createUpdateCategoryResponse201,
      204: t.Void(),
      400: CategoriesModel.createUpdateCategoryResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Create/Update a category',
      description:
        'Create a new ecommerce category or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is set to `false` (the default), the endpoint performs an insert and returns `201`; if the category ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new category or `204` when an existing category is updated. The `name` field is mandatory for creation but optional for updates.',
      operationId: 'createUpdateCategory',
    },
  })
  .post('/categories/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: CategoriesModel.createUpdateBatchCategoryBody,
    response: {
      201: CategoriesModel.createUpdateBatchCategoryResponse201,
      400: CategoriesModel.createUpdateBatchCategoryResponse400,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Create categories in batch',
      description:
        'Create or update multiple ecommerce categories in a single request. The `categories` array accepts up to 100 category objects, each requiring a unique `id`. When `updateEnabled` is `false` (the default), all categories are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing categories are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated categories.',
      operationId: 'createUpdateBatchCategory',
    },
  })
  .get('/categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoryInfoParams,
    response: {
      200: 'GetCategoryDetails',
      400: CategoriesModel.getCategoryInfoResponse400,
      404: CategoriesModel.getCategoryInfoResponse404,
    },
    detail: {
      tags: ['Ecommerce'],
      summary: 'Get a category details',
      description:
        'Retrieve the full details of a single ecommerce category by its unique ID. The response includes the category name, URL, creation and modification timestamps, and deletion status. Returns a `404` error if no category matches the provided ID.',
      operationId: 'getCategoryInfo',
    },
  })
