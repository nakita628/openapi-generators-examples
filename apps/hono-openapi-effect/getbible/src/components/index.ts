import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const DirectionSchema = Schema.Literals(['LTR', 'RTL'])
  .annotate({ description: 'Writing direction of the text' })
  .annotate({ identifier: 'Direction' })

export type Direction = Schema.Schema.Type<typeof DirectionSchema>

export const Sha1Schema = Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/))
  .annotate({
    description: 'SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters',
  })
  .annotate({ identifier: 'Sha1' })

export type Sha1 = Schema.Schema.Type<typeof Sha1Schema>

export const Sha1FileSchema = Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}\s*$/))
  .annotate({
    description:
      'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
  })
  .annotate({ identifier: 'Sha1File' })

export type Sha1File = Schema.Schema.Type<typeof Sha1FileSchema>

export const TabSeparatedIndexSchema = Schema.String.annotate({
  description:
    'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
}).annotate({ identifier: 'TabSeparatedIndex' })

export type TabSeparatedIndex = Schema.Schema.Type<typeof TabSeparatedIndexSchema>

export const VerseSchema = Schema.Struct({
  chapter: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Chapter number',
  }),
  verse: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Verse number',
  }),
  name: Schema.String.annotate({
    description: 'Name of the verse, as book name, chapter and verse',
  }),
  text: Schema.String.annotate({ description: 'Text of the verse' }),
})
  .annotate({ description: 'One verse' })
  .annotate({ identifier: 'Verse' })

export type Verse = Schema.Schema.Type<typeof VerseSchema>

export const BookChapterSchema = Schema.Struct({
  chapter: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Chapter number',
  }),
  name: Schema.String.annotate({ description: 'Name of the chapter, as book name and chapter' }),
  verses: Schema.Array(VerseSchema).annotate({ description: 'Verses of the chapter' }),
})
  .annotate({ description: 'One chapter with its verses' })
  .annotate({ identifier: 'BookChapter' })

export type BookChapter = Schema.Schema.Type<typeof BookChapterSchema>

export const TranslationBookSchema = Schema.Struct({
  nr: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Book number',
  }),
  name: Schema.String.annotate({ description: 'Name of the book in the translation' }),
  chapters: Schema.Array(BookChapterSchema).annotate({ description: 'Chapters of the book' }),
})
  .annotate({ description: 'One book with its chapters' })
  .annotate({ identifier: 'TranslationBook' })

export type TranslationBook = Schema.Schema.Type<typeof TranslationBookSchema>

export const TranslationSchema = Schema.Struct({
  translation: Schema.String.annotate({ description: 'Name of the translation' }),
  abbreviation: Schema.String.check(Schema.isPattern(/^[a-z0-9]+$/)).annotate({
    description: 'Abbreviation of the translation, used as its file and folder name',
  }),
  description: Schema.String.annotate({
    description: 'Description of the translation from the source module',
  }),
  lang: Schema.String.annotate({ description: 'Language code of the translation' }),
  language: Schema.String.annotate({ description: 'Name of the language in English' }),
  direction: DirectionSchema,
  encoding: Schema.String.annotate({ description: 'Character encoding of the source module' }),
  books: Schema.Array(TranslationBookSchema).annotate({ description: 'Books of the translation' }),
  distribution_lcsh: Schema.String.annotate({
    description: 'Library of Congress subject heading of the source module',
  }),
  distribution_version: Schema.String.annotate({ description: 'Version of the source module' }),
  distribution_version_date: Schema.String.annotate({
    description: 'Date of the source module version',
  }),
  distribution_abbreviation: Schema.String.annotate({
    description: 'Abbreviation of the source module',
  }),
  distribution_about: Schema.String.annotate({ description: 'About text of the source module' }),
  distribution_license: Schema.String.annotate({
    description: 'Distribution license of the source module text',
  }),
  distribution_sourcetype: Schema.String.annotate({
    description: 'Markup type of the source module text',
  }),
  distribution_source: Schema.String.annotate({ description: 'Origin of the source module text' }),
  distribution_versification: Schema.String.annotate({
    description: 'Versification of the source module',
  }),
  distribution_history: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Change history of the source module, keyed by history entry',
  }),
})
  .annotate({ description: 'A complete translation file' })
  .annotate({ identifier: 'Translation' })

export type Translation = Schema.Schema.Type<typeof TranslationSchema>

export const TranslationSummarySchema = Schema.Struct({
  translation: Schema.String.annotate({ description: 'Name of the translation' }),
  abbreviation: Schema.String.check(Schema.isPattern(/^[a-z0-9]+$/)).annotate({
    description: 'Abbreviation of the translation, used as its file and folder name',
  }),
  description: Schema.String.annotate({
    description: 'Description of the translation from the source module',
  }),
  lang: Schema.String.annotate({ description: 'Language code of the translation' }),
  language: Schema.String.annotate({ description: 'Name of the language in English' }),
  direction: DirectionSchema,
  encoding: Schema.String.annotate({ description: 'Character encoding of the source module' }),
  distribution_lcsh: Schema.String.annotate({
    description: 'Library of Congress subject heading of the source module',
  }),
  distribution_version: Schema.String.annotate({ description: 'Version of the source module' }),
  distribution_version_date: Schema.String.annotate({
    description: 'Date of the source module version',
  }),
  distribution_abbreviation: Schema.String.annotate({
    description: 'Abbreviation of the source module',
  }),
  distribution_about: Schema.String.annotate({ description: 'About text of the source module' }),
  distribution_license: Schema.String.annotate({
    description: 'Distribution license of the source module text',
  }),
  distribution_sourcetype: Schema.String.annotate({
    description: 'Markup type of the source module text',
  }),
  distribution_source: Schema.String.annotate({ description: 'Origin of the source module text' }),
  distribution_versification: Schema.String.annotate({
    description: 'Versification of the source module',
  }),
  distribution_history: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Change history of the source module, keyed by history entry',
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Address of the translation file',
  }),
  sha: Sha1Schema.annotate({ description: 'SHA-1 checksum of the translation file' }),
})
  .annotate({
    description:
      'A translation as listed in translations.json (the translation file without its books)',
  })
  .annotate({ identifier: 'TranslationSummary' })

export type TranslationSummary = Schema.Schema.Type<typeof TranslationSummarySchema>

export const TranslationIndexSchema = Schema.Record(Schema.String, TranslationSummarySchema)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => new RegExp('^[a-z0-9]+$').test(key)),
    ),
  )
  .annotate({ description: 'Every translation in the tree, keyed by abbreviation' })
  .annotate({ identifier: 'TranslationIndex' })

export type TranslationIndex = Schema.Schema.Type<typeof TranslationIndexSchema>

export const BookSchema = Schema.Struct({
  translation: Schema.String.annotate({ description: 'Name of the translation' }),
  abbreviation: Schema.String.check(Schema.isPattern(/^[a-z0-9]+$/)).annotate({
    description: 'Abbreviation of the translation, used as its file and folder name',
  }),
  lang: Schema.String.annotate({ description: 'Language code of the translation' }),
  language: Schema.String.annotate({ description: 'Name of the language in English' }),
  direction: DirectionSchema,
  encoding: Schema.String.annotate({ description: 'Character encoding of the source module' }),
  nr: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Book number',
  }),
  name: Schema.String.annotate({ description: 'Name of the book in the translation' }),
  chapters: Schema.Array(BookChapterSchema).annotate({ description: 'Chapters of the book' }),
})
  .annotate({ description: 'A complete book file' })
  .annotate({ identifier: 'Book' })

export type Book = Schema.Schema.Type<typeof BookSchema>

export const BookSummarySchema = Schema.Struct({
  translation: Schema.String.annotate({ description: 'Name of the translation' }),
  abbreviation: Schema.String.check(Schema.isPattern(/^[a-z0-9]+$/)).annotate({
    description: 'Abbreviation of the translation, used as its file and folder name',
  }),
  lang: Schema.String.annotate({ description: 'Language code of the translation' }),
  language: Schema.String.annotate({ description: 'Name of the language in English' }),
  direction: DirectionSchema,
  encoding: Schema.String.annotate({ description: 'Character encoding of the source module' }),
  nr: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Book number',
  }),
  name: Schema.String.annotate({ description: 'Name of the book in the translation' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Address of the book file',
  }),
  sha: Sha1Schema.annotate({ description: 'SHA-1 checksum of the book file' }),
})
  .annotate({ description: 'A book as listed in books.json (the book file without its chapters)' })
  .annotate({ identifier: 'BookSummary' })

export type BookSummary = Schema.Schema.Type<typeof BookSummarySchema>

export const BookIndexSchema = Schema.Record(Schema.String, BookSummarySchema)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => new RegExp('^[0-9]+$').test(key)),
    ),
  )
  .annotate({ description: 'Every book of a translation, keyed by book number' })
  .annotate({ identifier: 'BookIndex' })

export type BookIndex = Schema.Schema.Type<typeof BookIndexSchema>

export const ChapterSchema = Schema.Struct({
  translation: Schema.String.annotate({ description: 'Name of the translation' }),
  abbreviation: Schema.String.check(Schema.isPattern(/^[a-z0-9]+$/)).annotate({
    description: 'Abbreviation of the translation, used as its file and folder name',
  }),
  lang: Schema.String.annotate({ description: 'Language code of the translation' }),
  language: Schema.String.annotate({ description: 'Name of the language in English' }),
  direction: DirectionSchema,
  encoding: Schema.String.annotate({ description: 'Character encoding of the source module' }),
  book_nr: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Book number',
  }),
  book_name: Schema.String.annotate({ description: 'Name of the book in the translation' }),
  chapter: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Chapter number',
  }),
  name: Schema.String.annotate({ description: 'Name of the chapter, as book name and chapter' }),
  verses: Schema.Array(VerseSchema).annotate({ description: 'Verses of the chapter' }),
})
  .annotate({ description: 'A complete chapter file' })
  .annotate({ identifier: 'Chapter' })

export type Chapter = Schema.Schema.Type<typeof ChapterSchema>

export const ChapterSummarySchema = Schema.Struct({
  translation: Schema.String.annotate({ description: 'Name of the translation' }),
  abbreviation: Schema.String.check(Schema.isPattern(/^[a-z0-9]+$/)).annotate({
    description: 'Abbreviation of the translation, used as its file and folder name',
  }),
  lang: Schema.String.annotate({ description: 'Language code of the translation' }),
  language: Schema.String.annotate({ description: 'Name of the language in English' }),
  direction: DirectionSchema,
  encoding: Schema.String.annotate({ description: 'Character encoding of the source module' }),
  book_nr: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Book number',
  }),
  book_name: Schema.String.annotate({ description: 'Name of the book in the translation' }),
  chapter: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Chapter number',
  }),
  name: Schema.String.annotate({ description: 'Name of the chapter, as book name and chapter' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Address of the chapter file',
  }),
  sha: Sha1Schema.annotate({ description: 'SHA-1 checksum of the chapter file' }),
})
  .annotate({
    description: 'A chapter as listed in chapters.json (the chapter file without its verses)',
  })
  .annotate({ identifier: 'ChapterSummary' })

export type ChapterSummary = Schema.Schema.Type<typeof ChapterSummarySchema>

export const ChapterIndexSchema = Schema.Record(Schema.String, ChapterSummarySchema)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => new RegExp('^[0-9]+$').test(key)),
    ),
  )
  .annotate({ description: 'Every chapter of a book, keyed by chapter number' })
  .annotate({ identifier: 'ChapterIndex' })

export type ChapterIndex = Schema.Schema.Type<typeof ChapterIndexSchema>

export const ChecksumIndexSchema = Schema.Record(Schema.String, Sha1Schema)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => new RegExp('^[a-z0-9]+$').test(key)),
    ),
  )
  .annotate({
    description:
      'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
  })
  .annotate({ identifier: 'ChecksumIndex' })

export type ChecksumIndex = Schema.Schema.Type<typeof ChecksumIndexSchema>

export const AbbreviationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
  ),
)
export const BookParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(89)),
  ),
)
export const ChapterParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
)

export const NotFoundResponse = {
  description: 'No such file: the translation, book or chapter is not part of this tree',
}
