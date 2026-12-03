import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid arguments to save value',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': {
          description: 'Not logged in or not an admin user',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('string').describe('ID of the app'),
        formId: type('string').describe('ID of the form'),
        fieldId: type('string').describe('ID of the field'),
        value: type({}).describe('Value to be saved'),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid arguments to save value',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': {
          description: 'Not logged in or not an admin user',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        app: type('string').describe('ID of the app'),
        formId: type('string').describe('ID of the form'),
        fieldId: type('string').describe('ID of the field'),
        value: type({}).describe('Value to be saved'),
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
                type({
                  ocs: type({ meta: OCSMetaSchema, data: type(DeclarativeFormSchema).array() }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
