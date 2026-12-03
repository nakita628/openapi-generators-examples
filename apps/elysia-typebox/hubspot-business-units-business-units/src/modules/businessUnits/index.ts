import { Elysia, t } from 'elysia'
import {
  CollectionResponsePublicBusinessUnitNoPagingSchema,
  PublicBusinessUnitSchema,
  PublicBusinessUnitLogoMetadataSchema,
} from '../../components/schemas'
import { BusinessUnitsModel } from './model'

export const businessUnits = new Elysia()
  .model({
    CollectionResponsePublicBusinessUnitNoPaging:
      CollectionResponsePublicBusinessUnitNoPagingSchema,
    PublicBusinessUnit: PublicBusinessUnitSchema,
    PublicBusinessUnitLogoMetadata: PublicBusinessUnitLogoMetadataSchema,
  })
  .get('/business-units/public/2026-09/business-units/user/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BusinessUnitsModel.getBusinessUnitsPublic202609BusinessUnitsUserUserIdGetByUserIDParams,
    query: BusinessUnitsModel.getBusinessUnitsPublic202609BusinessUnitsUserUserIdGetByUserIDQuery,
    response: { 200: 'CollectionResponsePublicBusinessUnitNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve brands by associated user',
      description: 'Retrieve the brands that a specific user can access.',
      operationId: 'get-/business-units/public/2026-09/business-units/user/{userId}_getByUserID',
      security: [{ oauth2: ['business_units_view.read'] }],
    },
  })
