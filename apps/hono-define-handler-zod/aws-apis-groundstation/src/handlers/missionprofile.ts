import { Hono } from 'hono'
import {
  getMissionprofileHandler,
  postMissionprofileHandler,
  getMissionprofileMissionProfileIdHandler,
  putMissionprofileMissionProfileIdHandler,
  deleteMissionprofileMissionProfileIdHandler,
} from '../routes'

export const missionprofileHandler = new Hono()
  .get(
    '/missionprofile',
    getMissionprofileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/missionprofile',
    postMissionprofileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/missionprofile/:missionProfileId',
    getMissionprofileMissionProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/missionprofile/:missionProfileId',
    putMissionprofileMissionProfileIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/missionprofile/:missionProfileId',
    deleteMissionprofileMissionProfileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
