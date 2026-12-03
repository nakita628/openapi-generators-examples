import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
  NotificationEndpointUpdateSchema,
  NotificationEndpointSchema,
  PostNotificationEndpointSchema,
  NotificationEndpointsSchema,
} from '../components'

export const notificationEndpointsHandler = new Hono()
  .get(
    '/notificationEndpoints',
    describeRoute({
      operationId: 'GetNotificationEndpoints',
      tags: ['NotificationEndpoints'],
      summary: 'List all notification endpoints',
      responses: {
        '200': {
          description: 'A list of notification endpoints',
          content: { 'application/json': { schema: resolver(NotificationEndpointsSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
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
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints',
    describeRoute({
      operationId: 'CreateNotificationEndpoint',
      tags: ['NotificationEndpoints'],
      summary: 'Add a notification endpoint',
      responses: {
        '201': {
          description: 'Notification endpoint created',
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('json', PostNotificationEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'GetNotificationEndpointsID',
      tags: ['NotificationEndpoints'],
      summary: 'Retrieve a notification endpoint',
      responses: {
        '200': {
          description: 'The notification endpoint requested',
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'PutNotificationEndpointsID',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      responses: {
        '200': {
          description: 'An updated notification endpoint',
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
        },
        '404': {
          description: 'The notification endpoint was not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', NotificationEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'DeleteNotificationEndpointsID',
      tags: ['NotificationEndpoints'],
      summary: 'Delete a notification endpoint',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'The endpoint was not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'PatchNotificationEndpointsID',
      tags: ['NotificationEndpoints'],
      summary: 'Update a notification endpoint',
      responses: {
        '200': {
          description: 'An updated notification endpoint',
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
        },
        '404': {
          description: 'The notification endpoint was not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', NotificationEndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID/labels',
    describeRoute({
      operationId: 'GetNotificationEndpointsIDLabels',
      tags: ['NotificationEndpoints'],
      summary: 'List all labels for a notification endpoint',
      responses: {
        '200': {
          description: 'A list of all labels for a notification endpoint',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints/:endpointID/labels',
    describeRoute({
      operationId: 'PostNotificationEndpointIDLabels',
      tags: ['NotificationEndpoints'],
      summary: 'Add a label to a notification endpoint',
      responses: {
        '201': {
          description: 'The label was added to the notification endpoint',
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteNotificationEndpointsIDLabelsID',
      tags: ['NotificationEndpoints'],
      summary: 'Delete a label from a notification endpoint',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Endpoint or label not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ endpointID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
