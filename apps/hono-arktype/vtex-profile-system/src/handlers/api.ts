import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddressSchema, ProfileSchema, ProspectSchema, SchemaSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    sValidator(
      'query',
      type({
        'ttl?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', ProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', SchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator('param', type({ profileId: 'string' })),
    sValidator(
      'query',
      type({
        'alternativeKey?': 'string',
        'ttl?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'birthDate?': 'unknown',
        'document?': 'unknown',
        'documentType?': 'unknown',
        'email?': 'unknown',
        'firstName?': 'unknown',
        'lastName?': 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', AddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator('param', type({ profileId: 'string', addressId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator('param', type({ profileId: 'string', addressId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator('param', type({ profileId: 'string', addressId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'administrativeAreaLevel1?': 'unknown',
        'countryCode?': 'unknown',
        'countryName?': 'unknown',
        'locality?': 'unknown',
        'localityAreaLevel1?': 'unknown',
        'postalCode?': 'unknown',
        'route?': 'unknown',
        'streetNumber?': 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    sValidator('param', type({ profileId: 'string', addressId: 'string' })),
    sValidator('query', type({ reason: 'string', 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    sValidator(
      'param',
      type({ profileId: 'string', addressId: 'string', addressVersionId: 'string' }),
    ),
    sValidator('query', type({ reason: 'string', 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    sValidator(
      'param',
      type({ profileId: 'string', addressId: 'string', addressVersionId: 'string' }),
    ),
    sValidator('query', type({ reason: 'string', 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    sValidator('param', type({ profileId: 'string' })),
    sValidator('query', type({ reason: 'string', 'alternativeKey?': 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    sValidator('param', type({ profileId: 'string', profileVersionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    sValidator('param', type({ profileId: 'string', profileVersionId: 'string' })),
    sValidator('query', type({ reason: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/prospects',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', ProspectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator('param', type({ prospectId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator('param', type({ prospectId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator('param', type({ prospectId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    sValidator('param', type({ prospectId: 'string' })),
    sValidator('query', type({ reason: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
