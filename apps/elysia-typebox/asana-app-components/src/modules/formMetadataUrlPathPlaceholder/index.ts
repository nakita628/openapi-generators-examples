import { Elysia } from 'elysia'
import {
  BadRequestResponseSchema,
  ForbiddenResponseSchema,
  FormMetadataResponseSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { FormMetadataUrlPathPlaceholderModel } from './model'

export const formMetadataUrlPathPlaceholder = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    FormMetadataResponse: FormMetadataResponseSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .get('/form_metadata_url_path_placeholder', ({ query }) => { throw new Error('Not implemented') }, {
    query: FormMetadataUrlPathPlaceholderModel.getFormMetadataQuery,
    response: {
      200: 'FormMetadataResponse',
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Modal forms'],
      summary: 'Get form metadata',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a form. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png" alt="App components form metadata request flow"/>\n</a>',
      operationId: 'getFormMetadata',
    },
  })
