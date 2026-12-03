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

export const actionMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/action.metadata_url_path_placeholder',
  describeRoute({
    summary: 'Get action metadata',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nWhen a user has navigated to the [custom rule builder](https://asana.com/guide/help/premium/rules#gl-create-rule) UI and selected a rule action (either through the sidebar or via a rule preset), Asana will make a request to the app to get the configuration form definition for the chosen rule action. This will initiate the flow to configure a new rule action or edit the configuration of an existing rule action. This is the endpoint and schema for updating rule actions; app triggers (V2) will be analogous. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/54149144bfbdb0897a8720f8411586d4ab86b545/ac-rule-metadata.png" alt="App components rule metadata request flow"/>\n</a>',
    tags: ['Rule actions'],
    operationId: 'getActionMetadata',
    responses: {
      '200': {
        description: 'Successfully retrieved the metadata for a single action.',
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
        action: Schema.optionalKey(Schema.String),
        action_type: Schema.String,
        project: Schema.String,
        workspace: Schema.String,
        user: Schema.String,
        expires_at: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
