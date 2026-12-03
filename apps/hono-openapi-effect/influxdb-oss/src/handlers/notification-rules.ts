import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  FluxResponseSchema,
  NotificationRuleUpdateSchema,
  NotificationRuleSchema,
  PostNotificationRuleSchema,
  NotificationRulesSchema,
} from '../components'

export const notificationRulesHandler = new Hono()
  .get(
    '/notificationRules',
    describeRoute({
      operationId: 'GetNotificationRules',
      tags: ['NotificationRules'],
      summary: 'List all notification rules',
      responses: {
        '200': {
          description: 'A list of notification rules',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationRulesSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          orgID: Schema.String,
          checkID: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)).annotate({
              jsonSchemaExamples: ['env:prod'],
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationRules',
    describeRoute({
      operationId: 'CreateNotificationRule',
      tags: ['NotificationRules'],
      summary: 'Add a notification rule',
      responses: {
        '201': {
          description: 'Notification rule created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationRuleSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PostNotificationRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'GetNotificationRulesID',
      tags: ['NotificationRules'],
      summary: 'Retrieve a notification rule',
      responses: {
        '200': {
          description: 'The notification rule requested',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationRuleSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'PutNotificationRulesID',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      responses: {
        '200': {
          description: 'An updated notification rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationRuleSchema)),
            },
          },
        },
        '404': {
          description: 'The notification rule was not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'DeleteNotificationRulesID',
      tags: ['NotificationRules'],
      summary: 'Delete a notification rule',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'The check was not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'PatchNotificationRulesID',
      tags: ['NotificationRules'],
      summary: 'Update a notification rule',
      responses: {
        '200': {
          description: 'An updated notification rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationRuleSchema)),
            },
          },
        },
        '404': {
          description: 'The notification rule was not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationRuleUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/labels',
    describeRoute({
      operationId: 'GetNotificationRulesIDLabels',
      tags: ['NotificationRules'],
      summary: 'List all labels for a notification rule',
      responses: {
        '200': {
          description: 'A list of all labels for a notification rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationRules/:ruleID/labels',
    describeRoute({
      operationId: 'PostNotificationRuleIDLabels',
      tags: ['NotificationRules'],
      summary: 'Add a label to a notification rule',
      responses: {
        '201': {
          description: 'The label was added to the notification rule',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LabelResponseSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteNotificationRulesIDLabelsID',
      tags: ['NotificationRules'],
      summary: 'Delete label from a notification rule',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Rule or label not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String, labelID: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/query',
    describeRoute({
      operationId: 'GetNotificationRulesIDQuery',
      tags: ['Rules'],
      summary: 'Retrieve a notification rule query',
      responses: {
        '200': {
          description: 'The notification rule query requested',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FluxResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Notification rule not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
