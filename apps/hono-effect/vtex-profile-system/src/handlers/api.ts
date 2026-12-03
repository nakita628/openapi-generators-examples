import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AddressSchema, ProfileSchema, ProspectSchema, SchemaSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/storage/profile-system/profiles',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ttl: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [365] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/storage/profile-system/profiles/schema',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          ttl: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [365] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          birthDate: Schema.optionalKey(Schema.Unknown),
          document: Schema.optionalKey(Schema.Unknown),
          documentType: Schema.optionalKey(Schema.Unknown),
          email: Schema.optionalKey(Schema.Unknown),
          firstName: Schema.optionalKey(Schema.Unknown),
          lastName: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/addresses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddressSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          administrativeAreaLevel1: Schema.optionalKey(Schema.Unknown),
          countryCode: Schema.optionalKey(Schema.Unknown),
          countryName: Schema.optionalKey(Schema.Unknown),
          locality: Schema.optionalKey(Schema.Unknown),
          localityAreaLevel1: Schema.optionalKey(Schema.Unknown),
          postalCode: Schema.optionalKey(Schema.Unknown),
          route: Schema.optionalKey(Schema.Unknown),
          streetNumber: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          addressVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/addresses/:addressId/versions/:addressVersionId/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          addressVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/profiles/:profileId/purchase-info',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/purchase-info/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          profileVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/profiles/:profileId/versions/:profileVersionId/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          profileVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/storage/profile-system/prospects',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProspectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/storage/profile-system/prospects/:prospectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/storage/profile-system/prospects/:prospectId/unmask',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
