import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid arguments to save value',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: 'Not logged in or not an admin user',
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(v.string(), v.description('ID of the app')),
        formId: v.pipe(v.string(), v.description('ID of the form')),
        fieldId: v.pipe(v.string(), v.description('ID of the field')),
        value: v.pipe(v.object({}), v.description('Value to be saved')),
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
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid arguments to save value',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': {
          description: 'Not logged in or not an admin user',
          content: { 'text/plain': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        app: v.pipe(v.string(), v.description('ID of the app')),
        formId: v.pipe(v.string(), v.description('ID of the form')),
        fieldId: v.pipe(v.string(), v.description('ID of the field')),
        value: v.pipe(v.object({}), v.description('Value to be saved')),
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
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeclarativeFormSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
