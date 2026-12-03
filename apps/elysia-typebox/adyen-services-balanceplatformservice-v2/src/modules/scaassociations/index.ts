import { Elysia, t } from 'elysia'
import {
  ApproveAssociationRequestSchema,
  ApproveAssociationResponseSchema,
  AssociationSchema,
  AssociationListingSchema,
  AssociationStatusSchema,
  DefaultErrorResponseEntitySchema,
  HrefSchema,
  InvalidFieldSchema,
  LinkSchema,
  ListAssociationsResponseSchema,
  RemoveAssociationRequestSchema,
  ScaDeviceTypeSchema,
  ScaEntityTypeSchema,
} from '../../components/schemas'
import { ScaassociationsModel } from './model'

export const scaassociations = new Elysia()
  .model({
    ApproveAssociationRequest: ApproveAssociationRequestSchema,
    ApproveAssociationResponse: ApproveAssociationResponseSchema,
    Association: AssociationSchema,
    AssociationListing: AssociationListingSchema,
    AssociationStatus: AssociationStatusSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    Href: HrefSchema,
    InvalidField: InvalidFieldSchema,
    Link: LinkSchema,
    ListAssociationsResponse: ListAssociationsResponseSchema,
    RemoveAssociationRequest: RemoveAssociationRequestSchema,
    ScaDeviceType: ScaDeviceTypeSchema,
    ScaEntityType: ScaEntityTypeSchema,
  })
  .get('/scaAssociations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScaassociationsModel.getScaAssociationsQuery,
    response: {
      200: 'ListAssociationsResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA association management'],
      summary: 'Get a list of devices associated with an entity',
      description: 'Returns a paginated list of the SCA devices associated with a specific entity.',
      operationId: 'get-scaAssociations',
    },
  })
  .delete('/scaAssociations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ScaassociationsModel.deleteScaAssociationsHeaders,
    body: 'RemoveAssociationRequest',
    response: {
      204: t.Void(),
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA association management'],
      summary: 'Delete association to devices',
      description: 'Deletes one or more SCA associations for a device.',
      operationId: 'delete-scaAssociations',
    },
  })
  .patch('/scaAssociations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ScaassociationsModel.patchScaAssociationsHeaders,
    body: 'ApproveAssociationRequest',
    response: {
      200: 'ApproveAssociationResponse',
      401: 'DefaultErrorResponseEntity',
      403: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['SCA association management'],
      summary: 'Approve a pending approval association',
      description: 'Approves a previously created association that is in a pending state.',
      operationId: 'patch-scaAssociations',
    },
  })
