import { Hono } from 'hono'
import {
  getGroupsChildObjectsIdHandler,
  getGroupsDetailsIdHandler,
  getGroupsOpenOfficeXmlIdHandler,
  putGroupsOpenOfficeXmlIdHandler,
  getGroupsSvgIdHandler,
  getGroupsIdHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/Groups/ChildObjects/:id',
    getGroupsChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Groups/Details/:id',
    getGroupsDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Groups/OpenOfficeXml/:id',
    getGroupsOpenOfficeXmlIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Groups/OpenOfficeXml/:id',
    putGroupsOpenOfficeXmlIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Groups/Svg/:id',
    getGroupsSvgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Groups/:id',
    getGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
