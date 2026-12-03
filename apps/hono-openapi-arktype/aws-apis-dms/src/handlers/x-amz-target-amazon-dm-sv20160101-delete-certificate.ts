import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundFaultSchema,
  InvalidResourceStateFaultSchema,
  DeleteCertificateResponseSchema,
  DeleteCertificateMessageSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101DeleteCertificateHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
  describeRoute({
    operationId: 'DeleteCertificate',
    description: 'Deletes the specified certificate. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteCertificateResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '481': {
        description: 'InvalidResourceStateFault',
        content: { 'application/json': { schema: resolver(InvalidResourceStateFaultSchema) } },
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
      'x-amz-target': "'AmazonDMSv20160101.DeleteCertificate'",
    }),
  ),
  validator('json', DeleteCertificateMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
