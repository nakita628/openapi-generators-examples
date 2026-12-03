import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  EventResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    summary: 'Get events on a resource',
    description:
      'Returns the full record for all events that have occurred since the sync\ntoken was created.\n\nA `GET` request to the endpoint `/[path_to_resource]/events` can be made in\nlieu of including the resource ID in the data for the request.\n\nAsana limits a single sync token to 100 events. If more than 100 events exist\nfor a given resource, `has_more: true` will be returned in the response, indicating\nthat there are more events to pull.\n\n*Note: The resource returned will be the resource that triggered the\nevent. This may be different from the one that the events were requested\nfor. For example, a subscription to a project will contain events for\ntasks contained within the project.*',
    tags: ['Events'],
    operationId: 'getEvents',
    responses: {
      '200': {
        description: 'Successfully retrieved events.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(EventResponseSchema)),
                  sync: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A sync token to be used with the next call to the /events endpoint.',
                      jsonSchemaExamples: ['de4774f6915eae04714ca93bb2f5ee81'],
                    }),
                  ),
                  has_more: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Indicates whether there are more events to pull.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }).annotate({
                  description:
                    'The full record for all events that have occurred since the sync token was created.',
                }),
              ),
            ),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '412': {
        description: 'The request is missing or has an expired sync token.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  errors: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Message providing more detail about the error that occurred, if available.',
                            jsonSchemaExamples: [
                              'Sync token invalid or too old. If you are attempting to keep resources in sync, you must fetch the full dataset for this query now and use the new sync token for the next sync.',
                            ],
                            readOnly: true,
                          }),
                        ),
                      }),
                    ),
                  ),
                  sync: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'A sync token to be used with the next call to the /events endpoint.',
                      jsonSchemaExamples: ['de4774f6915eae04714ca93bb2f5ee81'],
                      readOnly: true,
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: [] }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        resource: Schema.String,
        sync: Schema.optionalKey(Schema.String),
        opt_pretty: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        opt_fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'action',
                  'change',
                  'change.action',
                  'change.added_value',
                  'change.field',
                  'change.new_value',
                  'change.removed_value',
                  'created_at',
                  'parent',
                  'parent.name',
                  'resource',
                  'resource.name',
                  'type',
                  'user',
                  'user.name',
                ]),
              ),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
