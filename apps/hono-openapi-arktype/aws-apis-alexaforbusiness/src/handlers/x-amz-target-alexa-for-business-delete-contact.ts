import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteContactResponseSchema,
  DeleteContactRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteContactHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteContact',
  describeRoute({
    operationId: 'DeleteContact',
    description: 'Deletes a contact by the contact ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteContactResponseSchema) } },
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
      'x-amz-target': "'AlexaForBusiness.DeleteContact'",
    }),
  ),
  validator('json', DeleteContactRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
