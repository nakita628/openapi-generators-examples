import { t } from 'elysia'

export const DirectionSchema = t.UnionEnum(['LTR', 'RTL'], {
  description: 'Writing direction of the text',
  default: undefined,
})

export const Sha1Schema = t.String({
  pattern: '^[0-9a-f]{40}$',
  description: 'SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters',
})

export const Sha1FileSchema = t.String({
  pattern: '^[0-9a-f]{40}\\s*$',
  description:
    'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
})

export const TabSeparatedIndexSchema = t.String({
  description:
    'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
})

export const VerseSchema = t.Object(
  {
    chapter: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Chapter number' }),
    verse: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Verse number' }),
    name: t.String({ description: 'Name of the verse, as book name, chapter and verse' }),
    text: t.String({ description: 'Text of the verse' }),
  },
  { description: 'One verse' },
)

export const BookChapterSchema = t.Object(
  {
    chapter: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Chapter number' }),
    name: t.String({ description: 'Name of the chapter, as book name and chapter' }),
    verses: t.Array(VerseSchema, { description: 'Verses of the chapter' }),
  },
  { description: 'One chapter with its verses' },
)

export const TranslationBookSchema = t.Object(
  {
    nr: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Book number' }),
    name: t.String({ description: 'Name of the book in the translation' }),
    chapters: t.Array(BookChapterSchema, { description: 'Chapters of the book' }),
  },
  { description: 'One book with its chapters' },
)

export const TranslationSchema = t.Object(
  {
    translation: t.String({ description: 'Name of the translation' }),
    abbreviation: t.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    description: t.String({ description: 'Description of the translation from the source module' }),
    lang: t.String({ description: 'Language code of the translation' }),
    language: t.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: t.String({ description: 'Character encoding of the source module' }),
    books: t.Array(TranslationBookSchema, { description: 'Books of the translation' }),
    distribution_lcsh: t.String({
      description: 'Library of Congress subject heading of the source module',
    }),
    distribution_version: t.String({ description: 'Version of the source module' }),
    distribution_version_date: t.String({ description: 'Date of the source module version' }),
    distribution_abbreviation: t.String({ description: 'Abbreviation of the source module' }),
    distribution_about: t.String({ description: 'About text of the source module' }),
    distribution_license: t.String({
      description: 'Distribution license of the source module text',
    }),
    distribution_sourcetype: t.String({ description: 'Markup type of the source module text' }),
    distribution_source: t.String({ description: 'Origin of the source module text' }),
    distribution_versification: t.String({ description: 'Versification of the source module' }),
    distribution_history: t.Record(t.String(), t.String(), {
      description: 'Change history of the source module, keyed by history entry',
    }),
  },
  { description: 'A complete translation file' },
)

export const TranslationSummarySchema = t.Object(
  {
    translation: t.String({ description: 'Name of the translation' }),
    abbreviation: t.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    description: t.String({ description: 'Description of the translation from the source module' }),
    lang: t.String({ description: 'Language code of the translation' }),
    language: t.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: t.String({ description: 'Character encoding of the source module' }),
    distribution_lcsh: t.String({
      description: 'Library of Congress subject heading of the source module',
    }),
    distribution_version: t.String({ description: 'Version of the source module' }),
    distribution_version_date: t.String({ description: 'Date of the source module version' }),
    distribution_abbreviation: t.String({ description: 'Abbreviation of the source module' }),
    distribution_about: t.String({ description: 'About text of the source module' }),
    distribution_license: t.String({
      description: 'Distribution license of the source module text',
    }),
    distribution_sourcetype: t.String({ description: 'Markup type of the source module text' }),
    distribution_source: t.String({ description: 'Origin of the source module text' }),
    distribution_versification: t.String({ description: 'Versification of the source module' }),
    distribution_history: t.Record(t.String(), t.String(), {
      description: 'Change history of the source module, keyed by history entry',
    }),
    url: t.String({ format: 'uri', description: 'Address of the translation file' }),
    sha: Sha1Schema,
  },
  {
    description:
      'A translation as listed in translations.json (the translation file without its books)',
  },
)

export const TranslationIndexSchema = t.Record(t.String(), TranslationSummarySchema, {
  description: 'Every translation in the tree, keyed by abbreviation',
})

export const BookSchema = t.Object(
  {
    translation: t.String({ description: 'Name of the translation' }),
    abbreviation: t.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: t.String({ description: 'Language code of the translation' }),
    language: t.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: t.String({ description: 'Character encoding of the source module' }),
    nr: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Book number' }),
    name: t.String({ description: 'Name of the book in the translation' }),
    chapters: t.Array(BookChapterSchema, { description: 'Chapters of the book' }),
  },
  { description: 'A complete book file' },
)

export const BookSummarySchema = t.Object(
  {
    translation: t.String({ description: 'Name of the translation' }),
    abbreviation: t.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: t.String({ description: 'Language code of the translation' }),
    language: t.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: t.String({ description: 'Character encoding of the source module' }),
    nr: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Book number' }),
    name: t.String({ description: 'Name of the book in the translation' }),
    url: t.String({ format: 'uri', description: 'Address of the book file' }),
    sha: Sha1Schema,
  },
  { description: 'A book as listed in books.json (the book file without its chapters)' },
)

export const BookIndexSchema = t.Record(t.String(), BookSummarySchema, {
  description: 'Every book of a translation, keyed by book number',
})

export const ChapterSchema = t.Object(
  {
    translation: t.String({ description: 'Name of the translation' }),
    abbreviation: t.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: t.String({ description: 'Language code of the translation' }),
    language: t.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: t.String({ description: 'Character encoding of the source module' }),
    book_nr: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Book number' }),
    book_name: t.String({ description: 'Name of the book in the translation' }),
    chapter: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Chapter number' }),
    name: t.String({ description: 'Name of the chapter, as book name and chapter' }),
    verses: t.Array(VerseSchema, { description: 'Verses of the chapter' }),
  },
  { description: 'A complete chapter file' },
)

export const ChapterSummarySchema = t.Object(
  {
    translation: t.String({ description: 'Name of the translation' }),
    abbreviation: t.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: t.String({ description: 'Language code of the translation' }),
    language: t.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: t.String({ description: 'Character encoding of the source module' }),
    book_nr: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Book number' }),
    book_name: t.String({ description: 'Name of the book in the translation' }),
    chapter: t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Chapter number' }),
    name: t.String({ description: 'Name of the chapter, as book name and chapter' }),
    url: t.String({ format: 'uri', description: 'Address of the chapter file' }),
    sha: Sha1Schema,
  },
  { description: 'A chapter as listed in chapters.json (the chapter file without its verses)' },
)

export const ChapterIndexSchema = t.Record(t.String(), ChapterSummarySchema, {
  description: 'Every chapter of a book, keyed by chapter number',
})

export const ChecksumIndexSchema = t.Record(t.String(), Sha1Schema, {
  description:
    'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
})
