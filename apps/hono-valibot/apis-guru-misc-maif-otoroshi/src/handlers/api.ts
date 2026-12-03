import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auths/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/auths/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/auths/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/auths/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/certificates', (c) => { throw new Error('Not implemented') })
  .post('/api/certificates', sValidator('json', CertificateSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/certificates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/certificates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CertificateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/certificates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/certificates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client-validators', (c) => { throw new Error('Not implemented') })
  .post('/api/client-validators', sValidator('json', ValidationAuthoritySchema), (c) => { throw new Error('Not implemented') })
  .get('/api/client-validators/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/client-validators/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ValidationAuthoritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/client-validators/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/client-validators/:id',
    sValidator('param', v.object({ id: v.string() })),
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
    sValidator('query', v.partial(v.object({ type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', v.object({ dataExporterConfigId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', v.object({ dataExporterConfigId: v.string() })),
    sValidator('json', DataExporterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', v.object({ dataExporterConfigId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', v.object({ dataExporterConfigId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/globalconfig', (c) => { throw new Error('Not implemented') })
  .put('/api/globalconfig', sValidator('json', GlobalConfigSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/globalconfig', sValidator('json', PatchSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/groups', (c) => { throw new Error('Not implemented') })
  .post('/api/groups', sValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/groups/:groupId/apikeys',
    sValidator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/groups/:groupId/apikeys',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', v.object({ groupId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', v.object({ groupId: v.string(), clientId: v.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', v.object({ groupId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', v.object({ groupId: v.string(), clientId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator('param', v.object({ groupId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator('param', v.object({ groupId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId',
    sValidator('param', v.object({ serviceGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:serviceGroupId',
    sValidator('param', v.object({ serviceGroupId: v.string() })),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:serviceGroupId',
    sValidator('param', v.object({ serviceGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:serviceGroupId',
    sValidator('param', v.object({ serviceGroupId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    sValidator('param', v.object({ serviceGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/import', sValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/live', (c) => { throw new Error('Not implemented') })
  .get('/api/live/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/otoroshi.json', (c) => { throw new Error('Not implemented') })
  .post('/api/otoroshi.json', sValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts', (c) => { throw new Error('Not implemented') })
  .post('/api/scripts', sValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/scripts/_compile', sValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts/:scriptId', sValidator('param', v.object({ scriptId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/scripts/:scriptId',
    sValidator('param', v.object({ scriptId: v.string() })),
    sValidator('json', ScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scripts/:scriptId',
    sValidator('param', v.object({ scriptId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/scripts/:scriptId',
    sValidator('param', v.object({ scriptId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/services', (c) => { throw new Error('Not implemented') })
  .post('/api/services', sValidator('json', ServiceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/apikeys',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator('param', v.object({ serviceId: v.string(), clientId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/targets',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/targets',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/targets',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/targets',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/template',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/template',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/template',
    sValidator('param', v.object({ serviceId: v.string() })),
    sValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/template',
    sValidator('param', v.object({ serviceId: v.string() })),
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
  .get(
    '/api/verifiers/:verifierId',
    sValidator('param', v.object({ verifierId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/verifiers/:verifierId',
    sValidator('param', v.object({ verifierId: v.string() })),
    sValidator('json', GlobalJwtVerifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/verifiers/:verifierId',
    sValidator('param', v.object({ verifierId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/verifiers/:verifierId',
    sValidator('param', v.object({ verifierId: v.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
