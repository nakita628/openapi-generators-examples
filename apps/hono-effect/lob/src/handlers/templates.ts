import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DateFilterSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  TmplIdSchema,
  VrsnIdSchema,
  TemplateHtmlSchema,
  TemplateVersionWritableSchema,
  TemplateVersionUpdatableSchema,
  TemplateUpdateSchema,
  TemplateWritableSchema,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateVersionUpdatableSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(ResourceDescriptionSchema),
          engine: Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('legacy')))
            .annotate({
              description:
                "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
            }),
          required_vars: Schema.optionalKey(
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
            ).annotate({
              description:
                'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(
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
          date_created: Schema.optionalKey(DateFilterSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TemplateVersionWritableSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(ResourceDescriptionSchema),
          html: TemplateHtmlSchema,
          engine: Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('legacy')))
            .annotate({
              description:
                "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
            }),
          required_vars: Schema.optionalKey(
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
            ).annotate({
              description:
                'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(TemplateUpdateSchema)),
    sValidator('form', Schema.toStandardSchemaV1(TemplateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(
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
          date_created: Schema.optionalKey(DateFilterSchema),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    sValidator('json', Schema.toStandardSchemaV1(TemplateWritableSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(ResourceDescriptionSchema),
          html: TemplateHtmlSchema,
          metadata: Schema.optionalKey(MetadataSchema),
          engine: Schema.NullOr(Schema.Literals(['legacy', 'handlebars']))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('legacy')))
            .annotate({
              description:
                "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
            }),
          required_vars: Schema.optionalKey(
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
            ).annotate({
              description:
                'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
