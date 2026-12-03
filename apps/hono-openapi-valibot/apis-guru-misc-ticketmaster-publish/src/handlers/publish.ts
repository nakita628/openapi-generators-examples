import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish an attractions',
    }),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', AttractionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/attractions/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchAttraction',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on an attraction',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/attractions/:id/videos',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishAttractionVideos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a video on an attraction',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/entitlements',
    describeRoute({
      description: 'Since 2.0.0',
      operationId: 'publishEntitlements',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish entitlements on an entity',
    }),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', EntitlementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishEvent',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish an event',
    }),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', EventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/events/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchEvent',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on an event',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/events/:id/videos',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishEventVideos',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a video on an event',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', VideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/extensions',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishExtension',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish extension on an entity',
    }),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', ExtensionDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/publish/v2/venues',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'publishVenue',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a venue',
    }),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', VenueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/publish/v2/venues/:id',
    describeRoute({
      description: 'Since 1.0.0',
      operationId: 'patchVenue',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(IngestionResultSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Publish a patch on a venue',
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'tmps-correlation-id': v.optional(v.string(), '') })),
    validator('json', AugmentationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
