import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auths/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/auths/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/auths/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/auths/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/certificates', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/certificates',
    sValidator('json', Schema.toStandardSchemaV1(CertificateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/certificates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/certificates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CertificateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/certificates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/certificates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/client-validators', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/client-validators',
    sValidator('json', Schema.toStandardSchemaV1(ValidationAuthoritySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client-validators/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/client-validators/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ValidationAuthoritySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/client-validators/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/client-validators/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/data-exporter-configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/data-exporter-configs',
    sValidator('json', Schema.toStandardSchemaV1(DataExporterConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .post('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .delete('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .patch('/api/data-exporter-configs/_bulk', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/data-exporter-configs/_template',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DataExporterConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dataExporterConfigId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/globalconfig', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/globalconfig',
    sValidator('json', Schema.toStandardSchemaV1(GlobalConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/globalconfig', sValidator('json', Schema.toStandardSchemaV1(PatchSchema)), (c) => { throw new Error('Not implemented') })
  .get('/api/groups', (c) => { throw new Error('Not implemented') })
  .post('/api/groups', sValidator('json', Schema.toStandardSchemaV1(GroupSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/groups/:groupId/apikeys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/groups/:groupId/apikeys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ groupId: Schema.String, clientId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:serviceGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:serviceGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:serviceGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ serviceGroupId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/import', sValidator('json', Schema.toStandardSchemaV1(ImportExportSchema)), (c) => { throw new Error('Not implemented') })
  .get('/api/live', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/live/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/otoroshi.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/otoroshi.json',
    sValidator('json', Schema.toStandardSchemaV1(ImportExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/scripts', (c) => { throw new Error('Not implemented') })
  .post('/api/scripts', sValidator('json', Schema.toStandardSchemaV1(ScriptSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/scripts/_compile',
    sValidator('json', Schema.toStandardSchemaV1(ScriptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ScriptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/scripts/:scriptId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ scriptId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/services', (c) => { throw new Error('Not implemented') })
  .post('/api/services', sValidator('json', Schema.toStandardSchemaV1(ServiceSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/services/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/apikeys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, clientId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/targets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/targets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/targets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/targets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/template',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/template',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ErrorTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/template',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ErrorTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/template',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/snowmonkey/_start', (c) => { throw new Error('Not implemented') })
  .post('/api/snowmonkey/_stop', (c) => { throw new Error('Not implemented') })
  .get('/api/snowmonkey/config', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/snowmonkey/config',
    sValidator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/snowmonkey/config',
    sValidator('json', Schema.toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/snowmonkey/outages', (c) => { throw new Error('Not implemented') })
  .delete('/api/snowmonkey/outages', (c) => { throw new Error('Not implemented') })
  .get('/api/verifiers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/verifiers',
    sValidator('json', Schema.toStandardSchemaV1(GlobalJwtVerifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/verifiers/:verifierId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/verifiers/:verifierId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GlobalJwtVerifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/verifiers/:verifierId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/verifiers/:verifierId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ verifierId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
