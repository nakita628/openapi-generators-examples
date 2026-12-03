import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ClientErrorSchema,
  HubSchema,
  HubCopyRequestSchema,
  HubCreateRequestSchema,
  HubItemsManageRequestSchema,
  HubItemsManageResponseSchema,
  HubsSchema,
  HubUpdateRequestSchema,
} from '../components'

export const hubsHandler = new Hono()
  .get(
    '/hubs',
    describeRoute({
      operationId: 'get_hubs_v2025.0',
      summary: 'List all Box Hubs',
      description: 'Retrieves all Box Hubs for requesting user.',
      responses: {
        '200': {
          description: 'Returns all Box Hubs for the given user or enterprise.',
          content: { 'application/json': { schema: resolver(HubsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hubs'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'scope?': 'string',
        'sort?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    ),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs',
    describeRoute({
      operationId: 'post_hubs_v2025.0',
      summary: 'Create Box Hub',
      description: 'Creates a new Box Hub.',
      responses: {
        '201': {
          description: 'Returns a new Hub object.',
          content: { 'application/json': { schema: resolver(HubSchema) } },
        },
        '400': {
          description: 'Returned if any of the request parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error when the user does not have the\nright permissions to create a Hub.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hubs'],
    }),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator('json', HubCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hubs/:hub_id',
    describeRoute({
      operationId: 'get_hubs_id_v2025.0',
      summary: 'Get Box Hub information by ID',
      description: 'Retrieves details for a Box Hub by its ID.',
      responses: {
        '200': {
          description: 'Returns a hub object.',
          content: { 'application/json': { schema: resolver(HubSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the hub is not found, or the user does not\nhave access to the hub.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hubs'],
    }),
    validator('param', type({ hub_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hubs/:hub_id',
    describeRoute({
      operationId: 'put_hubs_id_v2025.0',
      summary: 'Update Box Hub information by ID',
      description:
        'Updates a Box Hub. Can be used to change title, description, or Box Hub settings.',
      responses: {
        '200': {
          description: 'Returns a Hub object.',
          content: { 'application/json': { schema: resolver(HubSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the Hub is not found, or the user does not\nhave access to the Hub.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hubs'],
    }),
    validator('param', type({ hub_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator('json', HubUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hubs/:hub_id',
    describeRoute({
      operationId: 'delete_hubs_id_v2025.0',
      summary: 'Delete Box Hub',
      description: 'Deletes a single Box Hub.',
      responses: {
        '204': {
          description: 'A blank response is returned if the hub was\nsuccessfully deleted.',
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the hub is not found or has already been deleted, or the user\ndoes not have access to the hub.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hubs'],
    }),
    validator('param', type({ hub_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/copy',
    describeRoute({
      operationId: 'post_hubs_id_copy_v2025.0',
      summary: 'Copy Box Hub',
      description: 'Creates a copy of a Box Hub.\n\nThe original Box Hub will not be modified.',
      responses: {
        '201': {
          description: 'Returns a new Hub object.',
          content: { 'application/json': { schema: resolver(HubSchema) } },
        },
        '403': {
          description:
            'Returns an error when the user does not have the\nright permissions to create a Hub.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hubs'],
    }),
    validator('param', type({ hub_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator('json', HubCopyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hubs/:hub_id/manage_items',
    describeRoute({
      operationId: 'post_hubs_id_manage_items_v2025.0',
      summary: 'Manage Box Hub items',
      description: 'Adds and/or removes Box Hub items from a Box Hub.',
      responses: {
        '207': {
          description: 'Retrieves the status of all the operations.',
          content: { 'application/json': { schema: resolver(HubItemsManageResponseSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description:
            'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Box Hub Items'],
    }),
    validator('param', type({ hub_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator('json', HubItemsManageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
