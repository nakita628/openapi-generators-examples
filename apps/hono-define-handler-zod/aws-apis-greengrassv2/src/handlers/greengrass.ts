import { Hono } from 'hono'
import {
  getGreengrassServiceroleHandler,
  putGreengrassServiceroleHandler,
  deleteGreengrassServiceroleHandler,
  postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesHandler,
  postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesHandler,
  postGreengrassV2DeploymentsDeploymentIdCancelHandler,
  postGreengrassV2CreateComponentVersionHandler,
  getGreengrassV2DeploymentsHandler,
  postGreengrassV2DeploymentsHandler,
  getGreengrassV2ComponentsArnHandler,
  deleteGreengrassV2ComponentsArnHandler,
  getGreengrassV2CoreDevicesCoreDeviceThingNameHandler,
  deleteGreengrassV2CoreDevicesCoreDeviceThingNameHandler,
  getGreengrassV2DeploymentsDeploymentIdHandler,
  deleteGreengrassV2DeploymentsDeploymentIdHandler,
  getGreengrassV2ComponentsArnMetadataHandler,
  getGreengrassV2ComponentsArnArtifactsArtifactNameHandler,
  getGreengrassThingsThingNameConnectivityInfoHandler,
  putGreengrassThingsThingNameConnectivityInfoHandler,
  getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesHandler,
  getGreengrassV2ComponentsArnVersionsHandler,
  getGreengrassV2ComponentsHandler,
  getGreengrassV2CoreDevicesHandler,
  getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsHandler,
  getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsHandler,
  postGreengrassV2ResolveComponentCandidatesHandler,
} from '../routes'

export const greengrassHandler = new Hono()
  .get(
    '/greengrass/servicerole',
    getGreengrassServiceroleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/servicerole',
    putGreengrassServiceroleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/servicerole',
    deleteGreengrassServiceroleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/associateClientDevices',
    postGreengrassV2CoreDevicesCoreDeviceThingNameAssociateClientDevicesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/disassociateClientDevices',
    postGreengrassV2CoreDevicesCoreDeviceThingNameDisassociateClientDevicesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/v2/deployments/:deploymentId/cancel',
    postGreengrassV2DeploymentsDeploymentIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/v2/createComponentVersion',
    postGreengrassV2CreateComponentVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/deployments',
    getGreengrassV2DeploymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/v2/deployments',
    postGreengrassV2DeploymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/components/:arn',
    getGreengrassV2ComponentsArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/v2/components/:arn',
    deleteGreengrassV2ComponentsArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName',
    getGreengrassV2CoreDevicesCoreDeviceThingNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/v2/coreDevices/:coreDeviceThingName',
    deleteGreengrassV2CoreDevicesCoreDeviceThingNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/deployments/:deploymentId',
    getGreengrassV2DeploymentsDeploymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/v2/deployments/:deploymentId',
    deleteGreengrassV2DeploymentsDeploymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/components/:arn/metadata',
    getGreengrassV2ComponentsArnMetadataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/components/:arn/artifacts/:artifactName',
    getGreengrassV2ComponentsArnArtifactsArtifactNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/things/:thingName/connectivityInfo',
    getGreengrassThingsThingNameConnectivityInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/things/:thingName/connectivityInfo',
    putGreengrassThingsThingNameConnectivityInfoHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/associatedClientDevices',
    getGreengrassV2CoreDevicesCoreDeviceThingNameAssociatedClientDevicesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/v2/components/:arn/versions',
    getGreengrassV2ComponentsArnVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/components',
    getGreengrassV2ComponentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/coreDevices',
    getGreengrassV2CoreDevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/effectiveDeployments',
    getGreengrassV2CoreDevicesCoreDeviceThingNameEffectiveDeploymentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/v2/coreDevices/:coreDeviceThingName/installedComponents',
    getGreengrassV2CoreDevicesCoreDeviceThingNameInstalledComponentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/v2/resolveComponentCandidates',
    postGreengrassV2ResolveComponentCandidatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
