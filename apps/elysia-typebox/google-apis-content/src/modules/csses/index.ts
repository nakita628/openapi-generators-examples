import { Elysia } from 'elysia'
import { CssSchema, LabelIdsSchema, ListCssesResponseSchema } from '../../components/schemas'
import { CssesModel } from './model'

export const csses = new Elysia()
  .model({ Css: CssSchema, LabelIds: LabelIdsSchema, ListCssesResponse: ListCssesResponseSchema })
  .get('/:cssGroupId/csses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CssesModel.contentCssesListParams,
    query: CssesModel.contentCssesListQuery,
    response: { 200: 'ListCssesResponse' },
    detail: {
      tags: ['csses'],
      description: 'Lists CSS domains affiliated with a CSS group.',
      operationId: 'content.csses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/csses/:cssDomainId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CssesModel.contentCssesGetParams,
    query: CssesModel.contentCssesGetQuery,
    response: { 200: 'Css' },
    detail: {
      tags: ['csses'],
      description: 'Retrieves a single CSS domain by ID.',
      operationId: 'content.csses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/csses/:cssDomainId/updatelabels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CssesModel.contentCssesUpdatelabelsParams,
    query: CssesModel.contentCssesUpdatelabelsQuery,
    body: 'LabelIds',
    response: { 200: 'Css' },
    detail: {
      tags: ['csses'],
      description: 'Updates labels that are assigned to a CSS domain by its CSS group.',
      operationId: 'content.csses.updatelabels',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
