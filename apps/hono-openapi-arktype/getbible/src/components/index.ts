import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DirectionSchema = type("'LTR' | 'RTL'")
  .describe('Writing direction of the text')
  .configure({ ref: 'Direction' })

export type Direction = typeof DirectionSchema.infer

export const Sha1Schema = type('string')
  .and(/^[0-9a-f]{40}$/)
  .describe('SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters')
  .configure({ ref: 'Sha1' })

export type Sha1 = typeof Sha1Schema.infer

export const Sha1FileSchema = type('string')
  .and(/^[0-9a-f]{40}\s*$/)
  .describe(
    'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
  )
  .configure({ ref: 'Sha1File' })

export type Sha1File = typeof Sha1FileSchema.infer

export const TabSeparatedIndexSchema = type('string')
  .describe(
    'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
  )
  .configure({ ref: 'TabSeparatedIndex' })

export type TabSeparatedIndex = typeof TabSeparatedIndexSchema.infer

export const VerseSchema = type({
  chapter: type('number.integer >= 1').describe('Chapter number'),
  verse: type('number.integer >= 1').describe('Verse number'),
  name: type('string').describe('Name of the verse, as book name, chapter and verse'),
  text: type('string').describe('Text of the verse'),
})
  .describe('One verse')
  .configure({ ref: 'Verse' })

export type Verse = typeof VerseSchema.infer

export const BookChapterSchema = type({
  chapter: type('number.integer >= 1').describe('Chapter number'),
  name: type('string').describe('Name of the chapter, as book name and chapter'),
  verses: type(VerseSchema).array().describe('Verses of the chapter'),
})
  .describe('One chapter with its verses')
  .configure({ ref: 'BookChapter' })

export type BookChapter = typeof BookChapterSchema.infer

export const TranslationBookSchema = type({
  nr: type('number.integer >= 1').describe('Book number'),
  name: type('string').describe('Name of the book in the translation'),
  chapters: type(BookChapterSchema).array().describe('Chapters of the book'),
})
  .describe('One book with its chapters')
  .configure({ ref: 'TranslationBook' })

export type TranslationBook = typeof TranslationBookSchema.infer

export const TranslationSchema = type({
  translation: type('string').describe('Name of the translation'),
  abbreviation: type('string')
    .and(/^[a-z0-9]+$/)
    .describe('Abbreviation of the translation, used as its file and folder name'),
  description: type('string').describe('Description of the translation from the source module'),
  lang: type('string').describe('Language code of the translation'),
  language: type('string').describe('Name of the language in English'),
  direction: DirectionSchema,
  encoding: type('string').describe('Character encoding of the source module'),
  books: type(TranslationBookSchema).array().describe('Books of the translation'),
  distribution_lcsh: type('string').describe(
    'Library of Congress subject heading of the source module',
  ),
  distribution_version: type('string').describe('Version of the source module'),
  distribution_version_date: type('string').describe('Date of the source module version'),
  distribution_abbreviation: type('string').describe('Abbreviation of the source module'),
  distribution_about: type('string').describe('About text of the source module'),
  distribution_license: type('string').describe('Distribution license of the source module text'),
  distribution_sourcetype: type('string').describe('Markup type of the source module text'),
  distribution_source: type('string').describe('Origin of the source module text'),
  distribution_versification: type('string').describe('Versification of the source module'),
  distribution_history: type({ '[string]': 'string' }).describe(
    'Change history of the source module, keyed by history entry',
  ),
})
  .describe('A complete translation file')
  .configure({ ref: 'Translation' })

export type Translation = typeof TranslationSchema.infer

export const TranslationSummarySchema = type({
  translation: type('string').describe('Name of the translation'),
  abbreviation: type('string')
    .and(/^[a-z0-9]+$/)
    .describe('Abbreviation of the translation, used as its file and folder name'),
  description: type('string').describe('Description of the translation from the source module'),
  lang: type('string').describe('Language code of the translation'),
  language: type('string').describe('Name of the language in English'),
  direction: DirectionSchema,
  encoding: type('string').describe('Character encoding of the source module'),
  distribution_lcsh: type('string').describe(
    'Library of Congress subject heading of the source module',
  ),
  distribution_version: type('string').describe('Version of the source module'),
  distribution_version_date: type('string').describe('Date of the source module version'),
  distribution_abbreviation: type('string').describe('Abbreviation of the source module'),
  distribution_about: type('string').describe('About text of the source module'),
  distribution_license: type('string').describe('Distribution license of the source module text'),
  distribution_sourcetype: type('string').describe('Markup type of the source module text'),
  distribution_source: type('string').describe('Origin of the source module text'),
  distribution_versification: type('string').describe('Versification of the source module'),
  distribution_history: type({ '[string]': 'string' }).describe(
    'Change history of the source module, keyed by history entry',
  ),
  url: type('string.url').describe('Address of the translation file'),
  sha: Sha1Schema.describe('SHA-1 checksum of the translation file'),
})
  .describe('A translation as listed in translations.json (the translation file without its books)')
  .configure({ ref: 'TranslationSummary' })

export type TranslationSummary = typeof TranslationSummarySchema.infer

export const TranslationIndexSchema = type({ '[string]': TranslationSummarySchema })
  .narrow((data) => Object.keys(data).every((key) => new RegExp('^[a-z0-9]+$').test(key)))
  .describe('Every translation in the tree, keyed by abbreviation')
  .configure({ ref: 'TranslationIndex' })

export type TranslationIndex = typeof TranslationIndexSchema.infer

export const BookSchema = type({
  translation: type('string').describe('Name of the translation'),
  abbreviation: type('string')
    .and(/^[a-z0-9]+$/)
    .describe('Abbreviation of the translation, used as its file and folder name'),
  lang: type('string').describe('Language code of the translation'),
  language: type('string').describe('Name of the language in English'),
  direction: DirectionSchema,
  encoding: type('string').describe('Character encoding of the source module'),
  nr: type('number.integer >= 1').describe('Book number'),
  name: type('string').describe('Name of the book in the translation'),
  chapters: type(BookChapterSchema).array().describe('Chapters of the book'),
})
  .describe('A complete book file')
  .configure({ ref: 'Book' })

export type Book = typeof BookSchema.infer

export const BookSummarySchema = type({
  translation: type('string').describe('Name of the translation'),
  abbreviation: type('string')
    .and(/^[a-z0-9]+$/)
    .describe('Abbreviation of the translation, used as its file and folder name'),
  lang: type('string').describe('Language code of the translation'),
  language: type('string').describe('Name of the language in English'),
  direction: DirectionSchema,
  encoding: type('string').describe('Character encoding of the source module'),
  nr: type('number.integer >= 1').describe('Book number'),
  name: type('string').describe('Name of the book in the translation'),
  url: type('string.url').describe('Address of the book file'),
  sha: Sha1Schema.describe('SHA-1 checksum of the book file'),
})
  .describe('A book as listed in books.json (the book file without its chapters)')
  .configure({ ref: 'BookSummary' })

export type BookSummary = typeof BookSummarySchema.infer

export const BookIndexSchema = type({ '[string]': BookSummarySchema })
  .narrow((data) => Object.keys(data).every((key) => new RegExp('^[0-9]+$').test(key)))
  .describe('Every book of a translation, keyed by book number')
  .configure({ ref: 'BookIndex' })

export type BookIndex = typeof BookIndexSchema.infer

export const ChapterSchema = type({
  translation: type('string').describe('Name of the translation'),
  abbreviation: type('string')
    .and(/^[a-z0-9]+$/)
    .describe('Abbreviation of the translation, used as its file and folder name'),
  lang: type('string').describe('Language code of the translation'),
  language: type('string').describe('Name of the language in English'),
  direction: DirectionSchema,
  encoding: type('string').describe('Character encoding of the source module'),
  book_nr: type('number.integer >= 1').describe('Book number'),
  book_name: type('string').describe('Name of the book in the translation'),
  chapter: type('number.integer >= 1').describe('Chapter number'),
  name: type('string').describe('Name of the chapter, as book name and chapter'),
  verses: type(VerseSchema).array().describe('Verses of the chapter'),
})
  .describe('A complete chapter file')
  .configure({ ref: 'Chapter' })

export type Chapter = typeof ChapterSchema.infer

export const ChapterSummarySchema = type({
  translation: type('string').describe('Name of the translation'),
  abbreviation: type('string')
    .and(/^[a-z0-9]+$/)
    .describe('Abbreviation of the translation, used as its file and folder name'),
  lang: type('string').describe('Language code of the translation'),
  language: type('string').describe('Name of the language in English'),
  direction: DirectionSchema,
  encoding: type('string').describe('Character encoding of the source module'),
  book_nr: type('number.integer >= 1').describe('Book number'),
  book_name: type('string').describe('Name of the book in the translation'),
  chapter: type('number.integer >= 1').describe('Chapter number'),
  name: type('string').describe('Name of the chapter, as book name and chapter'),
  url: type('string.url').describe('Address of the chapter file'),
  sha: Sha1Schema.describe('SHA-1 checksum of the chapter file'),
})
  .describe('A chapter as listed in chapters.json (the chapter file without its verses)')
  .configure({ ref: 'ChapterSummary' })

export type ChapterSummary = typeof ChapterSummarySchema.infer

export const ChapterIndexSchema = type({ '[string]': ChapterSummarySchema })
  .narrow((data) => Object.keys(data).every((key) => new RegExp('^[0-9]+$').test(key)))
  .describe('Every chapter of a book, keyed by chapter number')
  .configure({ ref: 'ChapterIndex' })

export type ChapterIndex = typeof ChapterIndexSchema.infer

export const ChecksumIndexSchema = type({ '[string]': Sha1Schema })
  .narrow((data) => Object.keys(data).every((key) => new RegExp('^[a-z0-9]+$').test(key)))
  .describe(
    'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
  )
  .configure({ ref: 'ChecksumIndex' })

export type ChecksumIndex = typeof ChecksumIndexSchema.infer

export const AbbreviationParamsSchema = resolver(
  type.enumerated(
    'akjv',
    'alb',
    'aleppo',
    'almeida',
    'aov',
    'arabicsv',
    'asv',
    'basicenglish',
    'basque',
    'bibelselskap',
    'bkr',
    'breton',
    'burcbcm',
    'calo',
    'canisius',
    'cep',
    'chamorro',
    'che1860',
    'chiunl',
    'cns',
    'cnt',
    'codex',
    'coptic',
    'cornilescu',
    'croatia',
    'csielizabeth',
    'cus',
    'cut',
    'danish',
    'danish1819',
    'danish1871',
    'darby',
    'dari',
    'douayrheims',
    'easternarmenian',
    'elberfelder',
    'elberfelder1905',
    'esperanto',
    'estonian',
    'finnish1776',
    'gaelic',
    'giovanni',
    'gothic',
    'japbungo',
    'japdenmo',
    'japkougo',
    'japraguet',
    'judson',
    'karoli',
    'kjv',
    'kjva',
    'klv',
    'korean',
    'koreankjv',
    'latvian',
    'lithuanian',
    'livre',
    'livretr',
    'ls1910',
    'luther1545',
    'lxx',
    'mal1910',
    'manxgaelic',
    'maori',
    'martin',
    'mg1865',
    'moderngreek',
    'modernhebrew',
    'monkjv',
    'ndebele',
    'norsmb',
    'peshitta',
    'pohnold',
    'pohnpeian',
    'polgdanska',
    'polugdanska',
    'potawatomi',
    'pyharaamattu1933',
    'pyharaamattu1992',
    'riveduta',
    'rv1858',
    'sahidic',
    'schlachter',
    'shona',
    'srkdekavski',
    'srkdijekav',
    'sse',
    'statenvertaling',
    'statenvertalinga',
    'swahili',
    'swedish',
    'swekarlxii',
    'swekarlxii1873',
    'synodal',
    'tagalog',
    'tausug',
    'textusreceptus',
    'thai',
    'tischendorf',
    'tpikjpb',
    'turhadi',
    'turkish',
    'tyndale',
    'ukranian',
    'ukrogienko',
    'uma',
    'valera',
    'vietnamese',
    'vulgate',
    'wb',
    'web',
    'westcotthort',
    'westernarmenian',
    'weymouth',
    'wycliffe',
    'ylt',
    'zhuromsky',
  ),
)
export const BookParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 89'),
)
export const ChapterParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1'),
)

export const NotFoundResponse = {
  description: 'No such file: the translation, book or chapter is not part of this tree',
}
