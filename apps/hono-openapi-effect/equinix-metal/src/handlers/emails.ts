import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateEmailInputSchema,
  EmailSchema,
  ErrorSchema,
  UpdateEmailInputSchema,
} from '../components'

export const emailsHandler = new Hono()
  .post(
    '/emails',
    describeRoute({
      description: 'Add a new email address to the current user.',
      operationId: 'createEmail',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailSchema)) },
          },
          description: 'created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an email',
      tags: ['Emails'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateEmailInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/emails/:id',
    describeRoute({
      description: 'Provides one of the user’s emails.',
      operationId: 'findEmailById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'not found',
        },
      },
      summary: 'Retrieve an email',
      tags: ['Emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/emails/:id',
    describeRoute({
      description: 'Updates the email.',
      operationId: 'updateEmail',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmailSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the email',
      tags: ['Emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateEmailInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/emails/:id',
    describeRoute({
      description: 'Deletes the email.',
      operationId: 'deleteEmail',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'not found',
        },
      },
      summary: 'Delete the email',
      tags: ['Emails'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
