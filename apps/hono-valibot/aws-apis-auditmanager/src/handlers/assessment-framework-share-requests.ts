import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const assessmentFrameworkShareRequestsHandler = new Hono()
  .delete(
    '/assessmentFrameworkShareRequests/:requestId#requestType',
    sValidator(
      'param',
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator('query', v.object({ requestType: v.picklist(['SENT', 'RECEIVED']) })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assessmentFrameworkShareRequests/:requestId',
    sValidator(
      'param',
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        requestType: v.pipe(
          v.picklist(['SENT', 'RECEIVED']),
          v.description(
            'Specifies whether the share request is a sent request or a received request.',
          ),
        ),
        action: v.pipe(
          v.picklist(['ACCEPT', 'DECLINE', 'REVOKE']),
          v.description('Specifies the update action for the share request.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
