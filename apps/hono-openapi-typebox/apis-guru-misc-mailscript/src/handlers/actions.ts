import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const actionsHandler = new Hono()
  .get(
    '/actions',
    describeRoute({
      operationId: 'getAllActions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAllActionsResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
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
              schema: resolver(toStandardSchemaV1(AddActionResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not authorized or bad code',
        },
      },
      summary: 'Add an action',
      tags: ['actions'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          AddActionCombineRequestSchema,
          AddActionSmsRequestSchema,
          AddActionWebhookRequestSchema,
          AddActionDaemonRequestSchema,
          AddActionSendRequestSchema,
          AddActionForwardRequestSchema,
          AddActionForwardRequestSchema,
          AddActionReplyRequestSchema,
          AddActionReplyAllRequestSchema,
          AddActionAliasRequestSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:action',
    describeRoute({
      operationId: 'updateAction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(KeySchema)) } },
          description: 'Successful update operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Key not found',
        },
      },
      summary: 'Update an action key',
      tags: ['actions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ action: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          AddActionCombineRequestSchema,
          AddActionSmsRequestSchema,
          AddActionWebhookRequestSchema,
          AddActionDaemonRequestSchema,
          AddActionSendRequestSchema,
          AddActionForwardRequestSchema,
          AddActionForwardRequestSchema,
          AddActionReplyRequestSchema,
          AddActionReplyAllRequestSchema,
          AddActionAliasRequestSchema,
        ]),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Key not found',
        },
      },
      summary: 'Delete an action',
      tags: ['actions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ action: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
