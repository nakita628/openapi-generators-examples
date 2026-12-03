import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  TaskSchema,
  TermsOfServiceSchema,
  TermsOfServicesSchema,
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

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    describeRoute({
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      operationId: 'get_terms_of_services',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServicesSchema)) },
          },
          description:
            'Returns a collection of terms of service text and settings for the\nenterprise.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List terms of services',
      tags: ['Terms of service'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tos_type: Type.Optional(Type.Union([Type.Literal('external'), Type.Literal('managed')])),
        }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: 'Returns a new task object',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create terms of service',
      tags: ['Terms of service'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
            description: 'Whether this terms of service is active.',
            examples: ['enabled'],
          }),
          text: Type.String({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
          tos_type: Type.Optional(
            Type.Union([Type.Literal('external'), Type.Literal('managed')], {
              description: 'The type of user to set the terms of\nservice for.',
              examples: ['managed'],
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
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServiceSchema)) },
          },
          description: 'Returns a terms of service object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get terms of service',
      tags: ['Terms of service'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ terms_of_service_id: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServiceSchema)) },
          },
          description: 'Returns an updated terms of service object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Update terms of service',
      tags: ['Terms of service'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ terms_of_service_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
            description: 'Whether this terms of service is active.',
            examples: ['enabled'],
          }),
          text: Type.String({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
