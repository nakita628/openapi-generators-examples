import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PolicySchema,
  TemplateSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesInfoHandler = new Hono().post(
  '/templates.info',
  describeRoute({
    tags: ['Templates'],
    summary: 'Retrieve a template',
    description: 'Retrieve a template by its unique identifier.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: TemplateSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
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
    operationId: 'templatesInfo',
  }),
  validator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
