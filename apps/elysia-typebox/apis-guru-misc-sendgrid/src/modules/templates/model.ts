import { t, type UnwrapSchema } from 'elysia'
import { MetadataSchema, TransactionalTemplatesTemplateLeanSchema } from '../../components/schemas'

export const TemplatesModel = {
  GET_templatesQuery: t.Object({
    generations: t.Optional(
      t.UnionEnum(['legacy', 'dynamic', 'legacy,dynamic'], { default: 'legacy' }),
    ),
    page_size: t.Number({ minimum: 1, maximum: 200 }),
    page_token: t.Optional(t.String()),
  }),
  GET_templatesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_templatesResponse200: t.Object({
    _metadata: t.Optional(MetadataSchema),
    result: t.Optional(t.Array(TransactionalTemplatesTemplateLeanSchema, { description: '' })),
  }),
  GET_templatesResponse400: t.Object({
    errors: t.Optional(
      t.Array(
        t.Object({
          '': t.Optional(t.String()),
          error_id: t.Optional(t.String()),
          message: t.Optional(t.String()),
        }),
      ),
    ),
  }),
  POST_templatesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POST_templatesBody: t.Object(
    {
      generation: t.Optional(
        t.UnionEnum(['legacy', 'dynamic'], {
          description: 'Defines whether the template supports dynamic replacement.',
          default: 'legacy',
        }),
      ),
      name: t.String({
        maxLength: 100,
        description: 'The name for the new transactional template.',
      }),
    },
    { example: { generation: 'dynamic', name: 'example_name' } },
  ),
  GETTemplatesTemplateIdParams: t.Object({ template_id: t.String() }),
  GETTemplatesTemplateIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTTemplatesTemplateIdParams: t.Object({ template_id: t.String() }),
  POSTTemplatesTemplateIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTTemplatesTemplateIdBody: t.Object(
    {
      name: t.Optional(
        t.String({ maxLength: 100, description: 'The name for the new transactional template.' }),
      ),
    },
    { example: { name: 'example_name' } },
  ),
  DELETETemplatesTemplateIdParams: t.Object({ template_id: t.String() }),
  DELETETemplatesTemplateIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETETemplatesTemplateIdResponse204: t.Object({}),
  PATCHTemplatesTemplateIdParams: t.Object({ template_id: t.String() }),
  PATCHTemplatesTemplateIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTemplatesTemplateIdBody: t.Object(
    {
      name: t.Optional(
        t.String({ maxLength: 100, description: 'The name of the transactional template.' }),
      ),
    },
    { example: { name: 'new_example_name' } },
  ),
  POSTTemplatesTemplateIdVersionsParams: t.Object({ template_id: t.String({ format: 'uuid' }) }),
  POSTTemplatesTemplateIdVersionsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETTemplatesTemplateIdVersionsVersionIdParams: t.Object({
    template_id: t.String({ format: 'uuid' }),
    version_id: t.String({ format: 'uuid' }),
  }),
  GETTemplatesTemplateIdVersionsVersionIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETETemplatesTemplateIdVersionsVersionIdParams: t.Object({
    template_id: t.String({ format: 'uuid' }),
    version_id: t.String({ format: 'uuid' }),
  }),
  DELETETemplatesTemplateIdVersionsVersionIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTemplatesTemplateIdVersionsVersionIdParams: t.Object({
    template_id: t.String({ format: 'uuid' }),
    version_id: t.String({ format: 'uuid' }),
  }),
  PATCHTemplatesTemplateIdVersionsVersionIdHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTTemplatesTemplateIdVersionsVersionIdActivateParams: t.Object({
    template_id: t.String({ format: 'uuid' }),
    version_id: t.String({ format: 'uuid' }),
  }),
  POSTTemplatesTemplateIdVersionsVersionIdActivateHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
