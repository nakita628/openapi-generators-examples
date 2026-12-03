import { Elysia } from 'elysia'
import { MenusModel } from './model'

export const menus = new Elysia()
  .get('/menus', () => { throw new Error('Not implemented') }, {
    response: { 200: MenusModel.getMenusResponse200 },
    detail: { tags: [], description: 'Returns predefined entries', operationId: 'getMenus' },
  })
  .post('/menus/:menuId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MenusModel.postMenusByMenuIdDocumentsParams,
    body: MenusModel.postMenusByMenuIdDocumentsBody,
    response: { 201: MenusModel.postMenusByMenuIdDocumentsResponse201 },
    detail: {
      tags: [],
      description: 'add a document to the target menuId',
      operationId: 'postMenusByMenuIdDocuments',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot', 'box', 'hub'] }],
    },
  })
