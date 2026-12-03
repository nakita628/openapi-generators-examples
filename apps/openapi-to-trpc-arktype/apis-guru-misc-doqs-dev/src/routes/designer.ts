import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOrUpdateTemplateRequestSchema,
  FormatSchema,
  OrientationSchema,
  PreviewModelSchema,
  ResponseOkDesignerTemplateSchema,
  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const designerRouter = t.router({
  getDesignerTemplates: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplates: t.procedure
    .input(CreateOrUpdateTemplateRequestSchema)
    .output(ResponseOkDesignerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesPreview: t.procedure
    .input(PreviewModelSchema)
    .output(ResponseOkPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDesignerTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseOkDesignerTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDesignerTemplatesId: t.procedure
    .input(
      type({
        id: 'string',
        components: type(type({})).array(),
        css: 'string',
        'footer_html?': 'string',
        format: FormatSchema,
        'header_html?': 'string',
        name: 'string',
        orientation: OrientationSchema,
        preview_payload: type({}),
        template_html: 'string',
      }),
    )
    .output(ResponseOkDesignerTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDesignerTemplatesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResponseOkNoneTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDesignerTemplatesIdGenerate: t.procedure
    .input(type({ id: 'string', data: type({}) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
