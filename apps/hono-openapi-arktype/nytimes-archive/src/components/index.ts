import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DocSchema = type({
  '_id?': 'string',
  'abstract?': 'string',
  'blog?': 'unknown[]',
  'byline?': type({ 'organization?': 'string', 'original?': 'string', 'person?': 'unknown[]' }),
  'document_type?': 'string',
  'headline?': type({ 'kicker?': 'string', 'main?': 'string' }),
  'keywords?': type({ 'name?': 'string', 'rank?': 'string', 'value?': 'string' }),
  'lead_paragraph?': 'string',
  'multimedia?': type(
    type({
      'caption?': 'string',
      'copyright?': 'string',
      'format?': 'string',
      'height?': 'number.integer',
      'subtype?': 'string',
      'type?': 'string',
      'url?': 'string',
      'width?': 'number.integer',
    }),
  ).array(),
  'news_desk?': 'string',
  'print_page?': 'string',
  'pub_date?': 'string',
  'section_name?': 'string',
  'slideshow_credits?': 'string',
  'snippet?': 'string',
  'source?': 'string',
  'subsection_name?': 'string',
  'type_of_material?': 'string',
  'web_url?': 'string',
  'word_count?': 'string',
}).configure({ ref: 'Doc' })

export type Doc = typeof DocSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
