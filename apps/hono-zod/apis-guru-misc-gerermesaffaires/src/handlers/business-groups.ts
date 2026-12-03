import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const businessGroupsHandler = new Hono()
  .get(
    '/business-groups',
    sValidator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups',
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business-groups',
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Client Durand'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/all',
    sValidator('query', z.object({ Name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    sValidator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['private'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business-groups/:id/spaces/:spaceId',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Groups: z
          .union([z.literal('tax'), z.literal('wealth management'), z.literal('legal')])
          .meta({ examples: [['tax', 'legal']] })
          .exactOptional(),
        Role: z
          .enum(['collaborator', 'manager'])
          .meta({ examples: ['collaborator'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Logo: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['NIFHAZFA07GA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['toto.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        TemplateSpaceId: z
          .string()
          .meta({ examples: ['PKOJOFOFKAOKF'] })
          .exactOptional(),
        Type: z
          .enum(['enterprise', 'company', 'association'])
          .meta({ examples: ['company'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
