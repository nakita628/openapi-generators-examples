import { Elysia } from 'elysia'
import {
  ActionFormOnChangeRequestSchema,
  ForbiddenResponseSchema,
  FormMetadataResponseSchema,
  FormOnChangeBaseRequestSchema,
  FormOnChangeFormSubmissionRequestSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  RootUIComponentRequestSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { ActionOnChangeCallbackPathPlaceholderModel } from './model'

export const actionOnChangeCallbackPathPlaceholder = new Elysia()
  .model({
    ActionFormOnChangeRequest: ActionFormOnChangeRequestSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    FormMetadataResponse: FormMetadataResponseSchema,
    FormOnChangeBaseRequest: FormOnChangeBaseRequestSchema,
    FormOnChangeFormSubmissionRequest: FormOnChangeFormSubmissionRequestSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    RootUIComponentRequest: RootUIComponentRequestSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .post('/action.on_change_callback_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActionFormOnChangeRequest',
    response: {
      200: 'FormMetadataResponse',
      400: 'FormMetadataResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Rule actions'],
      summary: 'On action change callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within an action form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png" alt="App components rule on change request flow"/>\n</a>',
      operationId: 'onActionFormChange',
    },
  })
