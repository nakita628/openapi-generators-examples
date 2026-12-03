import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PaginationSchema,
  DocumentSchema,
  StarSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsListHandler = new Hono().post(
  '/stars.list',
  describeRoute({
    tags: ['Stars'],
    summary: 'List all stars',
    description:
      'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      stars: Schema.optionalKey(Schema.Array(StarSchema)),
                      documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
                    }),
                  ),
                  pagination: Schema.optionalKey(PaginationSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'starsList',
  }),
  validator('json', Schema.toStandardSchemaV1(PaginationSchema)),
  (c) => { throw new Error('Not implemented') },
)
