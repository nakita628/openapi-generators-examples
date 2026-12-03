import { Elysia, t } from 'elysia'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .get('/categories', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'List of supported product categories',
      description: 'List of supported product categories',
      operationId: 'getCategories',
    },
  })
  .get('/categories/flat', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['categories'], operationId: 'getCategoriesFlat' },
  })
  .get('/categories/taxonomy', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'Full taxonomy tree of categories including middle categories',
      description: 'Full taxonomy tree of categories including middle categories',
      operationId: 'getCategoriesTaxonomy',
    },
  })
  .get('/categories/:product_type/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByProduct_typeByCategoryParams,
    response: { default: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'Get subcategory details',
      description: 'Get subcategory details',
      operationId: 'getCategoriesByProduct_typeByCategory',
    },
  })
  .get('/categories/:product_type', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByProduct_typeParams,
    response: { default: t.Void() },
    detail: {
      tags: ['categories'],
      summary: 'Get category details',
      description: 'Get category details',
      operationId: 'getCategoriesByProduct_type',
    },
  })
