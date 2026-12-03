import { Hono } from 'hono'
import {
  getEndpointsAgentsConnectorsIndexHandler,
  postEndpointsAgentsConnectorsIndexHandler,
  getEndpointsAgentsConnectorsConnectorUuidIndexHandler,
  putEndpointsAgentsConnectorsConnectorUuidIndexHandler,
  deleteEndpointsAgentsConnectorsConnectorUuidIndexHandler,
  patchEndpointsAgentsConnectorsConnectorUuidIndexHandler,
  postEndpointsAgentsConnectorsConnectorUuidMdmConfigIndexHandler,
  getEndpointsAgentsConnectorsConnectorUuidUsedByIndexHandler,
  getEndpointsAgentsConnectorsAgentConfigIndexHandler,
  postEndpointsAgentsConnectorsAuthFedIndexHandler,
  postEndpointsAgentsConnectorsAuthIaIndexHandler,
  postEndpointsAgentsConnectorsCheckInIndexHandler,
  postEndpointsAgentsConnectorsEnrollIndexHandler,
  getEndpointsAgentsEnrollmentTokensIndexHandler,
  postEndpointsAgentsEnrollmentTokensIndexHandler,
  getEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler,
  putEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler,
  deleteEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler,
  patchEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler,
  getEndpointsAgentsEnrollmentTokensTokenUuidUsedByIndexHandler,
  getEndpointsAgentsEnrollmentTokensTokenUuidViewKeyIndexHandler,
  getEndpointsAgentsPssoIseIndexHandler,
  postEndpointsAgentsPssoIseIndexHandler,
  getEndpointsAgentsPssoIseUuidIndexHandler,
  putEndpointsAgentsPssoIseUuidIndexHandler,
  deleteEndpointsAgentsPssoIseUuidIndexHandler,
  patchEndpointsAgentsPssoIseUuidIndexHandler,
  getEndpointsAgentsPssoIseUuidUsedByIndexHandler,
  getEndpointsAgentsPssoRegisterDeviceIndexHandler,
  postEndpointsAgentsPssoRegisterDeviceIndexHandler,
  deleteEndpointsAgentsPssoRegisterDeviceIndexHandler,
  postEndpointsAgentsPssoRegisterUserIndexHandler,
  getEndpointsConnectorsIndexHandler,
  getEndpointsConnectorsConnectorUuidIndexHandler,
  deleteEndpointsConnectorsConnectorUuidIndexHandler,
  getEndpointsConnectorsConnectorUuidUsedByIndexHandler,
  getEndpointsConnectorsTypesIndexHandler,
  getEndpointsDeviceAccessGroupsIndexHandler,
  postEndpointsDeviceAccessGroupsIndexHandler,
  getEndpointsDeviceAccessGroupsPbmUuidIndexHandler,
  putEndpointsDeviceAccessGroupsPbmUuidIndexHandler,
  deleteEndpointsDeviceAccessGroupsPbmUuidIndexHandler,
  patchEndpointsDeviceAccessGroupsPbmUuidIndexHandler,
  getEndpointsDeviceAccessGroupsPbmUuidUsedByIndexHandler,
  getEndpointsDeviceBindingsIndexHandler,
  postEndpointsDeviceBindingsIndexHandler,
  getEndpointsDeviceBindingsPolicyBindingUuidIndexHandler,
  putEndpointsDeviceBindingsPolicyBindingUuidIndexHandler,
  deleteEndpointsDeviceBindingsPolicyBindingUuidIndexHandler,
  patchEndpointsDeviceBindingsPolicyBindingUuidIndexHandler,
  getEndpointsDeviceBindingsPolicyBindingUuidUsedByIndexHandler,
  getEndpointsDevicesIndexHandler,
  postEndpointsDevicesIndexHandler,
  getEndpointsDevicesDeviceUuidIndexHandler,
  putEndpointsDevicesDeviceUuidIndexHandler,
  deleteEndpointsDevicesDeviceUuidIndexHandler,
  patchEndpointsDevicesDeviceUuidIndexHandler,
  getEndpointsDevicesDeviceUuidUsedByIndexHandler,
  getEndpointsDevicesSummaryIndexHandler,
  getEndpointsFleetConnectorsIndexHandler,
  postEndpointsFleetConnectorsIndexHandler,
  getEndpointsFleetConnectorsConnectorUuidIndexHandler,
  putEndpointsFleetConnectorsConnectorUuidIndexHandler,
  deleteEndpointsFleetConnectorsConnectorUuidIndexHandler,
  patchEndpointsFleetConnectorsConnectorUuidIndexHandler,
  getEndpointsFleetConnectorsConnectorUuidUsedByIndexHandler,
  getEndpointsGoogleChromeConnectorsIndexHandler,
  postEndpointsGoogleChromeConnectorsIndexHandler,
  getEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler,
  putEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler,
  deleteEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler,
  patchEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler,
  getEndpointsGoogleChromeConnectorsConnectorUuidUsedByIndexHandler,
  getEndpointsMicrosoftIntuneConnectorsIndexHandler,
  postEndpointsMicrosoftIntuneConnectorsIndexHandler,
  getEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler,
  putEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler,
  deleteEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler,
  patchEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler,
  getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedByIndexHandler,
} from '../routes'

export const endpointsHandler = new Hono()
  .get(
    '/endpoints/agents/connectors/',
    getEndpointsAgentsConnectorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/connectors/',
    postEndpointsAgentsConnectorsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/',
    getEndpointsAgentsConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/agents/connectors/:connector_uuid/',
    putEndpointsAgentsConnectorsConnectorUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/agents/connectors/:connector_uuid/',
    deleteEndpointsAgentsConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/agents/connectors/:connector_uuid/',
    patchEndpointsAgentsConnectorsConnectorUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/connectors/:connector_uuid/mdm_config/',
    postEndpointsAgentsConnectorsConnectorUuidMdmConfigIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/endpoints/agents/connectors/:connector_uuid/used_by/',
    getEndpointsAgentsConnectorsConnectorUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/connectors/agent_config/',
    getEndpointsAgentsConnectorsAgentConfigIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/connectors/auth_fed/',
    postEndpointsAgentsConnectorsAuthFedIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/connectors/auth_ia/',
    postEndpointsAgentsConnectorsAuthIaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/connectors/check_in/',
    postEndpointsAgentsConnectorsCheckInIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/connectors/enroll/',
    postEndpointsAgentsConnectorsEnrollIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/enrollment_tokens/',
    getEndpointsAgentsEnrollmentTokensIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/enrollment_tokens/',
    postEndpointsAgentsEnrollmentTokensIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    getEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    putEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    deleteEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/agents/enrollment_tokens/:token_uuid/',
    patchEndpointsAgentsEnrollmentTokensTokenUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/used_by/',
    getEndpointsAgentsEnrollmentTokensTokenUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/enrollment_tokens/:token_uuid/view_key/',
    getEndpointsAgentsEnrollmentTokensTokenUuidViewKeyIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/psso/ise/',
    getEndpointsAgentsPssoIseIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/psso/ise/',
    postEndpointsAgentsPssoIseIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/',
    getEndpointsAgentsPssoIseUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/agents/psso/ise/:uuid/',
    putEndpointsAgentsPssoIseUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/agents/psso/ise/:uuid/',
    deleteEndpointsAgentsPssoIseUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/agents/psso/ise/:uuid/',
    patchEndpointsAgentsPssoIseUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/psso/ise/:uuid/used_by/',
    getEndpointsAgentsPssoIseUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/agents/psso/register/device/',
    getEndpointsAgentsPssoRegisterDeviceIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/psso/register/device/',
    postEndpointsAgentsPssoRegisterDeviceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/agents/psso/register/device/',
    deleteEndpointsAgentsPssoRegisterDeviceIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/agents/psso/register/user/',
    postEndpointsAgentsPssoRegisterUserIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/connectors/',
    getEndpointsConnectorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/connectors/:connector_uuid/',
    getEndpointsConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/connectors/:connector_uuid/',
    deleteEndpointsConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/connectors/:connector_uuid/used_by/',
    getEndpointsConnectorsConnectorUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/connectors/types/',
    getEndpointsConnectorsTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/device_access_groups/',
    getEndpointsDeviceAccessGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/device_access_groups/',
    postEndpointsDeviceAccessGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/',
    getEndpointsDeviceAccessGroupsPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/device_access_groups/:pbm_uuid/',
    putEndpointsDeviceAccessGroupsPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/device_access_groups/:pbm_uuid/',
    deleteEndpointsDeviceAccessGroupsPbmUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/device_access_groups/:pbm_uuid/',
    patchEndpointsDeviceAccessGroupsPbmUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/device_access_groups/:pbm_uuid/used_by/',
    getEndpointsDeviceAccessGroupsPbmUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/device_bindings/',
    getEndpointsDeviceBindingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/device_bindings/',
    postEndpointsDeviceBindingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    getEndpointsDeviceBindingsPolicyBindingUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    putEndpointsDeviceBindingsPolicyBindingUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    deleteEndpointsDeviceBindingsPolicyBindingUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/device_bindings/:policy_binding_uuid/',
    patchEndpointsDeviceBindingsPolicyBindingUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/device_bindings/:policy_binding_uuid/used_by/',
    getEndpointsDeviceBindingsPolicyBindingUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/devices/',
    getEndpointsDevicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/devices/',
    postEndpointsDevicesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/devices/:device_uuid/',
    getEndpointsDevicesDeviceUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/devices/:device_uuid/',
    putEndpointsDevicesDeviceUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/devices/:device_uuid/',
    deleteEndpointsDevicesDeviceUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/devices/:device_uuid/',
    patchEndpointsDevicesDeviceUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/devices/:device_uuid/used_by/',
    getEndpointsDevicesDeviceUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/devices/summary/',
    getEndpointsDevicesSummaryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/fleet/connectors/',
    getEndpointsFleetConnectorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/fleet/connectors/',
    postEndpointsFleetConnectorsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/',
    getEndpointsFleetConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/fleet/connectors/:connector_uuid/',
    putEndpointsFleetConnectorsConnectorUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/fleet/connectors/:connector_uuid/',
    deleteEndpointsFleetConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/fleet/connectors/:connector_uuid/',
    patchEndpointsFleetConnectorsConnectorUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/fleet/connectors/:connector_uuid/used_by/',
    getEndpointsFleetConnectorsConnectorUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/google_chrome/connectors/',
    getEndpointsGoogleChromeConnectorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/google_chrome/connectors/',
    postEndpointsGoogleChromeConnectorsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    getEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    putEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    deleteEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/google_chrome/connectors/:connector_uuid/',
    patchEndpointsGoogleChromeConnectorsConnectorUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/google_chrome/connectors/:connector_uuid/used_by/',
    getEndpointsGoogleChromeConnectorsConnectorUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/microsoft_intune/connectors/',
    getEndpointsMicrosoftIntuneConnectorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/microsoft_intune/connectors/',
    postEndpointsMicrosoftIntuneConnectorsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    getEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    putEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    deleteEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/',
    patchEndpointsMicrosoftIntuneConnectorsConnectorUuidIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/endpoints/microsoft_intune/connectors/:connector_uuid/used_by/',
    getEndpointsMicrosoftIntuneConnectorsConnectorUuidUsedByIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
