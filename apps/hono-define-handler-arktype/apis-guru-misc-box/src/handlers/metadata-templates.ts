import { Hono } from 'hono'
import {
  getMetadataTemplatesHandler,
  getMetadataTemplatesEnterpriseHandler,
  getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler,
  deleteMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddHandler,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaDeleteHandler,
  putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateHandler,
  getMetadataTemplatesGlobalHandler,
  postMetadataTemplatesSchemaHandler,
  postMetadataTemplatesSchemaClassificationsHandler,
  getMetadataTemplatesScopeTemplateKeySchemaHandler,
  putMetadataTemplatesScopeTemplateKeySchemaHandler,
  deleteMetadataTemplatesScopeTemplateKeySchemaHandler,
  getMetadataTemplatesTemplateIdHandler,
} from '../routes'

export const metadataTemplatesHandler = new Hono()
  .get(
    '/metadata_templates',
    getMetadataTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_templates/enterprise',
    getMetadataTemplatesEnterpriseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
    getMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema',
    deleteMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaHandler(
      async (c) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#add',
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaAddHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#delete',
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaDeleteHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/metadata_templates/enterprise/securityClassification-6VMVochwUWo/schema#update',
    putMetadataTemplatesEnterpriseSecurityClassification6VMVochwUWoSchemaUpdateHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/metadata_templates/global',
    getMetadataTemplatesGlobalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_templates/schema',
    postMetadataTemplatesSchemaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/metadata_templates/schema#classifications',
    postMetadataTemplatesSchemaClassificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_templates/:scope/:template_key/schema',
    getMetadataTemplatesScopeTemplateKeySchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/metadata_templates/:scope/:template_key/schema',
    putMetadataTemplatesScopeTemplateKeySchemaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metadata_templates/:scope/:template_key/schema',
    deleteMetadataTemplatesScopeTemplateKeySchemaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metadata_templates/:template_id',
    getMetadataTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
