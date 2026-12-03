import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddressSchema, ProfileSchema, ProspectSchema, SchemaSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    sValidator(
      'query',
      z.object({
        ttl: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [365] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', ProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
        ttl: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [365] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        birthDate: z.unknown().exactOptional(),
        document: z.unknown().exactOptional(),
        documentType: z.unknown().exactOptional(),
        email: z.unknown().exactOptional(),
        firstName: z.unknown().exactOptional(),
        lastName: z.unknown().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        administrativeAreaLevel1: z.unknown().exactOptional(),
        countryCode: z.unknown().exactOptional(),
        countryName: z.unknown().exactOptional(),
        locality: z.unknown().exactOptional(),
        localityAreaLevel1: z.unknown().exactOptional(),
        postalCode: z.unknown().exactOptional(),
        route: z.unknown().exactOptional(),
        streetNumber: z.unknown().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        addressVersionId: z.string().meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        addressVersionId: z.string().meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        profileVersionId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    sValidator(
      'param',
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        profileVersionId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    sValidator('query', z.object({ reason: z.string().meta({ examples: ['data-validation'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/prospects',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', ProspectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    sValidator(
      'param',
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    sValidator('query', z.object({ reason: z.string().meta({ examples: ['data-validation'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
