import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  UpdateContactResponseSchema,
  UpdateContactRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateContact',
  describeRoute({
    operationId: 'UpdateContact',
    description: 'Updates the contact details by the contact ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateContactResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': "'AlexaForBusiness.UpdateContact'",
    }),
  ),
  validator('json', UpdateContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
