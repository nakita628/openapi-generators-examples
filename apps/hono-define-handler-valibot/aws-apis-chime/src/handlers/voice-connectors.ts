import { Hono } from 'hono'
import {
  postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbersHandler,
  getVoiceConnectorsVoiceConnectorIdProxySessionsHandler,
  postVoiceConnectorsVoiceConnectorIdProxySessionsHandler,
  getVoiceConnectorsHandler,
  postVoiceConnectorsHandler,
  getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler,
  postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler,
  deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler,
  getVoiceConnectorsVoiceConnectorIdHandler,
  putVoiceConnectorsVoiceConnectorIdHandler,
  deleteVoiceConnectorsVoiceConnectorIdHandler,
  getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler,
  putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler,
  deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler,
  getVoiceConnectorsVoiceConnectorIdOriginationHandler,
  putVoiceConnectorsVoiceConnectorIdOriginationHandler,
  deleteVoiceConnectorsVoiceConnectorIdOriginationHandler,
  getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler,
  putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler,
  deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler,
  getVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler,
  putVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler,
  deleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler,
  getVoiceConnectorsVoiceConnectorIdTerminationHandler,
  putVoiceConnectorsVoiceConnectorIdTerminationHandler,
  deleteVoiceConnectorsVoiceConnectorIdTerminationHandler,
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteHandler,
  postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbersHandler,
  getVoiceConnectorsVoiceConnectorIdLoggingConfigurationHandler,
  putVoiceConnectorsVoiceConnectorIdLoggingConfigurationHandler,
  getVoiceConnectorsVoiceConnectorIdTerminationHealthHandler,
  getVoiceConnectorsVoiceConnectorIdTerminationCredentialsHandler,
  postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutHandler,
} from '../routes'

export const voiceConnectorsHandler = new Hono()
  .post(
    '/voice-connectors/:voiceConnectorId#operation=associate-phone-numbers',
    postVoiceConnectorsVoiceConnectorIdOperationAssociatePhoneNumbersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    getVoiceConnectorsVoiceConnectorIdProxySessionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions',
    postVoiceConnectorsVoiceConnectorIdProxySessionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors',
    getVoiceConnectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice-connectors',
    postVoiceConnectorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    getVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    postVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/proxy-sessions/:proxySessionId',
    deleteVoiceConnectorsVoiceConnectorIdProxySessionsProxySessionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId',
    getVoiceConnectorsVoiceConnectorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/voice-connectors/:voiceConnectorId',
    putVoiceConnectorsVoiceConnectorIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId',
    deleteVoiceConnectorsVoiceConnectorIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    getVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    putVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/emergency-calling-configuration',
    deleteVoiceConnectorsVoiceConnectorIdEmergencyCallingConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/origination',
    getVoiceConnectorsVoiceConnectorIdOriginationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/voice-connectors/:voiceConnectorId/origination',
    putVoiceConnectorsVoiceConnectorIdOriginationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/origination',
    deleteVoiceConnectorsVoiceConnectorIdOriginationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    getVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    putVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/programmable-numbers/proxy',
    deleteVoiceConnectorsVoiceConnectorIdProgrammableNumbersProxyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    getVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    putVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/streaming-configuration',
    deleteVoiceConnectorsVoiceConnectorIdStreamingConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination',
    getVoiceConnectorsVoiceConnectorIdTerminationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/voice-connectors/:voiceConnectorId/termination',
    putVoiceConnectorsVoiceConnectorIdTerminationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/voice-connectors/:voiceConnectorId/termination',
    deleteVoiceConnectorsVoiceConnectorIdTerminationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=delete',
    postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationDeleteHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/voice-connectors/:voiceConnectorId#operation=disassociate-phone-numbers',
    postVoiceConnectorsVoiceConnectorIdOperationDisassociatePhoneNumbersHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    getVoiceConnectorsVoiceConnectorIdLoggingConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/voice-connectors/:voiceConnectorId/logging-configuration',
    putVoiceConnectorsVoiceConnectorIdLoggingConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/health',
    getVoiceConnectorsVoiceConnectorIdTerminationHealthHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/voice-connectors/:voiceConnectorId/termination/credentials',
    getVoiceConnectorsVoiceConnectorIdTerminationCredentialsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/voice-connectors/:voiceConnectorId/termination/credentials#operation=put',
    postVoiceConnectorsVoiceConnectorIdTerminationCredentialsOperationPutHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
