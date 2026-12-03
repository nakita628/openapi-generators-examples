import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PostureIntegrationSchema, _403Response, _404Response } from '../components'

export const postureHandler = new Hono()
  .get(
    '/posture/integrations/:id',
    describeRoute({
      summary: 'Get a posture integration',
      description:
        'Gets the posture integration identified by `{id}`.\n\nOAuth Scope: `feature_settings:read`.\n',
      operationId: 'getPostureIntegration',
      tags: ['DevicePosture'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PostureIntegrationSchema)),
            },
          },
        },
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posture/integrations/:id',
    describeRoute({
      summary: 'Delete a posture integration',
      description: 'Delete a specific posture integration.\n\nOAuth Scope: `feature_settings`.\n',
      operationId: 'deletePostureIntegration',
      tags: ['DevicePosture'],
      responses: {
        '200': { description: 'Successful operation.' },
        '403': _403Response,
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/posture/integrations/:id',
    describeRoute({
      summary: 'Update a posture integration',
      description:
        'Updates the posture integration identified by `{id}`. You may omit the `clientSecret` from your request to retain the previously configured `clientSecret`.\n\nOAuth Scope: `feature_settings`.\n',
      operationId: 'updatePostureIntegration',
      tags: ['DevicePosture'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PostureIntegrationSchema)),
            },
          },
        },
        '403': _403Response,
        '404': _404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['p56wQiqrn7mfDEVEL'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PostureIntegrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
