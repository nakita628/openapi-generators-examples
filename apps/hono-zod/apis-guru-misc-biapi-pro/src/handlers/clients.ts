import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clientsHandler = new Hono()
  .get('/clients', sValidator('query', z.object({ expand: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/clients',
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        config: z.string().meta({ description: 'custom config about the client' }).exactOptional(),
        generate_keys: z
          .stringbool()
          .meta({
            description:
              'if True, generate a rsa pair of keys so the client can be used to generate jwt user tokens (default: False)',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'name of client' }).exactOptional(),
        redirect_uris: z
          .string()
          .meta({ description: 'list of allowed redirect uris' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:id_client',
    sValidator(
      'param',
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:id_client',
    sValidator(
      'param',
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    sValidator(
      'form',
      z.object({
        config: z.string().meta({ description: 'custom config about the client' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'text to display as a default description' })
          .exactOptional(),
        description_banks: z
          .string()
          .meta({ description: 'text to display as a description for banks' })
          .exactOptional(),
        description_providers: z
          .string()
          .meta({ description: 'text to display as a description for providers' })
          .exactOptional(),
        generate_keys: z
          .stringbool()
          .meta({
            description:
              'set a rsa key pair for the client, which make it possible to generate a jwt user token using this client. No effect if the client already has a set of keys(default: False)',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'name of client' }).exactOptional(),
        primary_color: z
          .string()
          .meta({ description: 'hexadecimal code of the client primary color (e.g F45B9A)' })
          .exactOptional(),
        pro: z
          .stringbool()
          .meta({ description: 'Wether the client should display the company manager page' })
          .exactOptional(),
        redirect_uris: z
          .string()
          .meta({ description: 'list of allowed redirect uris' })
          .exactOptional(),
        secondary_color: z
          .string()
          .meta({ description: 'hexadecimal code of the client secondary color (e.g F45B9A)' })
          .exactOptional(),
        secret: z.stringbool().meta({ description: 'reset the secret' }).exactOptional(),
        update_config: z
          .stringbool()
          .meta({
            description:
              'update the custom information about the client instead of replacing the existing one (default: True)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:id_client',
    sValidator(
      'param',
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients/:id_client/logo',
    sValidator(
      'param',
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:id_client/logo',
    sValidator(
      'param',
      z.object({
        id_client: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
