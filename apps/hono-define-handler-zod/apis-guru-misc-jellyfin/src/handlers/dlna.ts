import { Hono } from 'hono'
import {
  getDlnaProfileInfosHandler,
  postDlnaProfilesHandler,
  getDlnaProfilesDefaultHandler,
  getDlnaProfilesProfileIdHandler,
  postDlnaProfilesProfileIdHandler,
  deleteDlnaProfilesProfileIdHandler,
  getDlnaIconsFileNameHandler,
  getDlnaServerIdConnectionManagerHandler,
  getDlnaServerIdConnectionManagerConnectionManagerHandler,
  getDlnaServerIdConnectionManagerConnectionManagerXmlHandler,
  postDlnaServerIdConnectionManagerControlHandler,
  getDlnaServerIdContentDirectoryHandler,
  getDlnaServerIdContentDirectoryContentDirectoryHandler,
  getDlnaServerIdContentDirectoryContentDirectoryXmlHandler,
  postDlnaServerIdContentDirectoryControlHandler,
  getDlnaServerIdMediaReceiverRegistrarHandler,
  postDlnaServerIdMediaReceiverRegistrarControlHandler,
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarHandler,
  getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlHandler,
  getDlnaServerIdDescriptionHandler,
  getDlnaServerIdDescriptionXmlHandler,
  getDlnaServerIdIconsFileNameHandler,
} from '../routes'

export const dlnaHandler = new Hono()
  .get(
    '/Dlna/ProfileInfos',
    getDlnaProfileInfosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Dlna/Profiles',
    postDlnaProfilesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/Profiles/Default',
    getDlnaProfilesDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/Profiles/:profileId',
    getDlnaProfilesProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Dlna/Profiles/:profileId',
    postDlnaProfilesProfileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Dlna/Profiles/:profileId',
    deleteDlnaProfilesProfileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/icons/:fileName',
    getDlnaIconsFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/ConnectionManager',
    getDlnaServerIdConnectionManagerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager',
    getDlnaServerIdConnectionManagerConnectionManagerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/ConnectionManager/ConnectionManager.xml',
    getDlnaServerIdConnectionManagerConnectionManagerXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Dlna/:serverId/ConnectionManager/Control',
    postDlnaServerIdConnectionManagerControlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/ContentDirectory',
    getDlnaServerIdContentDirectoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory',
    getDlnaServerIdContentDirectoryContentDirectoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/ContentDirectory/ContentDirectory.xml',
    getDlnaServerIdContentDirectoryContentDirectoryXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Dlna/:serverId/ContentDirectory/Control',
    postDlnaServerIdContentDirectoryControlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar',
    getDlnaServerIdMediaReceiverRegistrarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Dlna/:serverId/MediaReceiverRegistrar/Control',
    postDlnaServerIdMediaReceiverRegistrarControlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar',
    getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/MediaReceiverRegistrar/MediaReceiverRegistrar.xml',
    getDlnaServerIdMediaReceiverRegistrarMediaReceiverRegistrarXmlHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Dlna/:serverId/description',
    getDlnaServerIdDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/description.xml',
    getDlnaServerIdDescriptionXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Dlna/:serverId/icons/:fileName',
    getDlnaServerIdIconsFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
