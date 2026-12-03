import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const connectorsHandler = new Hono()
  .get(
    '/connectors',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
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
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/logos',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connectors/:id_connector/logos',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/logos/main',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/logos/thumbnail',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/logos/:id_logo',
    sValidator(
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
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connectors/:id_connector/logos/:id_logo',
    sValidator(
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
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/sources',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/sources',
    sValidator(
      'param',
      z.object({
        id_connector: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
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
    sValidator(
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
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connectors/:id_connector/sources/:id_source',
    sValidator(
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
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/connectors/:id_connector/sources/:id_source',
    sValidator(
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
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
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
