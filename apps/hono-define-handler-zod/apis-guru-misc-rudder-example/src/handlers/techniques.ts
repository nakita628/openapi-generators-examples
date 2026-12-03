import { Hono } from 'hono'
import {
  getTechniquesHandler,
  putTechniquesHandler,
  getTechniquesCategoriesHandler,
  postTechniquesReloadHandler,
  getTechniquesVersionsHandler,
  getTechniquesTechniqueIdHandler,
  getTechniquesTechniqueIdDirectivesHandler,
  getTechniquesTechniqueIdTechniqueVersionHandler,
  postTechniquesTechniqueIdTechniqueVersionHandler,
  deleteTechniquesTechniqueIdTechniqueVersionHandler,
  getTechniquesTechniqueIdTechniqueVersionDirectivesHandler,
  getTechniquesTechniqueIdTechniqueVersionResourcesHandler,
  getTechniquesTechniqueIdTechniqueVersionRevisionsHandler,
} from '../routes'

export const techniquesHandler = new Hono()
  .get(
    '/techniques',
    getTechniquesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/techniques',
    putTechniquesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/categories',
    getTechniquesCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/techniques/reload',
    postTechniquesReloadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/versions',
    getTechniquesVersionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/:techniqueId',
    getTechniquesTechniqueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/:techniqueId/directives',
    getTechniquesTechniqueIdDirectivesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion',
    getTechniquesTechniqueIdTechniqueVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/techniques/:techniqueId/:techniqueVersion',
    postTechniquesTechniqueIdTechniqueVersionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/techniques/:techniqueId/:techniqueVersion',
    deleteTechniquesTechniqueIdTechniqueVersionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/directives',
    getTechniquesTechniqueIdTechniqueVersionDirectivesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/resources',
    getTechniquesTechniqueIdTechniqueVersionResourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/techniques/:techniqueId/:techniqueVersion/revisions',
    getTechniquesTechniqueIdTechniqueVersionRevisionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
