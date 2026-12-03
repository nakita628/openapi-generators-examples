import { Hono } from 'hono'
import {
  getPathwaysDiagramsSearchSearchStringHandler,
  getPathwaysDiagramsForCategoryCategoryHandler,
} from '../routes'

export const pathwaysHandler = new Hono()
  .get(
    '/pathways/diagrams/search/:searchString',
    getPathwaysDiagramsSearchSearchStringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pathways/diagramsForCategory/:category',
    getPathwaysDiagramsForCategoryCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
