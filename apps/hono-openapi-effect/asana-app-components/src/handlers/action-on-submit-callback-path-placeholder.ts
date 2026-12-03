import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  FormMetadataResponseSchema,
  ActionFormSubmissionRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const actionOnSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_submit_callback_path_placeholder',
  describeRoute({
    summary: 'On action submit callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe form is submitted when the user chooses to create their rule. Asana will create the rule action data model object and make a signed request to the `on_submit_callback` specified in the form metadata returned from the fetch/update rule action form endpoints. Information about the created rule action should be included in the response if it was successfully created. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous.\n\nThe request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d4527451c4c506efec463438b506fb8a2e6d73f/ac-rule-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d4527451c4c506efec463438b506fb8a2e6d73f/ac-rule-on-submit.png" alt="App components rule on submit request flow"/>\n</a>',
    tags: ['Rule actions'],
    operationId: 'onActionFormSubmit',
    responses: {
      '200': { description: 'Successfully handled form submission.' },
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
  validator('json', Schema.toStandardSchemaV1(ActionFormSubmissionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
