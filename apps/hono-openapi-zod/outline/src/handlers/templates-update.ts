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

export const templatesUpdateHandler = new Hono().post(
  '/templates.update',
  describeRoute({
    tags: ['Templates'],
    summary: 'Update a template',
    description: 'Update an existing template by its unique identifier.',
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
    operationId: 'templatesUpdate',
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
      title: z.string().meta({ description: 'The title of the template.' }).exactOptional(),
      data: z
        .object({})
        .meta({ description: 'The body of the template as a Prosemirror document.' })
        .exactOptional(),
      icon: z
        .string()
        .nullable()
        .meta({ description: 'An emoji to use as the template icon.' })
        .exactOptional(),
      color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .nullable()
        .meta({ description: 'The color of the template icon in hex format.' })
        .exactOptional(),
      fullWidth: z
        .boolean()
        .meta({ description: 'Whether the template should be displayed full width.' })
        .exactOptional(),
      collectionId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
        })
        .exactOptional(),
      publish: z
        .boolean()
        .meta({
          description:
            'Set to true to publish a draft template so it becomes available to other members.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
