import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AttractionSchema,
  AugmentationDataSchema,
  EntitlementSchema,
  EventSchema,
  ExtensionDataSchema,
  IngestionResultSchema,
  VenueSchema,
  VideoSchema,
} from '../components'

export const publishHandler = new Hono()
  .post(
    '/publish/v2/attractions',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishAttraction',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish an attractions',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AttractionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchAttraction',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on an attraction',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishAttractionVideos',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish a video on an attraction',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    describeRoute({
      description: 'Since 2.0.0',
      operationId: 'publishEntitlements',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish entitlements on an entity',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EntitlementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishEvent',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish an event',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchEvent',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on an event',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishEventVideos',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish a video on an event',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishExtension',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish extension on an entity',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExtensionDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishVenue',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish a venue',
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VenueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchVenue',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(IngestionResultSchema)) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on a venue',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'tmps-correlation-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
