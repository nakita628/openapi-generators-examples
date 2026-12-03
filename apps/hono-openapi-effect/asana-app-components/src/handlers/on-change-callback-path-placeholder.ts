import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  FormMetadataResponseSchema,
  FormOnChangeRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const onChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/on_change_callback_path_placeholder',
  describeRoute({
    summary: 'On change callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within a form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png" alt="App components form on change request flow"/>\n</a>',
    tags: ['Modal forms'],
    operationId: 'onFormChange',
    responses: {
      '200': {
        description: 'Successfully returned the new state of the form.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FormMetadataResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Something was wrong with the form data.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FormMetadataResponseSchema)),
          },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(FormOnChangeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
