import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  TemplateErrorResponse,
  PostTemplateVersionResponse,
  TemplateVersionDeletedResponse,
  AllTemplateVersionsResponse,
  TemplateDeletedResponse,
  AllTemplatesResponse,
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:tmpl_id/versions/:vrsn_id',
    describeRoute({
      operationId: 'template_version_retrieve',
      summary: 'Retrieve',
      description: 'Retrieves the template version with the given template and version ids.',
      tags: ['Template Versions'],
      responses: {
        '200': {
          description: 'Returns the template version with the given template and version ids.',
          content: { $ref: '#/components/mediaTypes/template_version' },
        },
        default: TemplateErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    describeRoute({
      operationId: 'template_version_update',
      summary: 'Update',
      description: 'Updates the template version with the given template and version ids.',
      tags: ['Template Versions'],
      responses: { '200': PostTemplateVersionResponse, default: TemplateErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(TemplateVersionUpdatableSchema)),
    validator(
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
    describeRoute({
      operationId: 'template_version_delete',
      summary: 'Delete',
      description:
        "Permanently deletes a template version. A template's `published_version` can not be deleted.",
      tags: ['Template Versions'],
      responses: { '200': TemplateVersionDeletedResponse, default: TemplateErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id/versions',
    describeRoute({
      operationId: 'template_versions_list',
      summary: 'List',
      description:
        'Returns a list of template versions for the given template ID. The template versions are sorted by creation date, with the most recently created appearing first.\n',
      tags: ['Template Versions'],
      responses: { '200': AllTemplateVersionsResponse, default: TemplateErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    validator(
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
    describeRoute({
      operationId: 'create_template_version',
      summary: 'Create',
      description: 'Creates a new template version attached to the specified template.',
      tags: ['Template Versions'],
      responses: { '200': PostTemplateVersionResponse, default: TemplateErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(TemplateVersionWritableSchema)),
    validator(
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
    describeRoute({
      operationId: 'template_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing template. You need only supply the unique template identifier that was returned upon template creation.',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'Returns a template object',
          content: { $ref: '#/components/mediaTypes/template' },
        },
        default: TemplateErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id',
    describeRoute({
      operationId: 'template_update',
      summary: 'Update',
      description:
        "Updates the description and/or published version of the template with the given id. To update the template's html, create a new version of the template.",
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'Returns the updated template object',
          headers: {
            'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
            'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
            'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
          },
          content: { $ref: '#/components/mediaTypes/template' },
        },
        default: TemplateErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(TemplateUpdateSchema)),
    validator('form', Schema.toStandardSchemaV1(TemplateUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id',
    describeRoute({
      operationId: 'template_delete',
      summary: 'Delete',
      description:
        'Permanently deletes a template. Deleting a template also deletes its associated versions. Deleted templates can not be used to create postcard, letter, or check resources.',
      tags: ['Templates'],
      responses: { '200': TemplateDeletedResponse, default: TemplateErrorResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tmpl_id: TmplIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    describeRoute({
      operationId: 'templates_list',
      summary: 'List',
      description:
        'Returns a list of your templates. The templates are returned sorted by creation date, with the most recently created templates appearing first.',
      tags: ['Templates'],
      responses: { '200': AllTemplatesResponse, default: TemplateErrorResponse },
    }),
    validator(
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
    describeRoute({
      operationId: 'create_template',
      summary: 'Create',
      description:
        'Creates a new template for use with the Print & Mail API. In Live mode, you can only have as many non-deleted templates as allotted in your current <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>. If you attempt to create a template past your limit, you will receive a `403` error. There is no limit in Test mode.',
      tags: ['Templates'],
      responses: {
        '200': {
          description: 'Returns a template object',
          headers: {
            'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
            'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
            'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
          },
          content: { $ref: '#/components/mediaTypes/template' },
        },
        default: TemplateErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplateWritableSchema)),
    validator(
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
