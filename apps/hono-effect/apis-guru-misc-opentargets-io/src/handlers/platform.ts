import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const platformHandler = new Hono()
  .get('/platform/docs', (c) => { throw new Error('Not implemented') })
  .get('/platform/docs/swagger-ui', (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/private/autocomplete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/besthitsearch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/disease',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/disease/:disease',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ disease: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ DRUG_ID: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ drug_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/eco/:ECO_ID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ECO_ID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/enrichment/targets',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/quicksearch',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ q: Schema.String, size: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/relation',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"subject":["gene1", "gene2"]}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/disease/:disease',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ disease: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/target/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/expression',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ gene: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target/expression',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"gene":["gene1", "gene2"]}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/:target',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/association',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/association/filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.optionalKey(Schema.String),
          disease: Schema.optionalKey(Schema.String),
          therapeutic_area: Schema.optionalKey(Schema.String),
          datasource: Schema.optionalKey(Schema.String),
          datatype: Schema.optionalKey(Schema.String),
          pathway: Schema.optionalKey(Schema.String),
          target_class: Schema.optionalKey(Schema.String),
          uniprotkw: Schema.optionalKey(Schema.String),
          direct: Schema.optionalKey(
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
          datastructure: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          facets: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          scorevalue_min: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          scorevalue_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          scorevalue_types: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          format: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/association/filter',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"target":["target1", "target2"]}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['{"id":["id1", "id2"]}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence/filter',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.optionalKey(Schema.String),
          disease: Schema.optionalKey(Schema.String),
          'data source': Schema.optionalKey(Schema.String),
          datatype: Schema.optionalKey(Schema.String),
          pathway: Schema.optionalKey(Schema.String),
          uniprotkw: Schema.optionalKey(Schema.String),
          datastructure: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          scorevalue_min: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          scorevalue_max: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          sort: Schema.optionalKey(Schema.String),
          size: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          format: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence/filter',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          size: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/public/utils/metrics', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/ping', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/stats', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/therapeuticareas', (c) => { throw new Error('Not implemented') })
  .get('/platform/public/utils/version', (c) => { throw new Error('Not implemented') })
  .get('/platform/swagger', (c) => { throw new Error('Not implemented') })
