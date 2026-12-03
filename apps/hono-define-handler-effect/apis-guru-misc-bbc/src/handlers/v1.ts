import { Hono } from 'hono'
import {
  getV1BrandsPidHandler,
  getV1BrandsPidFranchisesIndexHandler,
  getV1EpisodesPidHandler,
  getV1EpisodesPidAncestorsIndexHandler,
  getV1EpisodesPidFormatsIndexHandler,
  getV1EpisodesPidGenreGroupsIndexHandler,
  getV1ImagesPidHandler,
  getV1MasterBrandsMbidHandler,
  getV1PromotionsPidHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/brands/:pid',
    getV1BrandsPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/brands/:pid/franchises/',
    getV1BrandsPidFranchisesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/episodes/:pid',
    getV1EpisodesPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/episodes/:pid/ancestors/',
    getV1EpisodesPidAncestorsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/episodes/:pid/formats/',
    getV1EpisodesPidFormatsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/episodes/:pid/genre_groups/',
    getV1EpisodesPidGenreGroupsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/images/:pid',
    getV1ImagesPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/master_brands/:mbid',
    getV1MasterBrandsMbidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/promotions/:pid',
    getV1PromotionsPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
