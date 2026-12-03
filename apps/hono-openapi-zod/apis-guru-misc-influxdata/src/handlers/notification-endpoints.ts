import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  NotificationEndpointSchema,
  NotificationEndpointUpdateSchema,
  NotificationEndpointsSchema,
  PostNotificationEndpointSchema,
} from '../components'

export const notificationEndpointsHandler = new Hono()
  .get(
    '/notificationEndpoints',
    describeRoute({
      operationId: 'GetNotificationEndpoints',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationEndpointsSchema) } },
          description: 'A list of notification endpoints',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all notification endpoints',
      tags: ['NotificationEndpoints'],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
      }),
    ),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints',
    describeRoute({
      operationId: 'CreateNotificationEndpoint',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
          description: 'Notification endpoint created',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('json', PostNotificationEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'GetNotificationEndpointsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
          description: 'The notification endpoint requested',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'PutNotificationEndpointsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
          description: 'An updated notification endpoint',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The notification endpoint was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', NotificationEndpointSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'DeleteNotificationEndpointsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The endpoint was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notificationEndpoints/:endpointID',
    describeRoute({
      operationId: 'PatchNotificationEndpointsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NotificationEndpointSchema) } },
          description: 'An updated notification endpoint',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'The notification endpoint was not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', NotificationEndpointUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notificationEndpoints/:endpointID/labels',
    describeRoute({
      operationId: 'GetNotificationEndpointsIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a notification endpoint',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificationEndpoints/:endpointID/labels',
    describeRoute({
      operationId: 'PostNotificationEndpointIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The label was added to the notification endpoint',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notificationEndpoints/:endpointID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteNotificationEndpointsIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Endpoint or label not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a notification endpoint',
      tags: ['NotificationEndpoints'],
    }),
    validator('param', z.object({ endpointID: z.string(), labelID: z.string() })),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
