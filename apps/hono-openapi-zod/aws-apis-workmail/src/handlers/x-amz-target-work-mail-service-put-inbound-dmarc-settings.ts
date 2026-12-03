import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutInboundDmarcSettingsResponseSchema,
  PutInboundDmarcSettingsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServicePutInboundDmarcSettingsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings',
  describeRoute({
    operationId: 'PutInboundDmarcSettings',
    description: 'Enables or disables a DMARC policy for a given organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutInboundDmarcSettingsResponseSchema) },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkMailService.PutInboundDmarcSettings'),
    }),
  ),
  validator('json', PutInboundDmarcSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
