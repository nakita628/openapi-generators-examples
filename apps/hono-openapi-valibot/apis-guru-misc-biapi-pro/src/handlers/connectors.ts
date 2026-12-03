import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConnectorSchema,
  ConnectorLogoSchema,
  ConnectorSourceSchema,
  ConnectorSourceFieldSchema,
} from '../components'

export const connectorsHandler = new Hono()
  .get(
    '/connectors',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connectors: v.array(ConnectorSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connectors',
        },
      },
      summary: 'Get list of connectors',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSchema) } },
          description: 'Successful PUT on Connector resource',
        },
      },
      summary: 'Enable/disable several connectors',
      tags: ['Banks'],
    }),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({
          hidden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('to enable  or disable connector (bank or provider)'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connectors',
    describeRoute({
      description: 'Send a request to add a new connector<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSchema) } },
          description: 'Successful POST on Connector resource',
        },
      },
      summary: 'Request a new connector',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator('query', v.partial(v.object({ expand: v.string() }))),
    validator(
      'form',
      v.object({
        comment: v.optional(v.pipe(v.string(), v.description('Optionnal comment'))),
        email: v.optional(v.pipe(v.string(), v.description('Email of the user'))),
        login: v.pipe(v.string(), v.description('Users login')),
        name: v.pipe(v.string(), v.description('Name of the bank or provider')),
        password: v.pipe(v.string(), v.description('Users password')),
        sendmail: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('if set, send an email to user'),
          ),
        ),
        types: v.optional(
          v.pipe(v.string(), v.description('Type of connector, eg. banks or providers')),
        ),
        url: v.optional(v.pipe(v.string(), v.description('Url of the bank'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSchema) } },
          description: 'Successful GET on Connector resource',
        },
      },
      summary: 'Get a connector',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
    '/connectors/:id_connector',
    describeRoute({
      description: '<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ConnectorSchema) },
            auth_mechanism: { examples: { response: { value: 'credentials' } } },
            beta: { examples: { response: { value: true } } },
            capabilities: {
              examples: {
                response: {
                  value: ['profile', 'banktransferaddrecipient', 'contact', 'bank', 'banktransfer'],
                },
              },
            },
            categories: { examples: { response: { value: ['virtual'] } } },
            charged: { examples: { response: { value: true } } },
            code: { examples: { response: { value: '40618' } } },
            color: { examples: { response: { value: 'f10389' } } },
            hidden: { examples: { response: { value: false } } },
            id: { examples: { response: { value: 4 } } },
            name: { examples: { response: { value: 'Boursorama' } } },
            slug: { examples: { response: { value: 'BOU' } } },
            sync_frequency: { examples: { response: { value: null } } },
          },
          description: 'Successful PUT on Connector resource',
        },
      },
      summary: 'Edit the provided connector',
      tags: ['Banks'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
          auth_mechanism: v.pipe(
            v.string(),
            v.description('the authentication mechanism to use for this connector'),
          ),
          hidden: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('to enable  or disable connector (bank or provider)'),
          ),
          id_categories: v.pipe(
            v.string(),
            v.description(
              'one or several comma separated categories to map to the given connector (or null to map no category)',
            ),
          ),
          sync_frequency: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Allows you to overload global sync_frequency param'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/logos',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connectorlogos: v.array(ConnectorLogoSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
    '/connectors/:id_connector/logos',
    describeRoute({
      description:
        'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorLogoSchema) } },
          description: 'Successful PUT on ConnectorLogo resource',
        },
      },
      summary: 'Create or Update a connector Logo',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
    '/connectors/:id_connector/logos',
    describeRoute({
      description:
        'This endpoint creates a connector logo. You can either pass a file to as a parameter to insert and link it with the connector or pass an id_file to link a connector with an existing file. Will fail if the file is already linked with that connector.<br><br>Form params: - id_file (integer): The id of the file to link with that connector. - img (string): Path to the image to link with that connector.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorLogoSchema) } },
          description: 'Successful POST on ConnectorLogo resource',
        },
      },
      summary: 'Create a connector Logo',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
  .get(
    '/connectors/:id_connector/logos/main',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connectorlogos: v.array(ConnectorLogoSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
  .get(
    '/connectors/:id_connector/logos/thumbnail',
    describeRoute({
      description:
        'This endpoint returns all links to files associated with this connector.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  connectorlogos: v.array(ConnectorLogoSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'connectorlogos',
        },
      },
      summary: 'Get all links to the files associated with this connector.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
    '/connectors/:id_connector/logos/:id_logo',
    describeRoute({
      description:
        'This endpoint creates or update a connector logo. This logo is a mapping between a file (/file route) and a connector (/connectors route) or a provider (/providers route).<br><br>Form params: - id_file (integer): The id of the file to link with that connector.<br><br>',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorLogoSchema) } },
          description: 'Successful PUT on ConnectorLogo resource',
        },
      },
      summary: 'Create or Update a connector Logo.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_logo: v.pipe(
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
    '/connectors/:id_connector/logos/:id_logo',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorLogoSchema) } },
          description: 'Successful DELETE on ConnectorLogo resource',
        },
      },
      summary: 'Delete a single Logo object.',
      tags: ['Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_logo: v.pipe(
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
  .get(
    '/connectors/:id_connector/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  sources: v.array(ConnectorSourceSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'sources',
        },
      },
      summary: 'Get list of connector sources',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
    '/connectors/:id_connector/sources',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSourceSchema) } },
          description: 'Successful PUT on ConnectorSource resource',
        },
      },
      summary: 'Edit several connector sources',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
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
          disabled_capabilities: v.pipe(
            v.string(),
            v.description('list (json format) of capabilities the sources will be disabled for'),
          ),
          unavailable_capabilities: v.pipe(
            v.string(),
            v.description('list (json format) of capabilities the sources will be unavailable for'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/sources/:id_connector_source/fields',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  source_fields: v.array(ConnectorSourceFieldSchema),
                  total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
                }),
              ),
            },
          },
          description: 'source_fields',
        },
      },
      summary: 'Get fields specific to a domain and a source',
      tags: ['Connections', 'Banks'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_connector_source: v.pipe(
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
  .get(
    '/connectors/:id_connector/sources/:id_source',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSourceSchema) } },
          description: 'Successful GET on ConnectorSource resource',
        },
      },
      summary: 'Get the connector source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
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
    '/connectors/:id_connector/sources/:id_source',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConnectorSourceSchema) } },
          description: 'Successful PUT on ConnectorSource resource',
        },
      },
      summary: 'Edit the provided connector source',
      tags: ['Connections', 'Banks', 'Providers'],
    }),
    validator(
      'param',
      v.object({
        id_connector: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id_source: v.pipe(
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
          auth_mechanism: v.pipe(
            v.string(),
            v.description('the authentication mechanism to use for this connector source'),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('to enable or disable connector source'),
          ),
          disabled_capabilities: v.pipe(
            v.string(),
            v.description('list (json format) of capabilities this source will be disabled for'),
          ),
          unavailable: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('to enable or disable the source (can only be edited by BI employees)'),
          ),
          unavailable_capabilities: v.pipe(
            v.string(),
            v.description('list (json format) of capabilities this source will be unavailable for'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
