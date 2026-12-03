import { Elysia } from 'elysia'
import { BoxModel } from './model'

export const box = new Elysia().get('/box/menus', () => { throw new Error('Not implemented') }, {
  response: { 200: BoxModel.getBoxMenusResponse200 },
  detail: {
    tags: [],
    description: 'Returns predefined folders and workbooks of the Box for all the spaces',
    operationId: 'getBoxMenus',
    security: [{ gma_auth: ['owner'] }],
  },
})
