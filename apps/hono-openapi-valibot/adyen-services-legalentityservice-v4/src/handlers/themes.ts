import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OnboardingThemeSchema, OnboardingThemesSchema, ServiceErrorSchema } from '../components'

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
              schema: resolver(OnboardingThemesSchema),
              examples: { success: { $ref: '#/components/examples/get-themes-success-200' } },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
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
              schema: resolver(OnboardingThemeSchema),
              examples: { success: { $ref: '#/components/examples/get-themes-id-success-200' } },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
