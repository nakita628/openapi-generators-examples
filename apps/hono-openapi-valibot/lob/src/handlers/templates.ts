import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DateFilterSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  TmplIdSchema,
  VrsnIdSchema,
  TemplateHtmlSchema,
  EngineSchema,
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
    validator('param', v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    validator('json', TemplateVersionUpdatableSchema),
    validator(
      'form',
      v.partial(
        v.object({
          description: ResourceDescriptionSchema,
          engine: EngineSchema,
          required_vars: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
            ),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
      }),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema })),
    validator('json', TemplateVersionWritableSchema),
    validator(
      'form',
      v.object({
        description: v.optional(ResourceDescriptionSchema),
        html: TemplateHtmlSchema,
        engine: v.optional(EngineSchema),
        required_vars: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
            ),
          ),
        ),
      }),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema })),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema })),
    validator('json', TemplateUpdateSchema),
    validator('form', TemplateUpdateSchema),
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
    validator('param', v.object({ tmpl_id: TmplIdSchema })),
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
      }),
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
    validator('json', TemplateWritableSchema),
    validator(
      'form',
      v.object({
        description: v.optional(ResourceDescriptionSchema),
        html: TemplateHtmlSchema,
        metadata: v.optional(MetadataSchema),
        engine: v.optional(EngineSchema),
        required_vars: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
