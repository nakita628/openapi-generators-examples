import { Elysia } from 'elysia'
import {
  AttachResourceRequestSchema,
  AttachedResourceResponseSchema,
  BadRequestResponseSchema,
  ForbiddenResponseSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  RootUIComponentRequestSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { ResourceAttachUrlPathPlaceholderModel } from './model'

export const resourceAttachUrlPathPlaceholder = new Elysia()
  .model({
    AttachResourceRequest: AttachResourceRequestSchema,
    AttachedResourceResponse: AttachedResourceResponseSchema,
    BadRequestResponse: BadRequestResponseSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    RootUIComponentRequest: RootUIComponentRequestSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .post('/resource_attach_url_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AttachResourceRequest',
    response: {
      200: 'AttachedResourceResponse',
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Lookups'],
      summary: 'Attach resource',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen the user attaches a resource URL to a task, Asana will make a signed request to the specified `resource_attach_url` in the app configuration. Information about the attached resource should be included in the response.',
      operationId: 'attachResource',
    },
  })
