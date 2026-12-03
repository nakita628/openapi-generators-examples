import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionResponseSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
  ErrorResponseSchema,
  GetAllActionsResponseSchema,
  KeySchema,
} from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions',
    describeRoute({
      operationId: 'getAllActions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetAllActionsResponseSchema) } },
          description: 'Successful operation',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all actions for the user',
      tags: ['actions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actions',
    describeRoute({
      operationId: 'addAction',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { list: { value: '[\n"hielle.com"\n]' } },
              schema: resolver(AddActionResponseSchema),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Not authorized or bad code',
        },
      },
      summary: 'Add an action',
      tags: ['actions'],
    }),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                      AddActionWebhookRequestSchema,
                    ),
                  ).or(AddActionDaemonRequestSchema),
                ).or(AddActionSendRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionReplyRequestSchema),
        ).or(AddActionReplyAllRequestSchema),
      ).or(AddActionAliasRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:action',
    describeRoute({
      operationId: 'updateAction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeySchema) } },
          description: 'Successful update operation',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Key not found',
        },
      },
      summary: 'Update an action key',
      tags: ['actions'],
    }),
    validator('param', type({ action: 'string' })),
    validator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(AddActionCombineRequestSchema).or(AddActionSmsRequestSchema)).or(
                      AddActionWebhookRequestSchema,
                    ),
                  ).or(AddActionDaemonRequestSchema),
                ).or(AddActionSendRequestSchema),
              ).or(AddActionForwardRequestSchema),
            ).or(AddActionForwardRequestSchema),
          ).or(AddActionReplyRequestSchema),
        ).or(AddActionReplyAllRequestSchema),
      ).or(AddActionAliasRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:action',
    describeRoute({
      operationId: 'deleteAction',
      responses: {
        '204': { description: 'Successful delete operation' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Failure',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Bad credentials',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Key not found',
        },
      },
      summary: 'Delete an action',
      tags: ['actions'],
    }),
    validator('param', type({ action: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
