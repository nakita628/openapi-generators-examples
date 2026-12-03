import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  clients: v.array(ClientSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          config: v.pipe(v.string(), v.description('custom config about the client')),
          generate_keys: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
            ),
          ),
          name: v.pipe(v.string(), v.description('name of client')),
          redirect_uris: v.pipe(v.string(), v.description('list of allowed redirect uris')),
        }),
      ),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          config: v.pipe(v.string(), v.description('custom config about the client')),
          description: v.pipe(
            v.string(),
            v.description('text to display as a default description'),
          ),
          description_banks: v.pipe(
            v.string(),
            v.description('text to display as a description for banks'),
          ),
          description_providers: v.pipe(
            v.string(),
            v.description('text to display as a description for providers'),
          ),
          generate_keys: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
            ),
          ),
          name: v.pipe(v.string(), v.description('name of client')),
          primary_color: v.pipe(
            v.string(),
            v.description('hexadecimal code of the client primary color (e.g F45B9A)'),
          ),
          pro: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Wether the client should display the company manager page'),
          ),
          redirect_uris: v.pipe(v.string(), v.description('list of allowed redirect uris')),
          secondary_color: v.pipe(
            v.string(),
            v.description('hexadecimal code of the client secondary color (e.g F45B9A)'),
          ),
          secret: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('reset the secret'),
          ),
          update_config: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'update the custom information about the client instead of replacing the existing one (default: True)',
            ),
          ),
        }),
      ),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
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
      v.object({
        id_client: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
