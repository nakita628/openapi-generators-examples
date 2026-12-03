import { t, type UnwrapSchema } from 'elysia'
import {
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
  TemplateSchema,
  TemplateVersionSchema,
} from '../../components/schemas'

export const TemplatesModel = {
  template_version_retrieveParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
    vrsn_id: t.String({
      pattern: '^vrsn_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `vrsn_`.',
    }),
  }),
  template_version_updateParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
    vrsn_id: t.String({
      pattern: '^vrsn_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `vrsn_`.',
    }),
  }),
  template_version_deleteParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
    vrsn_id: t.String({
      pattern: '^vrsn_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `vrsn_`.',
    }),
  }),
  template_versions_listParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
  }),
  template_versions_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
  }),
  template_versions_listResponse200: t.Intersect([
    ListSchema,
    t.Object({
      data: t.Optional(
        t.Array(TemplateVersionSchema, { description: 'list of template versions' }),
      ),
    }),
  ]),
  create_template_versionParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
  }),
  template_retrieveParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
  }),
  template_updateParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
  }),
  template_deleteParams: t.Object({
    tmpl_id: t.String({
      pattern: '^tmpl_[a-zA-Z0-9]+$',
      description:
        'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
    }),
  }),
  templates_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
    metadata: t.Optional(MetadataSchema),
  }),
  templates_listResponse200: t.Intersect([
    ListSchema,
    t.Object({ data: t.Optional(t.Array(TemplateSchema, { description: 'list of templates' })) }),
  ]),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
