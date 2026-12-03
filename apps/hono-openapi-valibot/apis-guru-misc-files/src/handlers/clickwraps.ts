import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClickwrapEntitySchema } from '../components'

export const clickwrapsHandler = new Hono()
  .get(
    '/clickwraps',
    describeRoute({
      description: 'List Clickwraps',
      operationId: 'GetClickwraps',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ClickwrapEntitySchema)) } },
          description: 'A list of Clickwraps objects.',
          'x-ms-summary': 'A list of Clickwraps objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Clickwraps',
      tags: ['clickwraps'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clickwraps',
    describeRoute({
      description: 'Create Clickwrap',
      operationId: 'PostClickwraps',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ClickwrapEntitySchema) } },
          description: 'The Clickwraps object.',
          'x-ms-summary': 'The Clickwraps object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Clickwrap',
      tags: ['clickwraps'],
    }),
    validator(
      'form',
      v.partial(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('Body text of Clickwrap (supports Markdown formatting).'),
            v.metadata({ examples: ['[Legal body text]'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            ),
            v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
          ),
          use_with_bundles: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Bundles?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_inboxes: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Inboxes?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_users: v.pipe(
            v.picklist(['none', 'require']),
            v.description(
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clickwraps/:id',
    describeRoute({
      description: 'Show Clickwrap',
      operationId: 'GetClickwrapsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClickwrapEntitySchema) } },
          description: 'The Clickwraps object.',
          'x-ms-summary': 'The Clickwraps object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show Clickwrap',
      tags: ['clickwraps'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clickwraps/:id',
    describeRoute({
      description: 'Delete Clickwrap',
      operationId: 'DeleteClickwrapsId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Delete Clickwrap',
      tags: ['clickwraps'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/clickwraps/:id',
    describeRoute({
      description: 'Update Clickwrap',
      operationId: 'PatchClickwrapsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClickwrapEntitySchema) } },
          description: 'The Clickwraps object.',
          'x-ms-summary': 'The Clickwraps object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update Clickwrap',
      tags: ['clickwraps'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('Body text of Clickwrap (supports Markdown formatting).'),
            v.metadata({ examples: ['[Legal body text]'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            ),
            v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
          ),
          use_with_bundles: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Bundles?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_inboxes: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Inboxes?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_users: v.pipe(
            v.picklist(['none', 'require']),
            v.description(
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
