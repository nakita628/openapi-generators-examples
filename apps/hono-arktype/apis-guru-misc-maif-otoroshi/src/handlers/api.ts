import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApiKeySchema,
  CertificateSchema,
  DataExporterConfigSchema,
  ErrorTemplateSchema,
  GenericOauth2ModuleConfigSchema,
  GlobalConfigSchema,
  GlobalJwtVerifierSchema,
  GroupSchema,
  ImportExportSchema,
  InMemoryAuthModuleConfigSchema,
  LdapAuthModuleConfigSchema,
  PatchSchema,
  ScriptSchema,
  ServiceSchema,
  TargetSchema,
  ValidationAuthoritySchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/apikeys', (c) => { throw new Error('Not implemented') })
  .get('/api/auths', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/auths',
    sValidator(
      'json',
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auths/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/auths/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type(type(LdapAuthModuleConfigSchema).or(InMemoryAuthModuleConfigSchema)).or(
        GenericOauth2ModuleConfigSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/auths/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/auths/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/certificates', (c) => { throw new Error('Not implemented') })
  .post('/api/certificates', sValidator('json', CertificateSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/certificates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/certificates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CertificateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/certificates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/certificates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client-validators', (c) => { throw new Error('Not implemented') })
  .post('/api/client-validators', sValidator('json', ValidationAuthoritySchema), (c) => { throw new Error('Not implemented') })
  .get('/api/client-validators/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/client-validators/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ValidationAuthoritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/client-validators/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/client-validators/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/data-exporter-configs', (c) => { throw new Error('Not implemented') })
  .post('/api/data-exporter-configs', sValidator('json', DataExporterConfigSchema), (c) => { throw new Error('Not implemented') })
  .put('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .post('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .delete('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .patch('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/data-exporter-configs/_template',
    sValidator('query', type({ 'type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', type({ dataExporterConfigId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', type({ dataExporterConfigId: 'string' })),
    sValidator('json', DataExporterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', type({ dataExporterConfigId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', type({ dataExporterConfigId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/globalconfig', (c) => { throw new Error('Not implemented') })
  .put('/api/globalconfig', sValidator('json', GlobalConfigSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/globalconfig', sValidator('json', PatchSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/groups', (c) => { throw new Error('Not implemented') })
  .post('/api/groups', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/groups/:groupId/apikeys', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/groups/:groupId/apikeys',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', type({ groupId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', type({ groupId: 'string', clientId: 'string' })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', type({ groupId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', type({ groupId: 'string', clientId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator('param', type({ groupId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator('param', type({ groupId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId',
    sValidator('param', type({ serviceGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:serviceGroupId',
    sValidator('param', type({ serviceGroupId: 'string' })),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:serviceGroupId',
    sValidator('param', type({ serviceGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:serviceGroupId',
    sValidator('param', type({ serviceGroupId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    sValidator('param', type({ serviceGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/import', sValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/live', (c) => { throw new Error('Not implemented') })
  .get('/api/live/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/otoroshi.json', (c) => { throw new Error('Not implemented') })
  .post('/api/otoroshi.json', sValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts', (c) => { throw new Error('Not implemented') })
  .post('/api/scripts', sValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/scripts/_compile', sValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts/:scriptId', sValidator('param', type({ scriptId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/scripts/:scriptId',
    sValidator('param', type({ scriptId: 'string' })),
    sValidator('json', ScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/scripts/:scriptId', sValidator('param', type({ scriptId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/scripts/:scriptId',
    sValidator('param', type({ scriptId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/services', (c) => { throw new Error('Not implemented') })
  .post('/api/services', sValidator('json', ServiceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/services/:serviceId', sValidator('param', type({ serviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/services/:serviceId',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/services/:serviceId', sValidator('param', type({ serviceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/services/:serviceId',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/apikeys',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator('param', type({ serviceId: 'string', clientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/targets',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/targets',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/targets',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/targets',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/template',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/template',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/template',
    sValidator('param', type({ serviceId: 'string' })),
    sValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/template',
    sValidator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/snowmonkey/_start', (c) => { throw new Error('Not implemented') })
  .post('/api/snowmonkey/_stop', (c) => { throw new Error('Not implemented') })
  .get('/api/snowmonkey/config', (c) => { throw new Error('Not implemented') })
  .put('/api/snowmonkey/config', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/snowmonkey/config', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/snowmonkey/outages', (c) => { throw new Error('Not implemented') })
  .delete('/api/snowmonkey/outages', (c) => { throw new Error('Not implemented') })
  .get('/api/verifiers', (c) => { throw new Error('Not implemented') })
  .post('/api/verifiers', sValidator('json', GlobalJwtVerifierSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/verifiers/:verifierId', sValidator('param', type({ verifierId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/verifiers/:verifierId',
    sValidator('param', type({ verifierId: 'string' })),
    sValidator('json', GlobalJwtVerifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/verifiers/:verifierId',
    sValidator('param', type({ verifierId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/verifiers/:verifierId',
    sValidator('param', type({ verifierId: 'string' })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
