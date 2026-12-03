import { Hono } from 'hono'
import {
  postProvisioningTemplatesTemplateNameProvisioningClaimHandler,
  getProvisioningTemplatesHandler,
  postProvisioningTemplatesHandler,
  getProvisioningTemplatesTemplateNameVersionsHandler,
  postProvisioningTemplatesTemplateNameVersionsHandler,
  getProvisioningTemplatesTemplateNameHandler,
  deleteProvisioningTemplatesTemplateNameHandler,
  patchProvisioningTemplatesTemplateNameHandler,
  getProvisioningTemplatesTemplateNameVersionsVersionIdHandler,
  deleteProvisioningTemplatesTemplateNameVersionsVersionIdHandler,
} from '../routes'

export const provisioningTemplatesHandler = new Hono()
  .post(
    '/provisioning-templates/:templateName/provisioning-claim',
    postProvisioningTemplatesTemplateNameProvisioningClaimHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/provisioning-templates',
    getProvisioningTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/provisioning-templates',
    postProvisioningTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/provisioning-templates/:templateName/versions',
    getProvisioningTemplatesTemplateNameVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/provisioning-templates/:templateName/versions',
    postProvisioningTemplatesTemplateNameVersionsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/provisioning-templates/:templateName',
    getProvisioningTemplatesTemplateNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/provisioning-templates/:templateName',
    deleteProvisioningTemplatesTemplateNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/provisioning-templates/:templateName',
    patchProvisioningTemplatesTemplateNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/provisioning-templates/:templateName/versions/:versionId',
    getProvisioningTemplatesTemplateNameVersionsVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/provisioning-templates/:templateName/versions/:versionId',
    deleteProvisioningTemplatesTemplateNameVersionsVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
