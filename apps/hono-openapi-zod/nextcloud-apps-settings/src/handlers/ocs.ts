import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DeclarativeFormSchema, OCSMetaSchema } from '../components'

export const ocsHandler = new Hono()
  .post(
    '/ocs/v2.php/settings/api/declarative/value',
    describeRoute({
      operationId: 'declarative_settings-set-value',
      summary: 'Sets a declarative settings value',
      tags: ['declarative_settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Value set successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid arguments to save value',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: 'Not logged in or not an admin user',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/settings/api/declarative/value-sensitive',
    describeRoute({
      operationId: 'declarative_settings-set-sensitive-value',
      summary:
        'Sets a declarative settings value. Password confirmation is required for sensitive values.',
      description: 'This endpoint requires password confirmation',
      tags: ['declarative_settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Value set successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid arguments to save value',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: 'Not logged in or not an admin user',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        app: z.string().meta({ description: 'ID of the app' }),
        formId: z.string().meta({ description: 'ID of the form' }),
        fieldId: z.string().meta({ description: 'ID of the field' }),
        value: z.object({}).meta({ description: 'Value to be saved' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/settings/api/declarative/forms',
    describeRoute({
      operationId: 'declarative_settings-get-forms',
      summary: 'Gets all declarative forms with the values prefilled.',
      tags: ['declarative_settings'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Forms returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(DeclarativeFormSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
