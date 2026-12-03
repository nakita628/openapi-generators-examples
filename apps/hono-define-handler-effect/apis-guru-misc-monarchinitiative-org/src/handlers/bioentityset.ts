import { Hono } from 'hono'
import {
  getBioentitysetAssociationsHandler,
  getBioentitysetDescriptorCountsHandler,
  getBioentitysetGraphHandler,
  getBioentitysetHomologsIndexHandler,
  getBioentitysetOverrepresentationHandler,
  getBioentitysetSlimmerAnatomyHandler,
  getBioentitysetSlimmerFunctionHandler,
  getBioentitysetSlimmerPhenotypeHandler,
} from '../routes'

export const bioentitysetHandler = new Hono()
  .get(
    '/bioentityset/associations',
    getBioentitysetAssociationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/descriptor/counts',
    getBioentitysetDescriptorCountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/graph',
    getBioentitysetGraphHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/homologs/',
    getBioentitysetHomologsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/overrepresentation',
    getBioentitysetOverrepresentationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/slimmer/anatomy',
    getBioentitysetSlimmerAnatomyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/slimmer/function',
    getBioentitysetSlimmerFunctionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bioentityset/slimmer/phenotype',
    getBioentitysetSlimmerPhenotypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
