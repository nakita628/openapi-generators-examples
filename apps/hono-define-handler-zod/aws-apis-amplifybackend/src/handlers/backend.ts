import { Hono } from 'hono'
import {
  postBackendAppIdEnvironmentsBackendEnvironmentNameCloneHandler,
  postBackendHandler,
  postBackendAppIdApiHandler,
  postBackendAppIdAuthHandler,
  postBackendAppIdConfigHandler,
  postBackendAppIdStorageHandler,
  postBackendAppIdChallengeHandler,
  postBackendAppIdEnvironmentsBackendEnvironmentNameRemoveHandler,
  postBackendAppIdApiBackendEnvironmentNameRemoveHandler,
  postBackendAppIdAuthBackendEnvironmentNameRemoveHandler,
  postBackendAppIdStorageBackendEnvironmentNameRemoveHandler,
  postBackendAppIdChallengeSessionIdRemoveHandler,
  postBackendAppIdApiBackendEnvironmentNameGenerateModelsHandler,
  postBackendAppIdDetailsHandler,
  postBackendAppIdApiBackendEnvironmentNameDetailsHandler,
  postBackendAppIdApiBackendEnvironmentNameGetModelsHandler,
  postBackendAppIdAuthBackendEnvironmentNameDetailsHandler,
  getBackendAppIdJobBackendEnvironmentNameJobIdHandler,
  postBackendAppIdJobBackendEnvironmentNameJobIdHandler,
  postBackendAppIdStorageBackendEnvironmentNameDetailsHandler,
  getBackendAppIdChallengeSessionIdHandler,
  postBackendAppIdAuthBackendEnvironmentNameImportHandler,
  postBackendAppIdStorageBackendEnvironmentNameImportHandler,
  postBackendAppIdJobBackendEnvironmentNameHandler,
  postBackendAppIdRemoveHandler,
  postBackendAppIdConfigRemoveHandler,
  postBackendAppIdApiBackendEnvironmentNameHandler,
  postBackendAppIdAuthBackendEnvironmentNameHandler,
  postBackendAppIdConfigUpdateHandler,
  postBackendAppIdStorageBackendEnvironmentNameHandler,
} from '../routes'

export const backendHandler = new Hono()
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/clone',
    postBackendAppIdEnvironmentsBackendEnvironmentNameCloneHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend',
    postBackendHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/api',
    postBackendAppIdApiHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/auth',
    postBackendAppIdAuthHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/config',
    postBackendAppIdConfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/storage',
    postBackendAppIdStorageHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/challenge',
    postBackendAppIdChallengeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/environments/:backendEnvironmentName/remove',
    postBackendAppIdEnvironmentsBackendEnvironmentNameRemoveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/remove',
    postBackendAppIdApiBackendEnvironmentNameRemoveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/remove',
    postBackendAppIdAuthBackendEnvironmentNameRemoveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/remove',
    postBackendAppIdStorageBackendEnvironmentNameRemoveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/challenge/:sessionId/remove',
    postBackendAppIdChallengeSessionIdRemoveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/generateModels',
    postBackendAppIdApiBackendEnvironmentNameGenerateModelsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/details',
    postBackendAppIdDetailsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/details',
    postBackendAppIdApiBackendEnvironmentNameDetailsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName/getModels',
    postBackendAppIdApiBackendEnvironmentNameGetModelsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/details',
    postBackendAppIdAuthBackendEnvironmentNameDetailsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    getBackendAppIdJobBackendEnvironmentNameJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName/:jobId',
    postBackendAppIdJobBackendEnvironmentNameJobIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/details',
    postBackendAppIdStorageBackendEnvironmentNameDetailsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/backend/:appId/challenge/:sessionId',
    getBackendAppIdChallengeSessionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName/import',
    postBackendAppIdAuthBackendEnvironmentNameImportHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName/import',
    postBackendAppIdStorageBackendEnvironmentNameImportHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/job/:backendEnvironmentName',
    postBackendAppIdJobBackendEnvironmentNameHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/backend/:appId/remove',
    postBackendAppIdRemoveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/config/remove',
    postBackendAppIdConfigRemoveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/api/:backendEnvironmentName',
    postBackendAppIdApiBackendEnvironmentNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/auth/:backendEnvironmentName',
    postBackendAppIdAuthBackendEnvironmentNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/config/update',
    postBackendAppIdConfigUpdateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/backend/:appId/storage/:backendEnvironmentName',
    postBackendAppIdStorageBackendEnvironmentNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
