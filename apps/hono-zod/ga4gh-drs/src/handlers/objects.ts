import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const objectsHandler = new Hono()
  .get('/objects/:object_id', sValidator('param', z.object({ object_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/objects/:object_id',
    sValidator(
      'json',
      z.object({
        expand: z
          .boolean()
          .meta({
            description:
              'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
            examples: [false],
          })
          .exactOptional(),
        passports: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
          )
          .meta({
            description:
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/objects/:object_id', (c) => { throw new Error('Not implemented') })
  .post(
    '/objects',
    sValidator('query', z.object({ expand: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          passports: z
            .array(
              z
                .string()
                .meta({
                  examples: [
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                  ],
                }),
            )
            .meta({
              description:
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            })
            .exactOptional(),
          bulk_object_ids: z
            .array(z.string())
            .meta({ description: 'An array of ObjectIDs.' })
            .exactOptional(),
        })
        .meta({ description: 'The object that contains the DRS object IDs array' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/objects',
    sValidator(
      'json',
      z
        .object({
          bulk_object_ids: z
            .array(z.string())
            .meta({ description: 'An array of ObjectIDs.' })
            .exactOptional(),
        })
        .meta({ description: 'The object that contains the DRS object IDs array' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_id/access/:access_id',
    sValidator('param', z.object({ access_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id/access/:access_id',
    sValidator(
      'json',
      z.object({
        passports: z
          .array(
            z
              .string()
              .meta({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
          )
          .meta({
            description:
              'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/access',
    sValidator(
      'json',
      z
        .object({
          passports: z.array(z.string()).exactOptional(),
          bulk_object_access_ids: z
            .array(
              z.object({
                bulk_object_id: z.string().meta({ description: 'DRS object ID' }).exactOptional(),
                bulk_access_ids: z
                  .array(z.string())
                  .meta({ description: 'DRS object access ID' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The object that contains object_id/access_id tuples' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
