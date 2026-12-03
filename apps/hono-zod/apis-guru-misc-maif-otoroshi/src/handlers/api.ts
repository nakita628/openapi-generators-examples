import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.xor([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/auths/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/auths/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.xor([
        LdapAuthModuleConfigSchema,
        InMemoryAuthModuleConfigSchema,
        GenericOauth2ModuleConfigSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/auths/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/auths/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/certificates', (c) => { throw new Error('Not implemented') })
  .post('/api/certificates', sValidator('json', CertificateSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/certificates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/certificates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CertificateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/certificates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/certificates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client-validators', (c) => { throw new Error('Not implemented') })
  .post('/api/client-validators', sValidator('json', ValidationAuthoritySchema), (c) => { throw new Error('Not implemented') })
  .get('/api/client-validators/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/client-validators/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ValidationAuthoritySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/client-validators/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/client-validators/:id',
    sValidator('param', z.object({ id: z.string() })),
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
    sValidator('query', z.object({ type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', z.object({ dataExporterConfigId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', z.object({ dataExporterConfigId: z.string() })),
    sValidator('json', DataExporterConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', z.object({ dataExporterConfigId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator('param', z.object({ dataExporterConfigId: z.string() })),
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
    sValidator('param', z.object({ groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/groups/:groupId/apikeys',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', z.object({ groupId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', z.object({ groupId: z.string(), clientId: z.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', z.object({ groupId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator('param', z.object({ groupId: z.string(), clientId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator('param', z.object({ groupId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator('param', z.object({ groupId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId',
    sValidator('param', z.object({ serviceGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:serviceGroupId',
    sValidator('param', z.object({ serviceGroupId: z.string() })),
    sValidator('json', GroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:serviceGroupId',
    sValidator('param', z.object({ serviceGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:serviceGroupId',
    sValidator('param', z.object({ serviceGroupId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    sValidator('param', z.object({ serviceGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/import', sValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/live', (c) => { throw new Error('Not implemented') })
  .get('/api/live/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/otoroshi.json', (c) => { throw new Error('Not implemented') })
  .post('/api/otoroshi.json', sValidator('json', ImportExportSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts', (c) => { throw new Error('Not implemented') })
  .post('/api/scripts', sValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/scripts/_compile', sValidator('json', ScriptSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/scripts/:scriptId', sValidator('param', z.object({ scriptId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/scripts/:scriptId',
    sValidator('param', z.object({ scriptId: z.string() })),
    sValidator('json', ScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scripts/:scriptId',
    sValidator('param', z.object({ scriptId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/scripts/:scriptId',
    sValidator('param', z.object({ scriptId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/services', (c) => { throw new Error('Not implemented') })
  .post('/api/services', sValidator('json', ServiceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', ServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/apikeys',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator('param', z.object({ serviceId: z.string(), clientId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/targets',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/targets',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', TargetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/targets',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/targets',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/template',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/template',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/template',
    sValidator('param', z.object({ serviceId: z.string() })),
    sValidator('json', ErrorTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/template',
    sValidator('param', z.object({ serviceId: z.string() })),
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
    sValidator('param', z.object({ verifierId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/verifiers/:verifierId',
    sValidator('param', z.object({ verifierId: z.string() })),
    sValidator('json', GlobalJwtVerifierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/verifiers/:verifierId',
    sValidator('param', z.object({ verifierId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/verifiers/:verifierId',
    sValidator('param', z.object({ verifierId: z.string() })),
    sValidator('json', PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
