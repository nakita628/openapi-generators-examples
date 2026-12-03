import { Type, type Static } from 'typebox'

export const DocSchema = Type.Object(
  {
    _id: Type.Optional(Type.String()),
    abstract: Type.Optional(Type.String()),
    blog: Type.Optional(Type.Array(Type.Any())),
    byline: Type.Optional(
      Type.Object({
        organization: Type.Optional(Type.String()),
        original: Type.Optional(Type.String()),
        person: Type.Optional(Type.Array(Type.Any())),
      }),
    ),
    document_type: Type.Optional(Type.String()),
    headline: Type.Optional(
      Type.Object({ kicker: Type.Optional(Type.String()), main: Type.Optional(Type.String()) }),
    ),
    keywords: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        rank: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
      }),
    ),
    lead_paragraph: Type.Optional(Type.String()),
    multimedia: Type.Optional(
      Type.Array(
        Type.Object({
          caption: Type.Optional(Type.String()),
          copyright: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          height: Type.Optional(Type.Integer()),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
          width: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    news_desk: Type.Optional(Type.String()),
    print_page: Type.Optional(Type.String()),
    pub_date: Type.Optional(Type.String()),
    section_name: Type.Optional(Type.String()),
    slideshow_credits: Type.Optional(Type.String()),
    snippet: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    subsection_name: Type.Optional(Type.String()),
    type_of_material: Type.Optional(Type.String()),
    web_url: Type.Optional(Type.String()),
    word_count: Type.Optional(Type.String()),
  },
  { ref: 'Doc' },
)

export type Doc = Static<typeof DocSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
