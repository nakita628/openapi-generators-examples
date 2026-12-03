import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const objectsHandler = new Hono()
  .get('/objects/:object_id', sValidator('param', v.object({ object_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/objects/:object_id',
    sValidator(
      'json',
      v.partial(
        v.object({
          expand: v.pipe(
            v.boolean(),
            v.description(
              'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
            ),
            v.metadata({ examples: [false] }),
          ),
          passports: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                  ],
                }),
              ),
            ),
            v.description(
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/objects/:object_id', (c) => { throw new Error('Not implemented') })
  .post(
    '/objects',
    sValidator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            passports: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                    ],
                  }),
                ),
              ),
              v.description(
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
              ),
            ),
            bulk_object_ids: v.pipe(v.array(v.string()), v.description('An array of ObjectIDs.')),
          }),
        ),
        v.description('The object that contains the DRS object IDs array'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/objects',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            bulk_object_ids: v.pipe(v.array(v.string()), v.description('An array of ObjectIDs.')),
          }),
        ),
        v.description('The object that contains the DRS object IDs array'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_id/access/:access_id',
    sValidator('param', v.object({ access_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id/access/:access_id',
    sValidator(
      'json',
      v.partial(
        v.object({
          passports: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                  ],
                }),
              ),
            ),
            v.description(
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/access',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            passports: v.array(v.string()),
            bulk_object_access_ids: v.array(
              v.partial(
                v.object({
                  bulk_object_id: v.pipe(v.string(), v.description('DRS object ID')),
                  bulk_access_ids: v.pipe(
                    v.array(v.string()),
                    v.description('DRS object access ID'),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.description('The object that contains object_id/access_id tuples'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
