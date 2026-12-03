import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import {
  AttractionSchema,
  AugmentationDataSchema,
  EntitlementSchema,
  EventSchema,
  ExtensionDataSchema,
  VenueSchema,
  VideoSchema,
} from '../components'

export const publishHandler = new Hono()
  .post(
    '/publish/v2/attractions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttractionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExtensionDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VenueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
