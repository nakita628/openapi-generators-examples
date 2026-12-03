import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AlexaForBusiness.ForgetSmartHomeAppliances'",
    }),
  ),
  validator('json', ForgetSmartHomeAppliancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
