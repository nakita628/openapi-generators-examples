import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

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
      operationId: 'get_terms_of_services',
      summary: 'List terms of services',
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      responses: {
        '200': {
          description:
            'Returns a collection of terms of service text and settings for the\nenterprise.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServicesSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
      operationId: 'post_terms_of_services',
      summary: 'Create terms of service',
      description: 'Creates a terms of service for a given enterprise\nand type of user.',
      responses: {
        '200': {
          description: 'Returns a new task object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServiceSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
          tos_type: Type.Optional(
            Type.Union([Type.Literal('external'), Type.Literal('managed')], {
              description: 'The type of user to set the terms of\nservice for.',
              examples: ['managed'],
            }),
          ),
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
  .get(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      operationId: 'get_terms_of_services_id',
      summary: 'Get terms of service',
      description: 'Fetches a specific terms of service.',
      responses: {
        '200': {
          description: 'Returns a terms of service object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServiceSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Terms of service'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ terms_of_service_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    describeRoute({
      operationId: 'put_terms_of_services_id',
      summary: 'Update terms of service',
      description: 'Updates a specific terms of service.',
      responses: {
        '200': {
          description: 'Returns an updated terms of service object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TermsOfServiceSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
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
