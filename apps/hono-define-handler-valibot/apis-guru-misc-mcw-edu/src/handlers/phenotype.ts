import { Hono } from 'hono'
import {
  getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringHandler,
  getPhenotypePhenominerChartSpeciesTypeKeyTermStringHandler,
} from '../routes'

export const phenotypeHandler = new Hono()
  .get(
    '/phenotype/phenominer/chart/:speciesTypeKey/:refRgdId/:termString',
    getPhenotypePhenominerChartSpeciesTypeKeyRefRgdIdTermStringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phenotype/phenominer/chart/:speciesTypeKey/:termString',
    getPhenotypePhenominerChartSpeciesTypeKeyTermStringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
