import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  NextPageSchema,
  OooEntryBaseSchema,
  OooEntryResponseSchema,
  OooEntryCreateRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const oooEntriesHandler = new Hono()
  .get(
    '/ooo_entries/:ooo_entry_gid',
    describeRoute({
      summary: 'Get an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns the complete OOO entry record for a single OOO entry.',
      tags: ['Ooo entries'],
      operationId: 'getOooEntry',
      responses: {
        '200': {
          description: 'Successfully retrieved the record for a single OOO entry.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': OooEntryResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:read'] }],
    }),
    validator('param', type({ ooo_entry_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ooo_entries/:ooo_entry_gid',
    describeRoute({
      summary: 'Update an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:write</code>\n\nAn existing OOO entry can be updated by making a PUT request on the URL for\nthat OOO entry. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated OOO entry record.',
      tags: ['Ooo entries'],
      operationId: 'updateOooEntry',
      responses: {
        '200': {
          description: 'Successfully updated the OOO entry.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': OooEntryResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:write'] }],
    }),
    validator('param', type({ ooo_entry_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
          ).array(),
        ),
      }),
    ),
    validator('json', type({ 'data?': OooEntryBaseSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ooo_entries/:ooo_entry_gid',
    describeRoute({
      summary: 'Delete an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:delete</code>\n\nA specific, existing OOO entry can be deleted by making a DELETE request on the URL for that OOO entry.\n\nReturns an empty data record.',
      tags: ['Ooo entries'],
      operationId: 'deleteOooEntry',
      responses: {
        '200': {
          description: 'Successfully deleted the specified OOO entry.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:delete'] }],
    }),
    validator('param', type({ ooo_entry_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ooo_entries',
    describeRoute({
      summary: 'Get OOO entries for a user',
      description:
        '<b>Required scope: </b><code>ooo_entries:read</code>\n\nReturns a list of OOO entries for the specified user.',
      tags: ['Ooo entries'],
      operationId: 'getOooEntries',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested OOO entries.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type(OooEntryResponseSchema).array(),
                  'next_page?': NextPageSchema,
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:read'] }],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        user: 'string',
        workspace: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'offset' | 'path' | 'start_date' | 'uri' | 'user' | 'user.name'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ooo_entries',
    describeRoute({
      summary: 'Create an OOO entry',
      description:
        '<b>Required scope: </b><code>ooo_entries:write</code>\n\nCreates a new OOO entry.\n\nReturns the full record of the newly created OOO entry.',
      tags: ['Ooo entries'],
      operationId: 'createOooEntry',
      responses: {
        '201': {
          description: 'Successfully created a new OOO entry.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': OooEntryResponseSchema })) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['ooo_entries:write'] }],
    }),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'created_by' | 'created_by.name' | 'end_date' | 'start_date' | 'user' | 'user.name'",
          ).array(),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'data?': type(OooEntryCreateRequestSchema).and(
          type({
            user: 'unknown',
            workspace: 'unknown',
            start_date: 'unknown',
            end_date: 'unknown',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
