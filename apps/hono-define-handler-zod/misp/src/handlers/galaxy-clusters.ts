import { Hono } from 'hono'
import {
  postGalaxyClustersAddGalaxyIdHandler,
  putGalaxyClustersEditGalaxyClusterIdHandler,
  getGalaxyClustersIndexGalaxyIdHandler,
  postGalaxyClustersIndexGalaxyIdHandler,
  getGalaxyClustersViewGalaxyClusterIdHandler,
  postGalaxyClustersPublishGalaxyClusterIdHandler,
  postGalaxyClustersUnpublishGalaxyClusterIdHandler,
  postGalaxyClustersDeleteGalaxyClusterIdHandler,
  postGalaxyClustersRestoreGalaxyClusterIdHandler,
} from '../routes'

export const galaxyClustersHandler = new Hono()
  .post(
    '/galaxy_clusters/add/:galaxyId',
    postGalaxyClustersAddGalaxyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/galaxy_clusters/edit/:galaxyClusterId',
    putGalaxyClustersEditGalaxyClusterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/galaxy_clusters/index/:galaxyId',
    getGalaxyClustersIndexGalaxyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxy_clusters/index/:galaxyId',
    postGalaxyClustersIndexGalaxyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/galaxy_clusters/view/:galaxyClusterId',
    getGalaxyClustersViewGalaxyClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxy_clusters/publish/:galaxyClusterId',
    postGalaxyClustersPublishGalaxyClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxy_clusters/unpublish/:galaxyClusterId',
    postGalaxyClustersUnpublishGalaxyClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxy_clusters/delete/:galaxyClusterId',
    postGalaxyClustersDeleteGalaxyClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxy_clusters/restore/:galaxyClusterId',
    postGalaxyClustersRestoreGalaxyClusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
