import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PolicySchema,
  PinSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  describeRoute({
    tags: ['Pins'],
    summary: 'Pin a document',
    description:
      'Pin a document to the top of a collection or to the home screen. Pinned documents are visible to all members of the workspace. Provide a `collectionId` to pin within a collection, or omit it to pin to the home screen.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })),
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
    operationId: 'pinsCreate',
  }),
  validator(
    'json',
    v.object({
      documentId: v.pipe(
        v.string(),
        v.description(
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          ),
        ),
      ),
      index: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional fractional index to control the position of the pin.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
