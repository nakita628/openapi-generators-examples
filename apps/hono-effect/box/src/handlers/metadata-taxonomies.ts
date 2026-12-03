import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { MetadataTaxonomyLevelSchema } from '../components'

export const metadataTaxonomiesHandler = new Hono()
  .post(
    '/metadata_taxonomies',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'The taxonomy key. If it is not provided in the request body, it will be \ngenerated from the `displayName`. The `displayName` would be converted \nto lower case, and all spaces and non-alphanumeric characters replaced \nwith underscores.',
              jsonSchemaExamples: ['geography'],
            }),
          ),
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The display name of the taxonomy.',
            jsonSchemaExamples: ['Geography'],
          }),
          namespace: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The namespace of the metadata taxonomy to create.',
            jsonSchemaExamples: ['enterprise_123456'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({
            description: 'The display name of the taxonomy.',
            jsonSchemaExamples: ['Geography'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(MetadataTaxonomyLevelSchema).annotate({
          description: 'An array of metadata taxonomy levels to be created.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels/:level_index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          level_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.annotate({
            description: 'The display name of the taxonomy level.',
            jsonSchemaExamples: ['France'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the taxonomy level.',
              jsonSchemaExamples: ['French Republic'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:append',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.annotate({
            description: 'The display name of the taxonomy level.',
            jsonSchemaExamples: ['France'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the taxonomy level.',
              jsonSchemaExamples: ['French Republic'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/levels:trim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          parent: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ancestor: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          'include-total-result-count': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taxonomy_key: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.annotate({
            description: 'The display name of the taxonomy node.',
            jsonSchemaExamples: ['France'],
          }),
          level: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The level of the taxonomy node.',
            jsonSchemaExamples: [1],
          }),
          parentId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the parent taxonomy node. \nOmit this field for root-level nodes.',
              jsonSchemaExamples: ['99df4513-7102-4896-8228-94635ee9d330'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          node_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          node_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metadata_taxonomies/:namespace/:taxonomy_key/nodes/:node_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          taxonomy_key: Schema.String,
          node_id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The display name of the taxonomy node.',
              jsonSchemaExamples: ['France'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
