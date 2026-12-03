import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const publishHandler = new Hono()
  .post(
    '/publish/v2/attractions',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishAttraction',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish an attractions',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AttractionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchAttraction',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on an attraction',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishAttractionVideos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a video on an attraction',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    describeRoute({
      description: 'Since 2.0.0',
      operationId: 'publishEntitlements',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish entitlements on an entity',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(EntitlementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishEvent',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish an event',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(EventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchEvent',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on an event',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishEventVideos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a video on an event',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(VideoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishExtension',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish extension on an entity',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExtensionDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishVenue',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a venue',
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(VenueSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchVenue',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(IngestionResultSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on a venue',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'tmps-correlation-id': Type.Optional(Type.String({ default: '' })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AugmentationDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
