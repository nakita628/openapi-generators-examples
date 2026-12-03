import { Elysia } from 'elysia'
import {
  AttachedResourceResponseSchema,
  ForbiddenResponseSchema,
  FormMetadataResponseSchema,
  FormOnChangeFormSubmissionRequestSchema,
  FormSubmissionRequestSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  OnSubmitCallbackRequestSchema,
  RootUIComponentRequestSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { OnSubmitCallbackPathPlaceholderModel } from './model'

export const onSubmitCallbackPathPlaceholder = new Elysia()
  .model({
    AttachedResourceResponse: AttachedResourceResponseSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    FormMetadataResponse: FormMetadataResponseSchema,
    FormOnChangeFormSubmissionRequest: FormOnChangeFormSubmissionRequestSchema,
    FormSubmissionRequest: FormSubmissionRequestSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    OnSubmitCallbackRequest: OnSubmitCallbackRequestSchema,
    RootUIComponentRequest: RootUIComponentRequestSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .post('/on_submit_callback_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OnSubmitCallbackRequest',
    response: {
      200: 'AttachedResourceResponse',
      400: 'FormMetadataResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Modal forms'],
      summary: 'On submit callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a form is submitted. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png" alt="App components form on submit request flow"/>\n</a>',
      operationId: 'onFormSubmit',
    },
  })
