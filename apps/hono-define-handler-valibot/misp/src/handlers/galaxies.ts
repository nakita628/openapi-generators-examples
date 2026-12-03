import { Hono } from 'hono'
import {
  getGalaxiesHandler,
  postGalaxiesHandler,
  getGalaxiesViewGalaxyIdHandler,
  postGalaxiesUpdateHandler,
  deleteGalaxiesDeleteGalaxyIdHandler,
  postGalaxiesImportHandler,
  postGalaxiesExportGalaxyIdHandler,
  postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocalHandler,
} from '../routes'

export const galaxiesHandler = new Hono()
  .get(
    '/galaxies',
    getGalaxiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxies',
    postGalaxiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/galaxies/view/:galaxyId',
    getGalaxiesViewGalaxyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxies/update',
    postGalaxiesUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/galaxies/delete/:galaxyId',
    deleteGalaxiesDeleteGalaxyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxies/import',
    postGalaxiesImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxies/export/:galaxyId',
    postGalaxiesExportGalaxyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/galaxies/attachCluster/:attachTargetId/:attachTargetType/local::local',
    postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocalHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
