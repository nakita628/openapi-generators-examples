import { Hono } from 'hono'
import {
  putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler,
  deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler,
  getProjectsProjectNamePlacementsHandler,
  postProjectsProjectNamePlacementsHandler,
  getProjectsHandler,
  postProjectsHandler,
  getProjectsProjectNamePlacementsPlacementNameHandler,
  putProjectsProjectNamePlacementsPlacementNameHandler,
  deleteProjectsProjectNamePlacementsPlacementNameHandler,
  getProjectsProjectNameHandler,
  putProjectsProjectNameHandler,
  deleteProjectsProjectNameHandler,
  getProjectsProjectNamePlacementsPlacementNameDevicesHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .put(
    '/projects/:projectName/placements/:placementName/devices/:deviceTemplateName',
    putProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:projectName/placements/:placementName/devices/:deviceTemplateName',
    deleteProjectsProjectNamePlacementsPlacementNameDevicesDeviceTemplateNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:projectName/placements',
    getProjectsProjectNamePlacementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects/:projectName/placements',
    postProjectsProjectNamePlacementsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects',
    getProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/projects',
    postProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectName/placements/:placementName',
    getProjectsProjectNamePlacementsPlacementNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectName/placements/:placementName',
    putProjectsProjectNamePlacementsPlacementNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectName/placements/:placementName',
    deleteProjectsProjectNamePlacementsPlacementNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectName',
    getProjectsProjectNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:projectName',
    putProjectsProjectNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:projectName',
    deleteProjectsProjectNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:projectName/placements/:placementName/devices',
    getProjectsProjectNamePlacementsPlacementNameDevicesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
