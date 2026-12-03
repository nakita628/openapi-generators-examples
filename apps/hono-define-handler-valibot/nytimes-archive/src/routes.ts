import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DocSchema = v.partial(
  v.object({
    _id: v.string(),
    abstract: v.string(),
    blog: v.array(v.any()),
    byline: v.partial(
      v.object({ organization: v.string(), original: v.string(), person: v.array(v.any()) }),
    ),
    document_type: v.string(),
    headline: v.partial(v.object({ kicker: v.string(), main: v.string() })),
    keywords: v.partial(v.object({ name: v.string(), rank: v.string(), value: v.string() })),
    lead_paragraph: v.string(),
    multimedia: v.array(
      v.partial(
        v.object({
          caption: v.string(),
          copyright: v.string(),
          format: v.string(),
          height: v.pipe(v.number(), v.integer()),
          subtype: v.string(),
          type: v.string(),
          url: v.string(),
          width: v.pipe(v.number(), v.integer()),
        }),
      ),
    ),
    news_desk: v.string(),
    print_page: v.string(),
    pub_date: v.string(),
    section_name: v.string(),
    slideshow_credits: v.string(),
    snippet: v.string(),
    source: v.string(),
    subsection_name: v.string(),
    type_of_material: v.string(),
    web_url: v.string(),
    word_count: v.string(),
  }),
)

export type Doc = v.InferOutput<typeof DocSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getYearMonthJsonHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1851, maximum: 2030 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1851),
          v.maxValue(2030),
        ),
        '2016',
      ),
      v.metadata({ default: 2016 }),
    ),
    month: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(12),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: v.partial(
    v.object({
      response: v.partial(
        v.object({
          docs: v.array(DocSchema),
          meta: v.partial(
            v.object({
              hits: v.pipe(v.number(), v.integer()),
              offset: v.pipe(v.number(), v.integer()),
              time: v.pipe(v.number(), v.integer()),
            }),
          ),
        }),
      ),
    }),
  ),
})
