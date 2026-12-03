import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  HubCollaborationSchema,
  HubCollaborationCreateRequestSchema,
  HubCollaborationsSchema,
  HubCollaborationUpdateRequestSchema,
} from '../components'

export const hubCollaborationsHandler = new Hono()
  .get(
    '/hub_collaborations',
    describeRoute({
      operationId: 'get_hub_collaborations_v2025.0',
      summary: 'Get Box Hub collaborations',
      description: 'Retrieves all collaborations for a Box Hub.',
      responses: {
        '200': {
          description: 'Retrieves the collaborations associated with the specified Box Hub.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HubCollaborationsSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hub_id: Schema.String,
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hub_collaborations',
    describeRoute({
      operationId: 'post_hub_collaborations_v2025.0',
      summary: 'Create Box Hub collaboration',
      description:
        'Adds a collaboration for a single user or a single group to a Box Hub.\n\nCollaborations can be created using email address, user IDs, or group IDs.',
      responses: {
        '201': {
          description: 'Returns a new Box Hub collaboration object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HubCollaborationSchema)),
            },
          },
        },
        '403': {
          description:
            'Returns an error when the user does not have the\nright permissions to create the collaboration.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(HubCollaborationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hub_collaborations/:hub_collaboration_id',
    describeRoute({
      operationId: 'get_hub_collaborations_id_v2025.0',
      summary: 'Get Box Hub collaboration by collaboration ID',
      description: 'Retrieves details for a Box Hub collaboration by collaboration ID.',
      responses: {
        '200': {
          description: 'Returns a Box Hub collaboration object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HubCollaborationSchema)),
            },
          },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hub_collaborations/:hub_collaboration_id',
    describeRoute({
      operationId: 'put_hub_collaborations_id_v2025.0',
      summary: 'Update Box Hub collaboration',
      description: 'Updates a Box Hub collaboration.\nCan be used to change the Box Hub role.',
      responses: {
        '200': {
          description: 'Returns an updated Box Hub collaboration object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HubCollaborationSchema)),
            },
          },
        },
        '403': {
          description:
            'Returns an error if the authenticated user does not have the right\npermissions to update the collaboration.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    validator('json', Schema.toStandardSchemaV1(HubCollaborationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hub_collaborations/:hub_collaboration_id',
    describeRoute({
      operationId: 'delete_hub_collaborations_id_v2025.0',
      summary: 'Remove Box Hub collaboration',
      description: 'Deletes a single Box Hub collaboration.',
      responses: {
        '204': {
          description:
            'A blank response is returned if the Box Hub collaboration was\nsuccessfully deleted.',
        },
        '404': {
          description:
            'Returns an error if the Box Hub collaboration could not be found,\nor the authenticated user does not have access to the Box Hub collaboration.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Box Hub Collaborations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ hub_collaboration_id: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
