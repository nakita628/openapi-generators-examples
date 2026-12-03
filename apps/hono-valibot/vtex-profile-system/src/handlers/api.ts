import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AddressSchema, ProfileSchema, ProspectSchema, SchemaSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    sValidator(
      'query',
      v.partial(
        v.object({
          ttl: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [365] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', ProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })),
          ttl: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [365] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          birthDate: v.unknown(),
          document: v.unknown(),
          documentType: v.unknown(),
          email: v.unknown(),
          firstName: v.unknown(),
          lastName: v.unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          administrativeAreaLevel1: v.unknown(),
          countryCode: v.unknown(),
          countryName: v.unknown(),
          locality: v.unknown(),
          localityAreaLevel1: v.unknown(),
          postalCode: v.unknown(),
          route: v.unknown(),
          streetNumber: v.unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        addressVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        addressVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ alternativeKey: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        profileVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    sValidator(
      'param',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        profileVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/prospects',
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', ProspectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', v.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    sValidator(
      'param',
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({ reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
