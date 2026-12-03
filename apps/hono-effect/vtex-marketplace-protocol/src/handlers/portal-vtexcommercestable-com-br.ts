import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { VtexMapperRegistrationSchema, SendCategoryMappingToVtexMapperSchema } from '../components'

export const portalVtexcommercestableComBrHandler = new Hono()
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456789'))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendCategoryMappingToVtexMapperSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ an: Schema.String.annotate({ jsonSchemaExamples: ['accountName'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VtexMapperRegistrationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
