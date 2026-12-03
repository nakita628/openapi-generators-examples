import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const cssTemplateRouter = t.router({
  getCssTemplate: t.procedure
    .output(
      type({
        'count?': type('number').describe('The total record count on the backend'),
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'ids?': type('string[]').describe(
          "A list of item ids, useful when you don't know the column id",
        ),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'list_columns?': type('string[]').describe('A list of columns'),
        'list_title?': type('string').describe('A title to render. Will be translated by babel'),
        'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
        'result?': type(CssTemplateRestApiGetListSchema)
          .array()
          .describe('The result from the get list query'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssTemplate: t.procedure
    .input(CssTemplateRestApiPostSchema)
    .output(type({ 'id?': 'string', 'result?': CssTemplateRestApiPostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCssTemplate: t.procedure.output(type({ 'message?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCssTemplateInfo: t.procedure
    .output(
      type({
        'add_columns?': type({}),
        'edit_columns?': type({}),
        'filters?': type({
          'column_name?': type(
            type({
              'name?': type('string').describe('The filter name. Will be translated by babel'),
              'operator?': type('string').describe(
                'The filter operation key to use on list filters',
              ),
            }),
          ).array(),
        }),
        'permissions?': type('string[]').describe('The user permissions for this API resource'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplateRelatedColumnName: t.procedure
    .input(type({ column_name: 'string' }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplatePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(
      type({
        'description_columns?': type({
          'column_name?': type('string').describe(
            'The description for the column name. Will be translated by babel',
          ),
        }),
        'id?': type('string').describe('The item id'),
        'label_columns?': type({
          'column_name?': type('string').describe(
            'The label for the column name. Will be translated by babel',
          ),
        }),
        'result?': CssTemplateRestApiGetSchema,
        'show_columns?': type('string[]').describe('A list of columns'),
        'show_title?': type('string').describe('A title to render. Will be translated by babel'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCssTemplatePk: t.procedure
    .input(
      type({
        pk: 'number.integer',
        'css?': 'string | null',
        'template_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(type({ 'result?': CssTemplateRestApiPutSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCssTemplatePk: t.procedure
    .input(type({ pk: 'number.integer' }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
