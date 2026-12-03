import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  describeRoute({
    tags: ['Documents'],
    summary: 'Retrieve a document',
    description:
      'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(DocumentSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsInfo',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        ),
        shareId: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
