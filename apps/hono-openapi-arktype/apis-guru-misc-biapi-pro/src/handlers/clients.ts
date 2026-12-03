import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClientSchema, FileSchema } from '../components'

export const clientsHandler = new Hono()
  .get(
    '/clients',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  clients: type(ClientSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'clients',
        },
      },
      summary: 'List clients',
      tags: ['Administration'],
    }),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientSchema) } },
          description: 'Successful POST on Client resource',
        },
      },
      summary: 'Create a client',
      tags: ['Administration'],
    }),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'config?': type('string').describe('custom config about the client'),
        'generate_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
          ),
        'name?': type('string').describe('name of client'),
        'redirect_uris?': type('string').describe('list of allowed redirect uris'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:id_client',
    describeRoute({
      description:
        'If you use the manage_token or a configuration token, you will get also the client secret.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientSchema) } },
          description: 'Successful GET on Client resource',
        },
      },
      summary: 'Get information about a client',
      tags: ['Administration'],
    }),
    validator(
      'param',
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:id_client',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientSchema) } },
          description: 'Successful PUT on Client resource',
        },
      },
      summary: 'Update a client',
      tags: ['Administration'],
    }),
    validator(
      'param',
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    validator(
      'form',
      type({
        'config?': type('string').describe('custom config about the client'),
        'description?': type('string').describe('text to display as a default description'),
        'description_banks?': type('string').describe('text to display as a description for banks'),
        'description_providers?': type('string').describe(
          'text to display as a description for providers',
        ),
        'generate_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
          ),
        'name?': type('string').describe('name of client'),
        'primary_color?': type('string').describe(
          'hexadecimal code of the client primary color (e.g F45B9A)',
        ),
        'pro?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Wether the client should display the company manager page'),
        'redirect_uris?': type('string').describe('list of allowed redirect uris'),
        'secondary_color?': type('string').describe(
          'hexadecimal code of the client secondary color (e.g F45B9A)',
        ),
        'secret?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('reset the secret'),
        'update_config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'update the custom information about the client instead of replacing the existing one (default: True)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:id_client',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ClientSchema) } },
          description: 'Successful DELETE on Client resource',
        },
      },
      summary: 'Delete a client',
      tags: ['Administration'],
    }),
    validator(
      'param',
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients/:id_client/logo',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'Successful POST on File resource',
        },
      },
      summary: 'Update the client logo',
      tags: ['Administration'],
    }),
    validator(
      'param',
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:id_client/logo',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FileSchema) } },
          description: 'Successful DELETE on File resource',
        },
      },
      summary: 'Delete the client logo',
      tags: ['Administration'],
    }),
    validator(
      'param',
      type({
        id_client: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
