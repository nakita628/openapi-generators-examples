import { Hono } from 'hono'
import {
  getV2AveragesHandler,
  getV2CitiesHandler,
  getV2CountriesHandler,
  getV2CountriesCountryIdHandler,
  getV2LatestHandler,
  getV2LatestLocationIdHandler,
  getV2LocationsHandler,
  getV2LocationsTilesMobileGeneralizedTilesJsonHandler,
  getV2LocationsTilesMobileGeneralizedZXYPbfHandler,
  getV2LocationsTilesMobileTilesJsonHandler,
  getV2LocationsTilesMobileZXYPbfHandler,
  getV2LocationsTilesTilesJsonHandler,
  getV2LocationsTilesViewerHandler,
  getV2LocationsTilesZXYPbfHandler,
  getV2LocationsLocationIdHandler,
  getV2ManufacturersHandler,
  getV2MeasurementsHandler,
  getV2ModelsHandler,
  getV2ParametersHandler,
  getV2ProjectsHandler,
  getV2ProjectsProjectIdHandler,
  getV2SourcesHandler,
  getV2SourcesReadmeSlugHandler,
  getV2SummaryHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/averages',
    getV2AveragesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cities',
    getV2CitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/countries',
    getV2CountriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/countries/:country_id',
    getV2CountriesCountryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/latest',
    getV2LatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/latest/:location_id',
    getV2LatestLocationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations',
    getV2LocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/mobile-generalized/tiles.json',
    getV2LocationsTilesMobileGeneralizedTilesJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/mobile-generalized/:z/:x/:y.pbf',
    getV2LocationsTilesMobileGeneralizedZXYPbfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/mobile/tiles.json',
    getV2LocationsTilesMobileTilesJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/mobile/:z/:x/:y.pbf',
    getV2LocationsTilesMobileZXYPbfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/tiles.json',
    getV2LocationsTilesTilesJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/viewer',
    getV2LocationsTilesViewerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/tiles/:z/:x/:y.pbf',
    getV2LocationsTilesZXYPbfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/:location_id',
    getV2LocationsLocationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/manufacturers',
    getV2ManufacturersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/measurements',
    getV2MeasurementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/models',
    getV2ModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/parameters',
    getV2ParametersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects',
    getV2ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/projects/:project_id',
    getV2ProjectsProjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sources',
    getV2SourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sources/readme/:slug',
    getV2SourcesReadmeSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/summary',
    getV2SummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
