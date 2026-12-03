import { Elysia, t } from 'elysia'
import {
  ActionFormSubmissionRequestSchema,
  ForbiddenResponseSchema,
  FormMetadataResponseSchema,
  FormOnChangeFormSubmissionRequestSchema,
  FormSubmissionRequestSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  RootUIComponentRequestSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { ActionOnSubmitCallbackPathPlaceholderModel } from './model'

export const actionOnSubmitCallbackPathPlaceholder = new Elysia()
  .model({
    ActionFormSubmissionRequest: ActionFormSubmissionRequestSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    FormMetadataResponse: FormMetadataResponseSchema,
    FormOnChangeFormSubmissionRequest: FormOnChangeFormSubmissionRequestSchema,
    FormSubmissionRequest: FormSubmissionRequestSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    RootUIComponentRequest: RootUIComponentRequestSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .post('/action.on_submit_callback_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ActionFormSubmissionRequest',
    response: {
      200: t.Void(),
      400: 'FormMetadataResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Rule actions'],
      summary: 'On action submit callback',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe form is submitted when the user chooses to create their rule. Asana will create the rule action data model object and make a signed request to the `on_submit_callback` specified in the form metadata returned from the fetch/update rule action form endpoints. Information about the created rule action should be included in the response if it was successfully created. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous.\n\nThe request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d4527451c4c506efec463438b506fb8a2e6d73f/ac-rule-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d4527451c4c506efec463438b506fb8a2e6d73f/ac-rule-on-submit.png" alt="App components rule on submit request flow"/>\n</a>',
      operationId: 'onActionFormSubmit',
    },
  })
