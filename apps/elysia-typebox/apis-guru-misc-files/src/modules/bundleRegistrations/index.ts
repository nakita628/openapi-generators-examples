import { Elysia, t } from 'elysia'
import { BundleRegistrationEntitySchema } from '../../components/schemas'
import { BundleRegistrationsModel } from './model'

export const bundleRegistrations = new Elysia()
  .model({ BundleRegistrationEntity: BundleRegistrationEntitySchema })
  .get('/bundle_registrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: BundleRegistrationsModel.GetBundleRegistrationsQuery,
    response: {
      200: BundleRegistrationsModel.GetBundleRegistrationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['bundle_registrations'],
      summary: 'List Bundle Registrations',
      description: 'List Bundle Registrations',
      operationId: 'GetBundleRegistrations',
    },
  })
