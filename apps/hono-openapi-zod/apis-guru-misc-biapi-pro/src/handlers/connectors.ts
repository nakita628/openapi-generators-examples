import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  connectors: z.array(ConnectorSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        hidden: z
          .stringbool()
          .meta({ description: 'to enable  or disable connector (bank or provider)' })
          .exactOptional(),
      }),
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
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        comment: z.string().meta({ description: 'Optionnal comment' }).exactOptional(),
        email: z.string().meta({ description: 'Email of the user' }).exactOptional(),
        login: z.string().meta({ description: 'Users login' }),
        name: z.string().meta({ description: 'Name of the bank or provider' }),
        password: z.string().meta({ description: 'Users password' }),
        sendmail: z
          .stringbool()
          .meta({ description: 'if set, send an email to user' })
          .exactOptional(),
        types: z
          .string()
          .meta({ description: 'Type of connector, eg. banks or providers' })
          .exactOptional(),
        url: z.string().meta({ description: 'Url of the bank' }).exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        auth_mechanism: z
          .string()
          .meta({ description: 'the authentication mechanism to use for this connector' })
          .exactOptional(),
        hidden: z
          .stringbool()
          .meta({ description: 'to enable  or disable connector (bank or provider)' })
          .exactOptional(),
        id_categories: z
          .string()
          .meta({
            description:
              'one or several comma separated categories to map to the given connector (or null to map no category)',
          })
          .exactOptional(),
        sync_frequency: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'Allows you to overload global sync_frequency param' })
          .exactOptional(),
      }),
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
                z.object({
                  connectorlogos: z.array(ConnectorLogoSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  connectorlogos: z.array(ConnectorLogoSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  connectorlogos: z.array(ConnectorLogoSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_logo: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_logo: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  sources: z.array(ConnectorSourceSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        disabled_capabilities: z
          .string()
          .meta({
            description: 'list (json format) of capabilities the sources will be disabled for',
          })
          .exactOptional(),
        unavailable_capabilities: z
          .string()
          .meta({
            description: 'list (json format) of capabilities the sources will be unavailable for',
          })
          .exactOptional(),
      }),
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
                z.object({
                  source_fields: z.array(ConnectorSourceFieldSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_connector_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id_source: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        auth_mechanism: z
          .string()
          .meta({ description: 'the authentication mechanism to use for this connector source' })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'to enable or disable connector source' })
          .exactOptional(),
        disabled_capabilities: z
          .string()
          .meta({
            description: 'list (json format) of capabilities this source will be disabled for',
          })
          .exactOptional(),
        unavailable: z
          .stringbool()
          .meta({
            description: 'to enable or disable the source (can only be edited by BI employees)',
          })
          .exactOptional(),
        unavailable_capabilities: z
          .string()
          .meta({
            description: 'list (json format) of capabilities this source will be unavailable for',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
