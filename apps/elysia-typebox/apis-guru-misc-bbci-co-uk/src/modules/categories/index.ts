import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategoriesModel.Get_Categories_Query,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Categories'],
      summary: 'Get categories',
      description: 'Get the list of all the categories in TV & iPlayer.',
      operationId: 'Get_Categories_',
    },
  })
  .get('/categories/:category', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.GetSubCategoriesParams,
    query: CategoriesModel.GetSubCategoriesQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Categories'],
      summary: 'Get sub-categories',
      description: 'Get sub-categories',
      operationId: 'Get_Sub-categories_',
    },
  })
  .get('/categories/:category/episodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.GetEpisodesByCategoryParams,
    query: CategoriesModel.GetEpisodesByCategoryQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Episodes'],
      summary: 'List all the episodes for a category.',
      description: 'Get the list of all the episodes for a given category in TV & iPlayer.',
      operationId: 'Get_Episodes by category_',
    },
  })
  .get('/categories/:category/highlights', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.GetHighlightsByCategoryParams,
    query: CategoriesModel.GetHighlightsByCategoryQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Programmes (TLEOs)'],
      summary: 'List the highlights for a category.',
      description: 'Get the editorial highlights of a given category in TV & iPlayer.',
      operationId: 'Get_Highlights by category_',
    },
  })
  .get('/categories/:category/programmes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.GetProgrammesByCategoryParams,
    query: CategoriesModel.GetProgrammesByCategoryQuery,
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Programmes (TLEOs)'],
      summary: 'List all the programmes for a category.',
      description:
        'Get the list of all the Programmes (TLEOs) for a given category in TV & iPlayer.',
      operationId: 'Get_Programmes by category_',
    },
  })
