import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DocSchema = z.object({
  _id: z.string().exactOptional(),
  abstract: z.string().exactOptional(),
  blog: z.array(z.any()).exactOptional(),
  byline: z
    .object({
      organization: z.string().exactOptional(),
      original: z.string().exactOptional(),
      person: z.array(z.any()).exactOptional(),
    })
    .exactOptional(),
  document_type: z.string().exactOptional(),
  headline: z
    .object({ kicker: z.string().exactOptional(), main: z.string().exactOptional() })
    .exactOptional(),
  keywords: z
    .object({
      name: z.string().exactOptional(),
      rank: z.string().exactOptional(),
      value: z.string().exactOptional(),
    })
    .exactOptional(),
  lead_paragraph: z.string().exactOptional(),
  multimedia: z
    .array(
      z.object({
        caption: z.string().exactOptional(),
        copyright: z.string().exactOptional(),
        format: z.string().exactOptional(),
        height: z.int().exactOptional(),
        subtype: z.string().exactOptional(),
        type: z.string().exactOptional(),
        url: z.string().exactOptional(),
        width: z.int().exactOptional(),
      }),
    )
    .exactOptional(),
  news_desk: z.string().exactOptional(),
  print_page: z.string().exactOptional(),
  pub_date: z.string().exactOptional(),
  section_name: z.string().exactOptional(),
  slideshow_credits: z.string().exactOptional(),
  snippet: z.string().exactOptional(),
  source: z.string().exactOptional(),
  subsection_name: z.string().exactOptional(),
  type_of_material: z.string().exactOptional(),
  web_url: z.string().exactOptional(),
  word_count: z.string().exactOptional(),
})

export type Doc = z.infer<typeof DocSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getYearMonthJsonHandler = defineHandler({
  param: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1851).max(2030),
      )
      .default(2016),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(12),
      )
      .default(1),
  }),
  response: z.object({
    response: z
      .object({
        docs: z.array(DocSchema).exactOptional(),
        meta: z
          .object({
            hits: z.int().exactOptional(),
            offset: z.int().exactOptional(),
            time: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})
