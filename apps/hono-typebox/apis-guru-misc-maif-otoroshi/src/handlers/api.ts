import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'json',
      Type.Union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auths/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/auths/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Union([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/auths/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/auths/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/certificates', (c) => { throw new Error('Not implemented') })
  .post('/api/certificates', tbValidator('json', CertificateSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/certificates/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/certificates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CertificateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/certificates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/certificates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client-validators', (c) => { throw new Error('Not implemented') })
  .post('/api/client-validators', tbValidator('json', ValidationAuthoritySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/client-validators/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/client-validators/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ValidationAuthoritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/client-validators/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/client-validators/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/data-exporter-configs', (c) => { throw new Error('Not implemented') })
  .post('/api/data-exporter-configs', tbValidator('json', DataExporterConfigSchema), (c) => { throw new Error('Not implemented') })
  .put('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .post('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .delete('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .patch('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/data-exporter-configs/_template',
    tbValidator('query', Type.Object({ type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    tbValidator('param', Type.Object({ dataExporterConfigId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    tbValidator('param', Type.Object({ dataExporterConfigId: Type.String() })),
    tbValidator('json', DataExporterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    tbValidator('param', Type.Object({ dataExporterConfigId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    tbValidator('param', Type.Object({ dataExporterConfigId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/globalconfig', (c) => { throw new Error('Not implemented') })
  .put('/api/globalconfig', tbValidator('json', GlobalConfigSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/globalconfig', tbValidator('json', PatchSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/groups', (c) => { throw new Error('Not implemented') })
  .post('/api/groups', tbValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/groups/:groupId/apikeys',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/groups/:groupId/apikeys',
    tbValidator('param', Type.Object({ groupId: Type.String() })),
    tbValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    tbValidator('param', Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    tbValidator('param', Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    tbValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    tbValidator('param', Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    tbValidator('param', Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    tbValidator('param', Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    tbValidator('param', Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId',
    tbValidator('param', Type.Object({ serviceGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:serviceGroupId',
    tbValidator('param', Type.Object({ serviceGroupId: Type.String() })),
    tbValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:serviceGroupId',
    tbValidator('param', Type.Object({ serviceGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:serviceGroupId',
    tbValidator('param', Type.Object({ serviceGroupId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    tbValidator('param', Type.Object({ serviceGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/import', tbValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/live', (c) => { throw new Error('Not implemented') })
  .get('/api/live/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/api/otoroshi.json', (c) => { throw new Error('Not implemented') })
  .post('/api/otoroshi.json', tbValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts', (c) => { throw new Error('Not implemented') })
  .post('/api/scripts', tbValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/scripts/_compile', tbValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    tbValidator('json', ScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/scripts/:scriptId',
    tbValidator('param', Type.Object({ scriptId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/services', (c) => { throw new Error('Not implemented') })
  .post('/api/services', tbValidator('json', ServiceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/apikeys',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    tbValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    tbValidator('param', Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/targets',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/targets',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/targets',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/targets',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/template',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/template',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/template',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/template',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/snowmonkey/_start', (c) => { throw new Error('Not implemented') })
  .post('/api/snowmonkey/_stop', (c) => { throw new Error('Not implemented') })
  .get('/api/snowmonkey/config', (c) => { throw new Error('Not implemented') })
  .put('/api/snowmonkey/config', tbValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .patch('/api/snowmonkey/config', tbValidator('json', GroupSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/snowmonkey/outages', (c) => { throw new Error('Not implemented') })
  .delete('/api/snowmonkey/outages', (c) => { throw new Error('Not implemented') })
  .get('/api/verifiers', (c) => { throw new Error('Not implemented') })
  .post('/api/verifiers', tbValidator('json', GlobalJwtVerifierSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/verifiers/:verifierId',
    tbValidator('param', Type.Object({ verifierId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/verifiers/:verifierId',
    tbValidator('param', Type.Object({ verifierId: Type.String() })),
    tbValidator('json', GlobalJwtVerifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/verifiers/:verifierId',
    tbValidator('param', Type.Object({ verifierId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/verifiers/:verifierId',
    tbValidator('param', Type.Object({ verifierId: Type.String() })),
    tbValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
