import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { SpaceMenusResponse } from '../components'

export const boxHandler = new Hono().get(
  '/box/menus',
  describeRoute({
    description: 'Returns predefined folders and workbooks of the Box for all the spaces',
    responses: { '200': SpaceMenusResponse },
    security: [{ gma_auth: ['owner'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
