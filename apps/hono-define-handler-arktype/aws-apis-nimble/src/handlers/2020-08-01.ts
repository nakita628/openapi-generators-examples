import { Hono } from 'hono'
import {
  get20200801StudiosStudioIdEulaAcceptancesHandler,
  post20200801StudiosStudioIdEulaAcceptancesHandler,
  get20200801StudiosStudioIdLaunchProfilesHandler,
  post20200801StudiosStudioIdLaunchProfilesHandler,
  get20200801StudiosStudioIdStreamingImagesHandler,
  post20200801StudiosStudioIdStreamingImagesHandler,
  get20200801StudiosStudioIdStreamingSessionsHandler,
  post20200801StudiosStudioIdStreamingSessionsHandler,
  post20200801StudiosStudioIdStreamingSessionsSessionIdStreamsHandler,
  get20200801StudiosHandler,
  post20200801StudiosHandler,
  get20200801StudiosStudioIdStudioComponentsHandler,
  post20200801StudiosStudioIdStudioComponentsHandler,
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler,
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler,
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler,
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler,
  delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler,
  patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler,
  get20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler,
  delete20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler,
  patch20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler,
  get20200801StudiosStudioIdStreamingSessionsSessionIdHandler,
  delete20200801StudiosStudioIdStreamingSessionsSessionIdHandler,
  get20200801StudiosStudioIdHandler,
  delete20200801StudiosStudioIdHandler,
  patch20200801StudiosStudioIdHandler,
  get20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler,
  delete20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler,
  patch20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler,
  get20200801StudiosStudioIdMembershipPrincipalIdHandler,
  delete20200801StudiosStudioIdMembershipPrincipalIdHandler,
  get20200801EulasEulaIdHandler,
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsHandler,
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformHandler,
  get20200801StudiosStudioIdStreamingSessionBackupsBackupIdHandler,
  get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdHandler,
  get20200801EulasHandler,
  get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipHandler,
  post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipHandler,
  get20200801StudiosStudioIdStreamingSessionBackupsHandler,
  get20200801StudiosStudioIdMembershipHandler,
  post20200801StudiosStudioIdMembershipHandler,
  get20200801TagsResourceArnHandler,
  post20200801TagsResourceArnHandler,
  post20200801StudiosStudioIdStreamingSessionsSessionIdStartHandler,
  put20200801StudiosStudioIdSsoConfigurationHandler,
  post20200801StudiosStudioIdStreamingSessionsSessionIdStopHandler,
  delete20200801TagsResourceArnTagKeysHandler,
} from '../routes'

export const _20200801Handler = new Hono()
  .get(
    '/2020-08-01/studios/:studioId/eula-acceptances',
    get20200801StudiosStudioIdEulaAcceptancesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/eula-acceptances',
    post20200801StudiosStudioIdEulaAcceptancesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles',
    get20200801StudiosStudioIdLaunchProfilesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/launch-profiles',
    post20200801StudiosStudioIdLaunchProfilesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-images',
    get20200801StudiosStudioIdStreamingImagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-images',
    post20200801StudiosStudioIdStreamingImagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions',
    get20200801StudiosStudioIdStreamingSessionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions',
    post20200801StudiosStudioIdStreamingSessionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/streams',
    post20200801StudiosStudioIdStreamingSessionsSessionIdStreamsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios',
    get20200801StudiosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios',
    post20200801StudiosHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/studio-components',
    get20200801StudiosStudioIdStudioComponentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/studio-components',
    post20200801StudiosStudioIdStudioComponentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId',
    patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership/:principalId',
    patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    get20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    delete20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/2020-08-01/studios/:studioId/streaming-images/:streamingImageId',
    patch20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId',
    get20200801StudiosStudioIdStreamingSessionsSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId',
    delete20200801StudiosStudioIdStreamingSessionsSessionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId',
    get20200801StudiosStudioIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-08-01/studios/:studioId',
    delete20200801StudiosStudioIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/2020-08-01/studios/:studioId',
    patch20200801StudiosStudioIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    get20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    delete20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/2020-08-01/studios/:studioId/studio-components/:studioComponentId',
    patch20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/membership/:principalId',
    get20200801StudiosStudioIdMembershipPrincipalIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2020-08-01/studios/:studioId/membership/:principalId',
    delete20200801StudiosStudioIdMembershipPrincipalIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/eulas/:eulaId',
    get20200801EulasEulaIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/details',
    get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/init#launchProfileProtocolVersions&launchPurpose&platform',
    get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-session-backups/:backupId',
    get20200801StudiosStudioIdStreamingSessionBackupsBackupIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/streams/:streamId',
    get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/eulas',
    get20200801EulasHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership',
    get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2020-08-01/studios/:studioId/launch-profiles/:launchProfileId/membership',
    post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/streaming-session-backups',
    get20200801StudiosStudioIdStreamingSessionBackupsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2020-08-01/studios/:studioId/membership',
    get20200801StudiosStudioIdMembershipHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/membership',
    post20200801StudiosStudioIdMembershipHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2020-08-01/tags/:resourceArn',
    get20200801TagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/tags/:resourceArn',
    post20200801TagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/start',
    post20200801StudiosStudioIdStreamingSessionsSessionIdStartHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/2020-08-01/studios/:studioId/sso-configuration',
    put20200801StudiosStudioIdSsoConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2020-08-01/studios/:studioId/streaming-sessions/:sessionId/stop',
    post20200801StudiosStudioIdStreamingSessionsSessionIdStopHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/2020-08-01/tags/:resourceArn#tagKeys',
    delete20200801TagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
