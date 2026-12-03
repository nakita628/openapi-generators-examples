import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutInboundDmarcSettings'",
    }),
  ),
  validator('json', PutInboundDmarcSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
