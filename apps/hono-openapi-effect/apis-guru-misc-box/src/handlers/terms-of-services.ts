import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  TaskSchema,
  TermsOfServiceSchema,
  TermsOfServicesSchema,
} from '../components'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    describeRoute({
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      operationId: 'get_terms_of_services',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServicesSchema)),
            },
          },
          description:
            'Returns a collection of terms of service text and settings for the\nenterprise.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List terms of services',
      tags: ['Terms of service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tos_type: Schema.optionalKey(Schema.Literals(['external', 'managed'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    describeRoute({
      description: 'Creates a terms of service for a given enterprise\nand type of user.',
      operationId: 'post_terms_of_services',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskSchema)) },
          },
          description: 'Returns a new task object',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create terms of service',
      tags: ['Terms of service'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'Whether this terms of service is active.',
            jsonSchemaExamples: ['enabled'],
          }),
          text: Schema.String.annotate({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            jsonSchemaExamples: ['By collaborating on this file you are accepting...'],
          }),
          tos_type: Schema.optionalKey(
            Schema.Literals(['external', 'managed']).annotate({
              description: 'The type of user to set the terms of\nservice for.',
              jsonSchemaExamples: ['managed'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      description: 'Fetches a specific terms of service.',
      operationId: 'get_terms_of_services_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceSchema)),
            },
          },
          description: 'Returns a terms of service object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get terms of service',
      tags: ['Terms of service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      description: 'Updates a specific terms of service.',
      operationId: 'put_terms_of_services_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TermsOfServiceSchema)),
            },
          },
          description: 'Returns an updated terms of service object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update terms of service',
      tags: ['Terms of service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terms_of_service_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'Whether this terms of service is active.',
            jsonSchemaExamples: ['enabled'],
          }),
          text: Schema.String.annotate({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            jsonSchemaExamples: ['By collaborating on this file you are accepting...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
