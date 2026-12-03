import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    sValidator('param', v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    sValidator('json', TemplateVersionUpdatableSchema),
    sValidator(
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
    sValidator('param', v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:tmpl_id/versions',
    sValidator('param', v.object({ tmpl_id: TmplIdSchema })),
    sValidator(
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
    sValidator('param', v.object({ tmpl_id: TmplIdSchema })),
    sValidator('json', TemplateVersionWritableSchema),
    sValidator(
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
  .get('/templates/:tmpl_id', sValidator('param', v.object({ tmpl_id: TmplIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:tmpl_id',
    sValidator('param', v.object({ tmpl_id: TmplIdSchema })),
    sValidator('json', TemplateUpdateSchema),
    sValidator('form', TemplateUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:tmpl_id',
    sValidator('param', v.object({ tmpl_id: TmplIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates',
    sValidator(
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
    sValidator('json', TemplateWritableSchema),
    sValidator(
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
