import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const objectsHandler = new Hono()
  .get('/objects/:object_id', sValidator('param', type({ object_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/objects/:object_id',
    sValidator(
      'json',
      type({
        'expand?': type('boolean').describe(
          'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
        ),
        'passports?': type('string[]').describe(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/objects/:object_id', (c) => { throw new Error('Not implemented') })
  .post(
    '/objects',
    sValidator(
      'query',
      type({
        'expand?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'passports?': type('string[]').describe(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
        'bulk_object_ids?': type('string[]').describe('An array of ObjectIDs.'),
      }).describe('The object that contains the DRS object IDs array'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/objects',
    sValidator(
      'json',
      type({ 'bulk_object_ids?': type('string[]').describe('An array of ObjectIDs.') }).describe(
        'The object that contains the DRS object IDs array',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_id/access/:access_id',
    sValidator('param', type({ access_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id/access/:access_id',
    sValidator(
      'json',
      type({
        'passports?': type('string[]').describe(
          'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/access',
    sValidator(
      'json',
      type({
        'passports?': 'string[]',
        'bulk_object_access_ids?': type(
          type({
            'bulk_object_id?': type('string').describe('DRS object ID'),
            'bulk_access_ids?': type('string[]').describe('DRS object access ID'),
          }),
        ).array(),
      }).describe('The object that contains object_id/access_id tuples'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
