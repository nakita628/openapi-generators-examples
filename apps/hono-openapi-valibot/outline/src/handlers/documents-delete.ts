import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsDeleteHandler = new Hono().post(
  '/documents.delete',
  describeRoute({
    tags: ['Documents'],
    summary: 'Delete a document',
    description:
      'Deleting a document moves it to the trash. If not restored within 30 days it is permanently deleted.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsDelete',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      permanent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description(
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
