import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  FormMetadataResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const formMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/form_metadata_url_path_placeholder',
  describeRoute({
    summary: 'Get form metadata',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a form. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/65a45303b5fb79a69a322593627e3b9521c68ba1/ac-form-metadata.png" alt="App components form metadata request flow"/>\n</a>',
    tags: ['Modal forms'],
    operationId: 'getFormMetadata',
    responses: {
      '200': {
        description: 'Successfully retrieved the metadata for a single form.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FormMetadataResponseSchema)),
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
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        workspace: Schema.String,
        task: Schema.String,
        user: Schema.String,
        expires_at: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
