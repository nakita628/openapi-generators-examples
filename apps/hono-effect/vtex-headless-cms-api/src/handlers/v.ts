import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const vHandler = new Hono()
  .get(
    '/_v/cms/api/:builderId/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ builderId: Schema.String.annotate({ jsonSchemaExamples: ['faststore'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          builderId: Schema.String.annotate({ jsonSchemaExamples: ['faststore'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['plp'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'],
            }),
          ),
          releaseId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6196c277c6dce15f9709a2a7'] }),
          ),
          'filters[{field}]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['published'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_v/cms/api/:builderId/:content-type/:document-id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          builderId: Schema.String.annotate({ jsonSchemaExamples: ['faststore'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['plp'] }),
          'document-id': Schema.String.annotate({
            jsonSchemaExamples: ['5af643b5-9a6d-48f2-9b34-919dd762c908'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['e7263fc8-bc68-4052-9e25-dd5a2572d3bb'],
            }),
          ),
          releaseId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6196c277c6dce15f9709a2a7'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
