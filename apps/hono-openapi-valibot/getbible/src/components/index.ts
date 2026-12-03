import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DirectionSchema = v.pipe(
  v.pipe(v.picklist(['LTR', 'RTL']), v.description('Writing direction of the text')),
  v.metadata({ ref: 'Direction' }),
)

export type Direction = v.InferOutput<typeof DirectionSchema>

export const Sha1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/)),
    v.description('SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters'),
  ),
  v.metadata({ ref: 'Sha1' }),
)

export type Sha1 = v.InferOutput<typeof Sha1Schema>

export const Sha1FileSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-f]{40}\s*$/)),
    v.description(
      'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
    ),
  ),
  v.metadata({ ref: 'Sha1File' }),
)

export type Sha1File = v.InferOutput<typeof Sha1FileSchema>

export const TabSeparatedIndexSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
    ),
  ),
  v.metadata({ ref: 'TabSeparatedIndex' }),
)

export type TabSeparatedIndex = v.InferOutput<typeof TabSeparatedIndexSchema>

export const VerseSchema = v.pipe(
  v.pipe(
    v.object({
      chapter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Chapter number'),
      ),
      verse: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Verse number')),
      name: v.pipe(v.string(), v.description('Name of the verse, as book name, chapter and verse')),
      text: v.pipe(v.string(), v.description('Text of the verse')),
    }),
    v.description('One verse'),
  ),
  v.metadata({ ref: 'Verse' }),
)

export type Verse = v.InferOutput<typeof VerseSchema>

export const BookChapterSchema = v.pipe(
  v.pipe(
    v.object({
      chapter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Chapter number'),
      ),
      name: v.pipe(v.string(), v.description('Name of the chapter, as book name and chapter')),
      verses: v.pipe(v.array(VerseSchema), v.description('Verses of the chapter')),
    }),
    v.description('One chapter with its verses'),
  ),
  v.metadata({ ref: 'BookChapter' }),
)

export type BookChapter = v.InferOutput<typeof BookChapterSchema>

export const TranslationBookSchema = v.pipe(
  v.pipe(
    v.object({
      nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
      name: v.pipe(v.string(), v.description('Name of the book in the translation')),
      chapters: v.pipe(v.array(BookChapterSchema), v.description('Chapters of the book')),
    }),
    v.description('One book with its chapters'),
  ),
  v.metadata({ ref: 'TranslationBook' }),
)

export type TranslationBook = v.InferOutput<typeof TranslationBookSchema>

export const TranslationSchema = v.pipe(
  v.pipe(
    v.object({
      translation: v.pipe(v.string(), v.description('Name of the translation')),
      abbreviation: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
        v.description('Abbreviation of the translation, used as its file and folder name'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the translation from the source module'),
      ),
      lang: v.pipe(v.string(), v.description('Language code of the translation')),
      language: v.pipe(v.string(), v.description('Name of the language in English')),
      direction: DirectionSchema,
      encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
      books: v.pipe(v.array(TranslationBookSchema), v.description('Books of the translation')),
      distribution_lcsh: v.pipe(
        v.string(),
        v.description('Library of Congress subject heading of the source module'),
      ),
      distribution_version: v.pipe(v.string(), v.description('Version of the source module')),
      distribution_version_date: v.pipe(
        v.string(),
        v.description('Date of the source module version'),
      ),
      distribution_abbreviation: v.pipe(
        v.string(),
        v.description('Abbreviation of the source module'),
      ),
      distribution_about: v.pipe(v.string(), v.description('About text of the source module')),
      distribution_license: v.pipe(
        v.string(),
        v.description('Distribution license of the source module text'),
      ),
      distribution_sourcetype: v.pipe(
        v.string(),
        v.description('Markup type of the source module text'),
      ),
      distribution_source: v.pipe(v.string(), v.description('Origin of the source module text')),
      distribution_versification: v.pipe(
        v.string(),
        v.description('Versification of the source module'),
      ),
      distribution_history: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Change history of the source module, keyed by history entry'),
      ),
    }),
    v.description('A complete translation file'),
  ),
  v.metadata({ ref: 'Translation' }),
)

export type Translation = v.InferOutput<typeof TranslationSchema>

export const TranslationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      translation: v.pipe(v.string(), v.description('Name of the translation')),
      abbreviation: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
        v.description('Abbreviation of the translation, used as its file and folder name'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the translation from the source module'),
      ),
      lang: v.pipe(v.string(), v.description('Language code of the translation')),
      language: v.pipe(v.string(), v.description('Name of the language in English')),
      direction: DirectionSchema,
      encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
      distribution_lcsh: v.pipe(
        v.string(),
        v.description('Library of Congress subject heading of the source module'),
      ),
      distribution_version: v.pipe(v.string(), v.description('Version of the source module')),
      distribution_version_date: v.pipe(
        v.string(),
        v.description('Date of the source module version'),
      ),
      distribution_abbreviation: v.pipe(
        v.string(),
        v.description('Abbreviation of the source module'),
      ),
      distribution_about: v.pipe(v.string(), v.description('About text of the source module')),
      distribution_license: v.pipe(
        v.string(),
        v.description('Distribution license of the source module text'),
      ),
      distribution_sourcetype: v.pipe(
        v.string(),
        v.description('Markup type of the source module text'),
      ),
      distribution_source: v.pipe(v.string(), v.description('Origin of the source module text')),
      distribution_versification: v.pipe(
        v.string(),
        v.description('Versification of the source module'),
      ),
      distribution_history: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Change history of the source module, keyed by history entry'),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('Address of the translation file')),
      sha: v.pipe(Sha1Schema, v.description('SHA-1 checksum of the translation file')),
    }),
    v.description(
      'A translation as listed in translations.json (the translation file without its books)',
    ),
  ),
  v.metadata({ ref: 'TranslationSummary' }),
)

export type TranslationSummary = v.InferOutput<typeof TranslationSummarySchema>

export const TranslationIndexSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.record(v.string(), TranslationSummarySchema),
      v.check((input) => Object.keys(input).every((key) => new RegExp('^[a-z0-9]+$').test(key))),
    ),
    v.description('Every translation in the tree, keyed by abbreviation'),
  ),
  v.metadata({ ref: 'TranslationIndex' }),
)

export type TranslationIndex = v.InferOutput<typeof TranslationIndexSchema>

export const BookSchema = v.pipe(
  v.pipe(
    v.object({
      translation: v.pipe(v.string(), v.description('Name of the translation')),
      abbreviation: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
        v.description('Abbreviation of the translation, used as its file and folder name'),
      ),
      lang: v.pipe(v.string(), v.description('Language code of the translation')),
      language: v.pipe(v.string(), v.description('Name of the language in English')),
      direction: DirectionSchema,
      encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
      nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
      name: v.pipe(v.string(), v.description('Name of the book in the translation')),
      chapters: v.pipe(v.array(BookChapterSchema), v.description('Chapters of the book')),
    }),
    v.description('A complete book file'),
  ),
  v.metadata({ ref: 'Book' }),
)

export type Book = v.InferOutput<typeof BookSchema>

export const BookSummarySchema = v.pipe(
  v.pipe(
    v.object({
      translation: v.pipe(v.string(), v.description('Name of the translation')),
      abbreviation: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
        v.description('Abbreviation of the translation, used as its file and folder name'),
      ),
      lang: v.pipe(v.string(), v.description('Language code of the translation')),
      language: v.pipe(v.string(), v.description('Name of the language in English')),
      direction: DirectionSchema,
      encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
      nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
      name: v.pipe(v.string(), v.description('Name of the book in the translation')),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('Address of the book file')),
      sha: v.pipe(Sha1Schema, v.description('SHA-1 checksum of the book file')),
    }),
    v.description('A book as listed in books.json (the book file without its chapters)'),
  ),
  v.metadata({ ref: 'BookSummary' }),
)

export type BookSummary = v.InferOutput<typeof BookSummarySchema>

export const BookIndexSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.record(v.string(), BookSummarySchema),
      v.check((input) => Object.keys(input).every((key) => new RegExp('^[0-9]+$').test(key))),
    ),
    v.description('Every book of a translation, keyed by book number'),
  ),
  v.metadata({ ref: 'BookIndex' }),
)

export type BookIndex = v.InferOutput<typeof BookIndexSchema>

export const ChapterSchema = v.pipe(
  v.pipe(
    v.object({
      translation: v.pipe(v.string(), v.description('Name of the translation')),
      abbreviation: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
        v.description('Abbreviation of the translation, used as its file and folder name'),
      ),
      lang: v.pipe(v.string(), v.description('Language code of the translation')),
      language: v.pipe(v.string(), v.description('Name of the language in English')),
      direction: DirectionSchema,
      encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
      book_nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
      book_name: v.pipe(v.string(), v.description('Name of the book in the translation')),
      chapter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Chapter number'),
      ),
      name: v.pipe(v.string(), v.description('Name of the chapter, as book name and chapter')),
      verses: v.pipe(v.array(VerseSchema), v.description('Verses of the chapter')),
    }),
    v.description('A complete chapter file'),
  ),
  v.metadata({ ref: 'Chapter' }),
)

export type Chapter = v.InferOutput<typeof ChapterSchema>

export const ChapterSummarySchema = v.pipe(
  v.pipe(
    v.object({
      translation: v.pipe(v.string(), v.description('Name of the translation')),
      abbreviation: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
        v.description('Abbreviation of the translation, used as its file and folder name'),
      ),
      lang: v.pipe(v.string(), v.description('Language code of the translation')),
      language: v.pipe(v.string(), v.description('Name of the language in English')),
      direction: DirectionSchema,
      encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
      book_nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
      book_name: v.pipe(v.string(), v.description('Name of the book in the translation')),
      chapter: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Chapter number'),
      ),
      name: v.pipe(v.string(), v.description('Name of the chapter, as book name and chapter')),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('Address of the chapter file')),
      sha: v.pipe(Sha1Schema, v.description('SHA-1 checksum of the chapter file')),
    }),
    v.description('A chapter as listed in chapters.json (the chapter file without its verses)'),
  ),
  v.metadata({ ref: 'ChapterSummary' }),
)

export type ChapterSummary = v.InferOutput<typeof ChapterSummarySchema>

export const ChapterIndexSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.record(v.string(), ChapterSummarySchema),
      v.check((input) => Object.keys(input).every((key) => new RegExp('^[0-9]+$').test(key))),
    ),
    v.description('Every chapter of a book, keyed by chapter number'),
  ),
  v.metadata({ ref: 'ChapterIndex' }),
)

export type ChapterIndex = v.InferOutput<typeof ChapterIndexSchema>

export const ChecksumIndexSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.record(v.string(), Sha1Schema),
      v.check((input) => Object.keys(input).every((key) => new RegExp('^[a-z0-9]+$').test(key))),
    ),
    v.description(
      'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
    ),
  ),
  v.metadata({ ref: 'ChecksumIndex' }),
)

export type ChecksumIndex = v.InferOutput<typeof ChecksumIndexSchema>

export const AbbreviationParamsSchema = resolver(
  v.picklist([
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
  ]),
)
export const BookParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1, maximum: 89 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
    v.maxValue(89),
  ),
)
export const ChapterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
  ),
)

export const NotFoundResponse = {
  description: 'No such file: the translation, book or chapter is not part of this tree',
}
