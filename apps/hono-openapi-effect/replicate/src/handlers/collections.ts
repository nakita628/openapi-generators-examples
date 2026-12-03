import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SchemasCollectionResponseSchema,
  SchemasPaginatedCollectionResponseSchema,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/collections\n```\n\nThe response will be a paginated JSON list of collection objects:\n\n```json\n{\n  "next": "null",\n  "previous": null,\n  "results": [\n    {\n      "name": "Super resolution",\n      "slug": "super-resolution",\n      "description": "Upscaling models that create high-quality images from low-quality images."\n    }\n  ]\n}\n```\n',
      operationId: 'collections.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasPaginatedCollectionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List collections of models',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_slug',
    describeRoute({
      description:
        'Example cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/collections/super-resolution\n```\n\nThe response will be a collection object with a nested list of the models in that collection:\n\n```json\n{\n  "name": "Super resolution",\n  "slug": "super-resolution",\n  "description": "Upscaling models that create high-quality images from low-quality images.",\n  "full_description": "## Overview\\n\\nThese models generate high-quality images from low-quality images. Many of these models are based on **advanced upscaling techniques**.\\n\\n### Key Features\\n\\n- Enhance image resolution\\n- Restore fine details\\n- Improve overall image quality",\n  "models": [...]\n}\n```\n',
      operationId: 'collections.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SchemasCollectionResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get a collection of models',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
