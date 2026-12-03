import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ChannelConnectionSettingsPatchRequestSchema,
  ChannelConnectionSettingsRequestSchema,
  ChannelConnectionSettingsResponseSchema,
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  MarkRecordingAsReadyRequestSchema,
  RecordingSettingsPatchRequestSchema,
  RecordingSettingsRequestSchema,
  RecordingSettingsResponseSchema,
  SettingsPatchRequestSchema,
  SettingsRequestSchema,
  SettingsResponseSchema,
  ErrorResponse,
} from '../components'

export const crmHandler = new Hono()
  .post(
    '/crm/extensions/calling/2026-09/inbound-call',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Submit details of an inbound call to the CRM.',
      description:
        'This endpoint allows you to submit information about an inbound call to the CRM system. The request must include details such as the external call ID, call status, and involved phone numbers. This operation helps in logging and managing inbound call data within the CRM.',
      operationId:
        'post-/crm/extensions/calling/2026-09/inbound-call_/crm/v3/extensions/calling/inbound-call',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CompletedThirdPartyCallResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
      ],
    }),
    validator('json', Schema.toStandardSchemaV1(CompletedThirdPartyCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/recordings/ready',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Mark a call recording as ready for retrieval.',
      description:
        'This endpoint is used to mark a call recording as ready. It requires the engagementId to identify the specific recording.',
      operationId: 'post-/crm/extensions/calling/2026-09/recordings/ready_markAsReady',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
      ],
    }),
    validator('json', Schema.toStandardSchemaV1(MarkRecordingAsReadyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve the calling extension settings for a specific app.',
      description:
        'Retrieve the current settings of the calling extension for the specified appId. ',
      operationId: 'get-/crm/extensions/calling/2026-09/{appId}/settings_get',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create new calling extension settings for a specific app.',
      description:
        'Create new settings for the calling extension associated with the specified appId.',
      operationId: 'post-/crm/extensions/calling/2026-09/{appId}/settings_create',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete the calling extension settings for a specific app.',
      description:
        'Remove the calling extension settings associated with the specified appId. This action cannot be undone.',
      operationId: 'delete-/crm/extensions/calling/2026-09/{appId}/settings_remove',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update the calling extension settings for a specific app.',
      description:
        'Modify existing calling extension settings for the specified appId. Only the fields provided in the request will be updated.',
      operationId: 'patch-/crm/extensions/calling/2026-09/{appId}/settings_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SettingsPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve the channel connection settings for a specific app.',
      description: 'Access the current channel connection settings for the specified app.',
      operationId: 'get-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_get',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create new channel connection settings for a specific app.',
      description: 'Establish new channel connection settings for the specified app.',
      operationId:
        'post-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_create',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelConnectionSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    describeRoute({
      tags: ['Basic'],
      summary: 'Remove the channel connection settings for a specific app.',
      description: 'Delete the channel connection settings associated with the specified app.',
      operationId:
        'delete-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_remove',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/channel-connection',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update the channel connection settings for a specific app.',
      description: 'Modify the existing channel connection settings for the specified app.',
      operationId:
        'patch-/crm/extensions/calling/2026-09/{appId}/settings/channel-connection_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelConnectionSettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChannelConnectionSettingsPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve recording settings for an app.',
      description:
        'Retrieve the current recording settings for a specific app using the provided app ID.',
      operationId: 'get-/crm/extensions/calling/2026-09/{appId}/settings/recording_get',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecordingSettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    describeRoute({
      tags: ['Basic'],
      summary: 'Create recording settings for an app.',
      description: 'Create new recording settings for a specific app using the provided app ID.',
      operationId: 'post-/crm/extensions/calling/2026-09/{appId}/settings/recording_create',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecordingSettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecordingSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/extensions/calling/2026-09/:appId/settings/recording',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update recording settings for an app.',
      description: 'Update the recording settings for a specific app using the provided app ID.',
      operationId: 'patch-/crm/extensions/calling/2026-09/{appId}/settings/recording_update',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecordingSettingsResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ developer_hapikey: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecordingSettingsPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
