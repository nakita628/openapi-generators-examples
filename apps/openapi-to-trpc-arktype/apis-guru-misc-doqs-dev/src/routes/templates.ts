import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CheckBoxFieldSchema,
  DateFieldSchema,
  ImageFieldSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkTemplateSchema,
  TextFieldSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(ResponseOkListAppsApiRoutesTemplatesTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure.output(ResponseOkTemplateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseOkTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      type({
        id: 'string',
        fields: type(
          type(
            type(
              type(type(DateFieldSchema).and({ type: "'date'" })).or(
                type(TextFieldSchema).and({ type: "'text'" }),
              ),
            ).or(type(ImageFieldSchema).and({ type: "'image'" })),
          ).or(type(CheckBoxFieldSchema).and({ type: "'check'" })),
        ).array(),
        'name?': 'string',
      }),
    )
    .output(ResponseOkTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseOkNoneTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesIdFile: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseOkHttpUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdFill: t.procedure
    .input(type({ id: 'string', 'data?': type({}) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
