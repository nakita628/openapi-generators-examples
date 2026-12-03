import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonDMSv20160101.DeleteCertificate'),
    }),
  ),
  validator('json', DeleteCertificateMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
