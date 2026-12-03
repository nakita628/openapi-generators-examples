import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeInboundDmarcSettingsRequestSchema,
  DescribeInboundDmarcSettingsResponseSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDescribeinbounddmarcsettingsModel } from './model'

export const xAmzTargetWorkmailserviceDescribeinbounddmarcsettings = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeInboundDmarcSettingsRequest: DescribeInboundDmarcSettingsRequestSchema,
    DescribeInboundDmarcSettingsResponse: DescribeInboundDmarcSettingsResponseSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetWorkmailserviceDescribeinbounddmarcsettingsModel.DescribeInboundDmarcSettingsHeaders,
    body: 'DescribeInboundDmarcSettingsRequest',
    response: {
      200: 'DescribeInboundDmarcSettingsResponse',
      480: 'OrganizationNotFoundException',
      481: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Lists the settings in a DMARC policy for a specified organization.',
      operationId: 'DescribeInboundDmarcSettings',
    },
  })
