import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRulesSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orgID: Type.String(),
          checkID: Type.Optional(Type.String()),
          tag: Type.Optional(
            Type.String({ pattern: '^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$', examples: ['env:prod'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PostNotificationRuleSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        '404': {
          description: 'The notification rule was not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(NotificationRuleSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(NotificationRuleSchema)) },
          },
        },
        '404': {
          description: 'The notification rule was not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(NotificationRuleUpdateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelMappingSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ruleID: Type.String(), labelID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(FluxResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        '404': {
          description: 'Notification rule not found',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
