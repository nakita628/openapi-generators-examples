import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AddressSchema, ProfileSchema, ProspectSchema, SchemaSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    tbValidator(
      'query',
      Type.Object({
        ttl: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', ProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        alternativeKey: Type.Optional(Type.String({ examples: ['email'] })),
        ttl: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        birthDate: Type.Optional(Type.Unknown()),
        document: Type.Optional(Type.Unknown()),
        documentType: Type.Optional(Type.Unknown()),
        email: Type.Optional(Type.Unknown()),
        firstName: Type.Optional(Type.Unknown()),
        lastName: Type.Optional(Type.Unknown()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        administrativeAreaLevel1: Type.Optional(Type.Unknown()),
        countryCode: Type.Optional(Type.Unknown()),
        countryName: Type.Optional(Type.Unknown()),
        locality: Type.Optional(Type.Unknown()),
        localityAreaLevel1: Type.Optional(Type.Unknown()),
        postalCode: Type.Optional(Type.Unknown()),
        route: Type.Optional(Type.Unknown()),
        streetNumber: Type.Optional(Type.Unknown()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reason: Type.String({ examples: ['data-validation'] }),
        alternativeKey: Type.Optional(Type.String({ examples: ['email'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        addressVersionId: Type.String({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reason: Type.String({ examples: ['data-validation'] }),
        alternativeKey: Type.Optional(Type.String({ examples: ['email'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: Type.String({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        addressVersionId: Type.String({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reason: Type.String({ examples: ['data-validation'] }),
        alternativeKey: Type.Optional(Type.String({ examples: ['email'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ alternativeKey: Type.Optional(Type.String({ examples: ['email'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        reason: Type.String({ examples: ['data-validation'] }),
        alternativeKey: Type.Optional(Type.String({ examples: ['email'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        profileVersionId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    tbValidator(
      'param',
      Type.Object({
        profileId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        profileVersionId: Type.String({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    ),
    tbValidator('query', Type.Object({ reason: Type.String({ examples: ['data-validation'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/prospects',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', ProspectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    tbValidator(
      'param',
      Type.Object({
        prospectId: Type.String({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    tbValidator(
      'param',
      Type.Object({
        prospectId: Type.String({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    tbValidator(
      'param',
      Type.Object({
        prospectId: Type.String({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', Type.Any()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    tbValidator(
      'param',
      Type.Object({
        prospectId: Type.String({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    ),
    tbValidator('query', Type.Object({ reason: Type.String({ examples: ['data-validation'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
