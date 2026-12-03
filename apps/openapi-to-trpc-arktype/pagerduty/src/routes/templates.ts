import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EditableTemplateSchema,
  PaginationSchema,
  RenderedTemplateSchema,
  StatusUpdateTemplateInputSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'query?': 'string',
        'template_type?': 'string',
        'sort_by?':
          "'name' | 'name:asc' | 'name:desc' | 'created_at' | 'created_at:asc' | 'created_at:desc'",
      }),
    )
    .output(type(PaginationSchema).and(type({ templates: type(TemplateSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(type({ template: EditableTemplateSchema }))
    .output(type({ template: TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ template: TemplateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(type({ id: 'string', template: EditableTemplateSchema }))
    .output(type({ template: TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesIdRender: t.procedure
    .input(type({ id: 'string', body: StatusUpdateTemplateInputSchema }))
    .output(RenderedTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesFields: t.procedure
    .output(
      type({
        fields: type(
          type({
            'data_type?': type(
              "'boolean' | 'integer' | 'float' | 'string' | 'datetime' | 'url'",
            ).describe('The kind of data the template field is allowed to contain.'),
            'default_value?': type('string | null').describe(
              'The default value of the template field.',
            ),
            'description?': type('string | null').describe(
              'A short description of the template field.',
            ),
            'domain_name?': type({ 'order?': 'number.integer', 'summary?': 'string' }),
            'example?': type('string | null').describe('An example value for the template field.'),
            'keyword?': 'string | null',
            'summary?': type('string').describe('A short summary of the template field.'),
            'type?': type("'standard_field' | 'custom_field'").describe(
              'The type of template field.',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
