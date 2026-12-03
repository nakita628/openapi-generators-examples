import { Elysia, t } from 'elysia'
import {
  ApplicationSchema,
  DeploymentSchema,
  FlavorSchema,
  InstanceSchema,
  MapSchema,
  VariantSchema,
  VhostSchema,
  WannabeAddonBillingSchema,
} from '../../components/schemas'
import { VendorModel } from './model'

export const vendor = new Elysia()
  .model({
    Application: ApplicationSchema,
    Deployment: DeploymentSchema,
    Flavor: FlavorSchema,
    Instance: InstanceSchema,
    Map: MapSchema,
    Variant: VariantSchema,
    Vhost: VhostSchema,
    WannabeAddonBilling: WannabeAddonBillingSchema,
  })
  .post('/vendor/addons', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all', 'addons', 'vendor'], operationId: 'postVendorAddons' },
  })
  .get('/vendor/apps/:addonId/logscollector', ({ params }) => { throw new Error('Not implemented') }, {
    params: VendorModel.getVendorAppsByAddonIdLogscollectorParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'vendor'], operationId: 'getVendorAppsByAddonIdLogscollector' },
  })
  .get('/vendor/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: VendorModel.getVendorAppsQuery,
    response: { 200: VendorModel.getVendorAppsResponse200 },
    detail: { tags: ['all', 'vendor'], operationId: 'getVendorApps' },
  })
  .get('/vendor/apps/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VendorModel.getVendorAppsAddonIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'vendor'], operationId: 'getVendorAppsAddonId' },
  })
  .put('/vendor/apps/:addonId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VendorModel.putVendorAppsAddonIdParams,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'vendor'], operationId: 'putVendorAppsAddonId' },
  })
  .post('/vendor/apps/:addonId/consumptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VendorModel.postVendorBillingOwnerIdParams,
    body: 'WannabeAddonBilling',
    response: { 200: t.Void() },
    detail: { tags: ['all', 'vendor'], operationId: 'postVendorBillingOwnerId' },
  })
  .put('/vendor/apps/:addonId/migration_callback', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VendorModel.putVendorAppsByAddonIdMigration_callbackParams,
    query: VendorModel.putVendorAppsByAddonIdMigration_callbackQuery,
    response: { 200: t.Void() },
    detail: { tags: ['all', 'vendor'], operationId: 'putVendorAppsByAddonIdMigration_callback' },
  })
