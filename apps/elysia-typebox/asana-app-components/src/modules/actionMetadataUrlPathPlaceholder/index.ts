import { Elysia } from 'elysia'
import {
  BadRequestResponseSchema,
  ForbiddenResponseSchema,
  FormMetadataResponseSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { ActionMetadataUrlPathPlaceholderModel } from './model'

export const actionMetadataUrlPathPlaceholder = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    FormMetadataResponse: FormMetadataResponseSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .get('/action.metadata_url_path_placeholder', ({ query }) => { throw new Error('Not implemented') }, {
    query: ActionMetadataUrlPathPlaceholderModel.getActionMetadataQuery,
    response: {
      200: 'FormMetadataResponse',
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Rule actions'],
      summary: 'Get action metadata',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen a user has navigated to the [custom rule builder](https://asana.com/guide/help/premium/rules#gl-create-rule) UI and selected a rule action (either through the sidebar or via a rule preset), Asana will make a request to the app to get the configuration form definition for the chosen rule action. This will initiate the flow to configure a new rule action or edit the configuration of an existing rule action. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png" alt="App components rule metadata request flow"/>\n</a>',
      operationId: 'getActionMetadata',
    },
  })
