import { Elysia } from 'elysia'
import {
  BooleanObjectSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutInboundDmarcSettingsRequestSchema,
  PutInboundDmarcSettingsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailservicePutinbounddmarcsettingsModel } from './model'

export const xAmzTargetWorkmailservicePutinbounddmarcsettings = new Elysia()
  .model({
    BooleanObject: BooleanObjectSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    PutInboundDmarcSettingsRequest: PutInboundDmarcSettingsRequestSchema,
    PutInboundDmarcSettingsResponse: PutInboundDmarcSettingsResponseSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailservicePutinbounddmarcsettingsModel.PutInboundDmarcSettingsHeaders,
    body: 'PutInboundDmarcSettingsRequest',
    response: {
      200: 'PutInboundDmarcSettingsResponse',
      480: 'OrganizationNotFoundException',
      481: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Enables or disables a DMARC policy for a given organization.',
      operationId: 'PutInboundDmarcSettings',
    },
  })
