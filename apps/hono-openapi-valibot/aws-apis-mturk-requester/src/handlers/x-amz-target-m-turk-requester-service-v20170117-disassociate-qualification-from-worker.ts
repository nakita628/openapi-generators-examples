import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  DisassociateQualificationFromWorkerResponseSchema,
  DisassociateQualificationFromWorkerRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117DisassociateQualificationFromWorkerHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
    describeRoute({
      operationId: 'DisassociateQualificationFromWorker',
      description:
        '<p> The <code>DisassociateQualificationFromWorker</code> revokes a previously granted Qualification from a user. </p> <p> You can provide a text message explaining why the Qualification was revoked. The user who had the Qualification can see this message. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DisassociateQualificationFromWorkerResponseSchema),
            },
          },
        },
        '480': {
          description: 'ServiceFault',
          content: { 'application/json': { schema: resolver(ServiceFaultSchema) } },
        },
        '481': {
          description: 'RequestError',
          content: { 'application/json': { schema: resolver(RequestErrorSchema) } },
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
        'x-amz-target': v.literal(
          'MTurkRequesterServiceV20170117.DisassociateQualificationFromWorker',
        ),
      }),
    ),
    validator('json', DisassociateQualificationFromWorkerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
