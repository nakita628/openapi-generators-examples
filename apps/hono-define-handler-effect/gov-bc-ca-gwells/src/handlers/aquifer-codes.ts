import { Hono } from 'hono'
import {
  getAquiferCodesDemandIndexHandler,
  getAquiferCodesMaterialsIndexHandler,
  getAquiferCodesProductivityIndexHandler,
  getAquiferCodesQualityConcernsIndexHandler,
  getAquiferCodesSubtypesIndexHandler,
  getAquiferCodesVulnerabilityIndexHandler,
  getAquiferCodesWaterUseIndexHandler,
} from '../routes'

export const aquiferCodesHandler = new Hono()
  .get(
    '/aquifer-codes/demand/',
    getAquiferCodesDemandIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifer-codes/materials/',
    getAquiferCodesMaterialsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifer-codes/productivity/',
    getAquiferCodesProductivityIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifer-codes/quality-concerns/',
    getAquiferCodesQualityConcernsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifer-codes/subtypes/',
    getAquiferCodesSubtypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifer-codes/vulnerability/',
    getAquiferCodesVulnerabilityIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aquifer-codes/water-use/',
    getAquiferCodesWaterUseIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
