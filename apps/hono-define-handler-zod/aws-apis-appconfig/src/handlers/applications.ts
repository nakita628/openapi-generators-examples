import { Hono } from 'hono'
import {
  getApplicationsHandler,
  postApplicationsHandler,
  getApplicationsApplicationIdConfigurationprofilesHandler,
  postApplicationsApplicationIdConfigurationprofilesHandler,
  getApplicationsApplicationIdEnvironmentsHandler,
  postApplicationsApplicationIdEnvironmentsHandler,
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeHandler,
  getApplicationsApplicationIdHandler,
  deleteApplicationsApplicationIdHandler,
  patchApplicationsApplicationIdHandler,
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler,
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler,
  patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler,
  getApplicationsApplicationIdEnvironmentsEnvironmentIdHandler,
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdHandler,
  patchApplicationsApplicationIdEnvironmentsEnvironmentIdHandler,
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler,
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler,
  getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientIdHandler,
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler,
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler,
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler,
  postApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler,
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsHandler,
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionHandler,
} from '../routes'

export const applicationsHandler = new Hono()
  .get(
    '/applications',
    getApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications',
    postApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles',
    getApplicationsApplicationIdConfigurationprofilesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/applications/:ApplicationId/configurationprofiles',
    postApplicationsApplicationIdConfigurationprofilesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId/environments',
    getApplicationsApplicationIdEnvironmentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:ApplicationId/environments',
    postApplicationsApplicationIdEnvironmentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions#Content-Type',
    postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentTypeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId',
    getApplicationsApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/applications/:ApplicationId',
    deleteApplicationsApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/applications/:ApplicationId',
    patchApplicationsApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId',
    patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    getApplicationsApplicationIdEnvironmentsEnvironmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    deleteApplicationsApplicationIdEnvironmentsEnvironmentIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/applications/:ApplicationId/environments/:EnvironmentId',
    patchApplicationsApplicationIdEnvironmentsEnvironmentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions/:VersionNumber',
    deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:Application/environments/:Environment/configurations/:Configuration#client_id',
    getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments/:DeploymentNumber',
    deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumberHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/applications/:ApplicationId/environments/:EnvironmentId/deployments',
    postApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/hostedconfigurationversions',
    getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/applications/:ApplicationId/configurationprofiles/:ConfigurationProfileId/validators#configuration_version',
    postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
