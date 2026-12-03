import * as v from 'valibot'

export const DocSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Doc' }),
)

export type Doc = v.InferOutput<typeof DocSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
