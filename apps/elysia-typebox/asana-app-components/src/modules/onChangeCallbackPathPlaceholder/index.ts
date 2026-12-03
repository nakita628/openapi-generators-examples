import { Elysia } from 'elysia'
import {
  ForbiddenResponseSchema,
  FormMetadataResponseSchema,
  FormOnChangeBaseRequestSchema,
  FormOnChangeFormSubmissionRequestSchema,
  FormOnChangeRequestSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  RootUIComponentRequestSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { OnChangeCallbackPathPlaceholderModel } from './model'

export const onChangeCallbackPathPlaceholder = new Elysia()
  .model({
    ForbiddenResponse: ForbiddenResponseSchema,
    FormMetadataResponse: FormMetadataResponseSchema,
    FormOnChangeBaseRequest: FormOnChangeBaseRequestSchema,
    FormOnChangeFormSubmissionRequest: FormOnChangeFormSubmissionRequestSchema,
    FormOnChangeRequest: FormOnChangeRequestSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    RootUIComponentRequest: RootUIComponentRequestSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .post('/on_change_callback_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FormOnChangeRequest',
    response: {
      200: 'FormMetadataResponse',
      400: 'FormMetadataResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Modal forms'],
      summary: 'On change callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within a form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b013ab17e2c82e44ede3bc8f1cdfcf48b79fa6d/ac-form-on-change.png" alt="App components form on change request flow"/>\n</a>',
      operationId: 'onFormChange',
    },
  })
