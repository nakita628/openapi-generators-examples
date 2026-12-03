import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AttachResourceRequestSchema,
  AttachedResourceResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const resourceAttachUrlPathPlaceholderHandler = new Hono().post(
  '/resource_attach_url_path_placeholder',
  describeRoute({
    summary: 'Attach resource',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen the user attaches a resource URL to a task, Asana will make a signed request to the specified `resource_attach_url` in the app configuration. Information about the attached resource should be included in the response.',
    tags: ['Lookups'],
    operationId: 'attachResource',
    responses: {
      '200': {
        description: 'Successfully attached the resource to the given object.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AttachedResourceResponseSchema)),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(AttachResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
