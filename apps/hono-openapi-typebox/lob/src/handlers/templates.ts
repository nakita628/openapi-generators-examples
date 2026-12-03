import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DateFilterSchema,
  MetadataSchema,
  TmplIdSchema,
  VrsnIdSchema,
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
      toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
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
      toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    ),
    validator('json', toStandardSchemaV1(TemplateVersionUpdatableSchema)),
    validator('form', toStandardSchemaV1(TemplateVersionUpdatableSchema)),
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
      toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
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
    validator('param', toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          include: Type.Optional(Type.Array(Type.String())),
          date_created: Type.Optional(DateFilterSchema),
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
    validator('param', toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema }))),
    validator('json', toStandardSchemaV1(TemplateVersionWritableSchema)),
    validator('form', toStandardSchemaV1(TemplateVersionWritableSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema }))),
    validator('json', toStandardSchemaV1(TemplateUpdateSchema)),
    validator('form', toStandardSchemaV1(TemplateUpdateSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ tmpl_id: TmplIdSchema }))),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          include: Type.Optional(Type.Array(Type.String())),
          date_created: Type.Optional(DateFilterSchema),
          metadata: Type.Optional(MetadataSchema),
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
    validator('json', toStandardSchemaV1(TemplateWritableSchema)),
    validator('form', toStandardSchemaV1(TemplateWritableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
