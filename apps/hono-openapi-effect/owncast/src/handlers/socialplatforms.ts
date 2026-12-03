import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { SocialHandleSchema, _500Response } from '../components'

export const socialplatformsHandler = new Hono().get(
  '/socialplatforms',
  describeRoute({
    summary: 'Get all social platforms',
    operationId: 'GetAllSocialPlatforms',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'The list of social platforms',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Record(Schema.String, SocialHandleSchema)),
            ),
          },
        },
      },
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
