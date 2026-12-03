import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const objectsHandler = new Hono()
  .get(
    '/objects/:object_id',
    tbValidator('param', Type.Object({ object_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id',
    tbValidator(
      'json',
      Type.Object({
        expand: Type.Optional(
          Type.Boolean({
            description:
              'If false and the object_id refers to a bundle, then the ContentsObject array contains only those objects directly contained in the bundle. That is, if the bundle contains other bundles, those other bundles are not recursively included in the result.\nIf true and the object_id refers to a bundle, then the entire set of objects in the bundle is expanded. That is, if the bundle contains other bundles, then those other bundles are recursively expanded and included in the result. Recursion continues through the entire sub-tree of the bundle.\nIf the object_id refers to a blob, then the query parameter is ignored.',
            examples: [false],
          }),
        ),
        passports: Type.Optional(
          Type.Array(
            Type.String({
              examples: [
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
              ],
            }),
            {
              description:
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/objects/:object_id', (c) => { throw new Error('Not implemented') })
  .post(
    '/objects',
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          passports: Type.Optional(
            Type.Array(
              Type.String({
                examples: [
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
                ],
              }),
              {
                description:
                  'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
              },
            ),
          ),
          bulk_object_ids: Type.Optional(
            Type.Array(Type.String(), { description: 'An array of ObjectIDs.' }),
          ),
        },
        { description: 'The object that contains the DRS object IDs array' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/objects',
    tbValidator(
      'json',
      Type.Object(
        {
          bulk_object_ids: Type.Optional(
            Type.Array(Type.String(), { description: 'An array of ObjectIDs.' }),
          ),
        },
        { description: 'The object that contains the DRS object IDs array' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/:object_id/access/:access_id',
    tbValidator('param', Type.Object({ access_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/:object_id/access/:access_id',
    tbValidator(
      'json',
      Type.Object({
        passports: Type.Optional(
          Type.Array(
            Type.String({
              examples: [
                'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJnYTRnaF9wYXNzcG9ydF92MSI6W119.JJ5rN0ktP0qwyZmIPpxmF_p7JsxAZH6L6brUxtad3CM',
              ],
            }),
            {
              description:
                'the encoded JWT GA4GH Passport that contains embedded Visas.  The overall JWT is signed as are the individual Passport Visas.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/access',
    tbValidator(
      'json',
      Type.Object(
        {
          passports: Type.Optional(Type.Array(Type.String())),
          bulk_object_access_ids: Type.Optional(
            Type.Array(
              Type.Object({
                bulk_object_id: Type.Optional(Type.String({ description: 'DRS object ID' })),
                bulk_access_ids: Type.Optional(
                  Type.Array(Type.String(), { description: 'DRS object access ID' }),
                ),
              }),
            ),
          ),
        },
        { description: 'The object that contains object_id/access_id tuples' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
