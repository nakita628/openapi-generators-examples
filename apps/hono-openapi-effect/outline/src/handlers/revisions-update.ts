import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RevisionSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  describeRoute({
    tags: ['Revisions'],
    summary: 'Update a revision',
    description:
      'Update the details of a revision. Currently only the name of the revision can be changed, which is used to label significant versions of a document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: Schema.optionalKey(RevisionSchema) }),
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
    operationId: 'revisionsUpdate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the revision.',
        }),
        name: Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({
          description: 'The name of the revision, or `null` to remove an existing name.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
