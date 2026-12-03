import { Elysia } from 'elysia'
import { CategorySchema, KeywordSchema } from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({ Category: CategorySchema, Keyword: KeywordSchema })
  .get('/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.getCategoriesQuery,
    response: { 200: CategoriesModel.getCategoriesResponse200 },
    detail: {
      tags: ['Banks'],
      summary: 'Get all categories',
      description: 'Ressource to get all existing categories<br><br>',
      operationId: 'getCategories',
    },
  })
  .post('/categories/keywords', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.postCategoriesKeywordsQuery,
    response: { 200: 'Keyword' },
    detail: {
      tags: ['Banks'],
      summary: 'Add a new keyword associated with a category in the database.',
      description:
        'If the keyword already exists the keyword is not added. Used for the categorization of transactions.<br><br>Form params: - id_category (integer): a reference towards the category associated with the keyword - keyword (string): the searched keyword - income (bool): 1 if the associated category represents an income else 0 - priority (integer): sets the priority for the keyword, used when categorizing<br><br>',
      operationId: 'postCategoriesKeywords',
    },
  })
  .delete('/categories/keywords/:id_keyword', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.deleteCategoriesKeywordsById_keywordParams,
    query: CategoriesModel.deleteCategoriesKeywordsById_keywordQuery,
    response: { 200: 'Keyword' },
    detail: {
      tags: ['Banks'],
      summary: 'Delete a particular key-value pair on a transaction.',
      operationId: 'deleteCategoriesKeywordsById_keyword',
    },
  })
