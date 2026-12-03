import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DateFilterSchema,
  EngineSchema,
  ListSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  TemplateDeletionSchema,
  TemplateHtmlSchema,
  TemplateRequiredVarsSchema,
  TemplateSchema,
  TemplateVersionDeletionSchema,
  TemplateVersionSchema,
  TemplateWritableSchema,
  TmplIdSchema,
  VrsnIdSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTmplIdVersionsVrsnId: t.procedure
    .input(type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTmplIdVersionsVrsnId: t.procedure
    .input(
      type({
        tmpl_id: TmplIdSchema,
        vrsn_id: VrsnIdSchema,
        'description?': ResourceDescriptionSchema,
        'engine?': EngineSchema,
        'required_vars?': TemplateRequiredVarsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTmplIdVersionsVrsnId: t.procedure
    .input(type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
    .output(TemplateVersionDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTmplIdVersions: t.procedure
    .input(
      type({
        tmpl_id: TmplIdSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': 'string[]',
        'date_created?': DateFilterSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({
          'data?': type(TemplateVersionSchema).array().describe('list of template versions'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTmplIdVersions: t.procedure
    .input(
      type({
        tmpl_id: TmplIdSchema,
        'description?': ResourceDescriptionSchema,
        html: TemplateHtmlSchema,
        'engine?': EngineSchema,
        'required_vars?': TemplateRequiredVarsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTmplId: t.procedure.input(type({ tmpl_id: TmplIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesTmplId: t.procedure
    .input(
      type({
        tmpl_id: TmplIdSchema,
        'description?': ResourceDescriptionSchema,
        'published_version?': type(
          type('string').describe(
            "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
          ),
        ).and(VrsnIdSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTmplId: t.procedure
    .input(type({ tmpl_id: TmplIdSchema }))
    .output(TemplateDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': 'string[]',
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(TemplateSchema).array().describe('list of templates') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure.input(TemplateWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
