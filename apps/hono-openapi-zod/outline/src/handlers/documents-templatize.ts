import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PolicySchema,
  TemplateSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  describeRoute({
    tags: ['Documents'],
    summary: 'Create a template from a document',
    description:
      'This method allows you to create a new template using an existing document as the basis',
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
      '429': RateLimitedResponse,
    },
    operationId: 'documentsTemplatize',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({ description: 'Identifier for the collection where the template should be created' })
        .exactOptional(),
      publish: z.boolean().meta({ description: 'Whether the new template should be published' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
