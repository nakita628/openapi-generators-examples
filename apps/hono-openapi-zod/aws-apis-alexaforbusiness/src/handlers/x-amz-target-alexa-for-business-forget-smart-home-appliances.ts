import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NotFoundExceptionSchema,
  ForgetSmartHomeAppliancesResponseSchema,
  ForgetSmartHomeAppliancesRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessForgetSmartHomeAppliancesHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.ForgetSmartHomeAppliances',
  describeRoute({
    operationId: 'ForgetSmartHomeAppliances',
    description: 'Forgets smart home appliances associated to a room.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ForgetSmartHomeAppliancesResponseSchema) },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AlexaForBusiness.ForgetSmartHomeAppliances'),
    }),
  ),
  validator('json', ForgetSmartHomeAppliancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
