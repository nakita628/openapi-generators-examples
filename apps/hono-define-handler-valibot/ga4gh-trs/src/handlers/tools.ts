import { Hono } from 'hono'
import {
  getToolsIdHandler,
  getToolsIdVersionsHandler,
  getToolsIdVersionsVersionIdHandler,
  getToolsHandler,
  getToolsIdVersionsVersionIdTypeDescriptorHandler,
  getToolsIdVersionsVersionIdTypeDescriptorRelativePathHandler,
  getToolsIdVersionsVersionIdTypeTestsHandler,
  getToolsIdVersionsVersionIdTypeFilesHandler,
  getToolsIdVersionsVersionIdContainerfileHandler,
} from '../routes'

export const toolsHandler = new Hono()
  .get(
    '/tools/:id',
    getToolsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions',
    getToolsIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions/:version_id',
    getToolsIdVersionsVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools',
    getToolsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor',
    getToolsIdVersionsVersionIdTypeDescriptorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions/:version_id/:type/descriptor/:relative_path',
    getToolsIdVersionsVersionIdTypeDescriptorRelativePathHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions/:version_id/:type/tests',
    getToolsIdVersionsVersionIdTypeTestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions/:version_id/:type/files',
    getToolsIdVersionsVersionIdTypeFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:id/versions/:version_id/containerfile',
    getToolsIdVersionsVersionIdContainerfileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
