import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OnboardingThemeSchema, OnboardingThemesSchema, ServiceErrorSchema } from '../components'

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

export const themesHandler = new Hono()
  .get(
    '/themes',
    describeRoute({
      tags: ['Hosted Onboarding'],
      summary: 'Get a list of hosted onboarding page themes',
      description:
        'Returns a list of hosted onboarding page themes.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-themes',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OnboardingThemesSchema)),
              examples: { success: { $ref: '#/components/examples/get-themes-success-200' } },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/themes/:id',
    describeRoute({
      tags: ['Hosted Onboarding'],
      summary: 'Get an onboarding link theme',
      description:
        'Returns the details of the theme identified in the path.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-themes-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OnboardingThemeSchema)),
              examples: { success: { $ref: '#/components/examples/get-themes-id-success-200' } },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceErrorSchema)) },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
