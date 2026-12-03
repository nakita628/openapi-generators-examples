import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  FluxResponseSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationRuleSchema,
  NotificationRuleUpdateSchema,
  NotificationRulesSchema,
  PostNotificationRuleSchema,
} from '../components'

export const notificationRulesHandler = new Hono()
  .get(
    '/notificationRules',
    describeRoute({
      operationId: 'GetNotificationRules',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationRulesSchema) } },
          description: 'A list of notification rules',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all notification rules',
      tags: ['NotificationRules'],
    }),
    validator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        orgID: v.string(),
        checkID: v.optional(v.string()),
        tag: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+:[a-zA-Z0-9_]+$/)),
            v.metadata({ examples: ['env:prod'] }),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationRules',
    describeRoute({
      operationId: 'CreateNotificationRule',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: 'Notification rule created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('json', PostNotificationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'GetNotificationRulesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: 'The notification rule requested',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'PutNotificationRulesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: 'An updated notification rule',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The notification rule was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', NotificationRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'DeleteNotificationRulesID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The check was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationRules/:ruleID',
    describeRoute({
      operationId: 'PatchNotificationRulesID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationRuleSchema) } },
          description: 'An updated notification rule',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The notification rule was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', NotificationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/labels',
    describeRoute({
      operationId: 'GetNotificationRulesIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a notification rule',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationRules/:ruleID/labels',
    describeRoute({
      operationId: 'PostNotificationRuleIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The label was added to the notification rule',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationRules/:ruleID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteNotificationRulesIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Rule or label not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete label from a notification rule',
      tags: ['NotificationRules'],
    }),
    validator('param', v.object({ ruleID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationRules/:ruleID/query',
    describeRoute({
      operationId: 'GetNotificationRulesIDQuery',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FluxResponseSchema) } },
          description: 'The notification rule query requested',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Notification rule not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a notification rule query',
      tags: ['Rules'],
    }),
    validator('param', v.object({ ruleID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
