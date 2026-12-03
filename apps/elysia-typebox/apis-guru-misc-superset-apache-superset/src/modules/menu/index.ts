import { Elysia } from 'elysia'
import { MenuModel } from './model'

export const menu = new Elysia().get('/menu', () => { throw new Error('Not implemented') }, {
  response: { 200: MenuModel.getMenuResponse200, 401: MenuModel.getMenuResponse401 },
  detail: {
    tags: ['Menu'],
    description:
      'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
    operationId: 'getMenu',
    security: [{ jwt: [] }],
  },
})
