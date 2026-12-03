import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DirectionSchema = Type.Union([Type.Literal('LTR'), Type.Literal('RTL')], {
  ref: 'Direction',
  description: 'Writing direction of the text',
})

export type Direction = Static<typeof DirectionSchema>

export const Sha1Schema = Type.String({
  ref: 'Sha1',
  pattern: '^[0-9a-f]{40}$',
  description: 'SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters',
})

export type Sha1 = Static<typeof Sha1Schema>

export const Sha1FileSchema = Type.String({
  ref: 'Sha1File',
  pattern: '^[0-9a-f]{40}\\s*$',
  description:
    'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
})

export type Sha1File = Static<typeof Sha1FileSchema>

export const TabSeparatedIndexSchema = Type.String({
  ref: 'TabSeparatedIndex',
  description:
    'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
})

export type TabSeparatedIndex = Static<typeof TabSeparatedIndexSchema>

export const VerseSchema = Type.Object(
  {
    chapter: Type.Integer({ minimum: 1, description: 'Chapter number' }),
    verse: Type.Integer({ minimum: 1, description: 'Verse number' }),
    name: Type.String({ description: 'Name of the verse, as book name, chapter and verse' }),
    text: Type.String({ description: 'Text of the verse' }),
  },
  { ref: 'Verse', description: 'One verse' },
)

export type Verse = Static<typeof VerseSchema>

export const BookChapterSchema = Type.Object(
  {
    chapter: Type.Integer({ minimum: 1, description: 'Chapter number' }),
    name: Type.String({ description: 'Name of the chapter, as book name and chapter' }),
    verses: Type.Array(VerseSchema, { description: 'Verses of the chapter' }),
  },
  { ref: 'BookChapter', description: 'One chapter with its verses' },
)

export type BookChapter = Static<typeof BookChapterSchema>

export const TranslationBookSchema = Type.Object(
  {
    nr: Type.Integer({ minimum: 1, description: 'Book number' }),
    name: Type.String({ description: 'Name of the book in the translation' }),
    chapters: Type.Array(BookChapterSchema, { description: 'Chapters of the book' }),
  },
  { ref: 'TranslationBook', description: 'One book with its chapters' },
)

export type TranslationBook = Static<typeof TranslationBookSchema>

export const TranslationSchema = Type.Object(
  {
    translation: Type.String({ description: 'Name of the translation' }),
    abbreviation: Type.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    description: Type.String({
      description: 'Description of the translation from the source module',
    }),
    lang: Type.String({ description: 'Language code of the translation' }),
    language: Type.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: Type.String({ description: 'Character encoding of the source module' }),
    books: Type.Array(TranslationBookSchema, { description: 'Books of the translation' }),
    distribution_lcsh: Type.String({
      description: 'Library of Congress subject heading of the source module',
    }),
    distribution_version: Type.String({ description: 'Version of the source module' }),
    distribution_version_date: Type.String({ description: 'Date of the source module version' }),
    distribution_abbreviation: Type.String({ description: 'Abbreviation of the source module' }),
    distribution_about: Type.String({ description: 'About text of the source module' }),
    distribution_license: Type.String({
      description: 'Distribution license of the source module text',
    }),
    distribution_sourcetype: Type.String({ description: 'Markup type of the source module text' }),
    distribution_source: Type.String({ description: 'Origin of the source module text' }),
    distribution_versification: Type.String({ description: 'Versification of the source module' }),
    distribution_history: Type.Record(Type.String(), Type.String(), {
      description: 'Change history of the source module, keyed by history entry',
    }),
  },
  { ref: 'Translation', description: 'A complete translation file' },
)

export type Translation = Static<typeof TranslationSchema>

export const TranslationSummarySchema = Type.Object(
  {
    translation: Type.String({ description: 'Name of the translation' }),
    abbreviation: Type.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    description: Type.String({
      description: 'Description of the translation from the source module',
    }),
    lang: Type.String({ description: 'Language code of the translation' }),
    language: Type.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: Type.String({ description: 'Character encoding of the source module' }),
    distribution_lcsh: Type.String({
      description: 'Library of Congress subject heading of the source module',
    }),
    distribution_version: Type.String({ description: 'Version of the source module' }),
    distribution_version_date: Type.String({ description: 'Date of the source module version' }),
    distribution_abbreviation: Type.String({ description: 'Abbreviation of the source module' }),
    distribution_about: Type.String({ description: 'About text of the source module' }),
    distribution_license: Type.String({
      description: 'Distribution license of the source module text',
    }),
    distribution_sourcetype: Type.String({ description: 'Markup type of the source module text' }),
    distribution_source: Type.String({ description: 'Origin of the source module text' }),
    distribution_versification: Type.String({ description: 'Versification of the source module' }),
    distribution_history: Type.Record(Type.String(), Type.String(), {
      description: 'Change history of the source module, keyed by history entry',
    }),
    url: Type.String({ format: 'uri', description: 'Address of the translation file' }),
    sha: Sha1Schema,
  },
  {
    ref: 'TranslationSummary',
    description:
      'A translation as listed in translations.json (the translation file without its books)',
  },
)

export type TranslationSummary = Static<typeof TranslationSummarySchema>

export const TranslationIndexSchema = Type.Record(Type.String(), TranslationSummarySchema, {
  ref: 'TranslationIndex',
  propertyNames: Type.Any(),
  description: 'Every translation in the tree, keyed by abbreviation',
})

export type TranslationIndex = Static<typeof TranslationIndexSchema>

export const BookSchema = Type.Object(
  {
    translation: Type.String({ description: 'Name of the translation' }),
    abbreviation: Type.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: Type.String({ description: 'Language code of the translation' }),
    language: Type.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: Type.String({ description: 'Character encoding of the source module' }),
    nr: Type.Integer({ minimum: 1, description: 'Book number' }),
    name: Type.String({ description: 'Name of the book in the translation' }),
    chapters: Type.Array(BookChapterSchema, { description: 'Chapters of the book' }),
  },
  { ref: 'Book', description: 'A complete book file' },
)

export type Book = Static<typeof BookSchema>

export const BookSummarySchema = Type.Object(
  {
    translation: Type.String({ description: 'Name of the translation' }),
    abbreviation: Type.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: Type.String({ description: 'Language code of the translation' }),
    language: Type.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: Type.String({ description: 'Character encoding of the source module' }),
    nr: Type.Integer({ minimum: 1, description: 'Book number' }),
    name: Type.String({ description: 'Name of the book in the translation' }),
    url: Type.String({ format: 'uri', description: 'Address of the book file' }),
    sha: Sha1Schema,
  },
  {
    ref: 'BookSummary',
    description: 'A book as listed in books.json (the book file without its chapters)',
  },
)

export type BookSummary = Static<typeof BookSummarySchema>

export const BookIndexSchema = Type.Record(Type.String(), BookSummarySchema, {
  ref: 'BookIndex',
  propertyNames: Type.Any(),
  description: 'Every book of a translation, keyed by book number',
})

export type BookIndex = Static<typeof BookIndexSchema>

export const ChapterSchema = Type.Object(
  {
    translation: Type.String({ description: 'Name of the translation' }),
    abbreviation: Type.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: Type.String({ description: 'Language code of the translation' }),
    language: Type.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: Type.String({ description: 'Character encoding of the source module' }),
    book_nr: Type.Integer({ minimum: 1, description: 'Book number' }),
    book_name: Type.String({ description: 'Name of the book in the translation' }),
    chapter: Type.Integer({ minimum: 1, description: 'Chapter number' }),
    name: Type.String({ description: 'Name of the chapter, as book name and chapter' }),
    verses: Type.Array(VerseSchema, { description: 'Verses of the chapter' }),
  },
  { ref: 'Chapter', description: 'A complete chapter file' },
)

export type Chapter = Static<typeof ChapterSchema>

export const ChapterSummarySchema = Type.Object(
  {
    translation: Type.String({ description: 'Name of the translation' }),
    abbreviation: Type.String({
      pattern: '^[a-z0-9]+$',
      description: 'Abbreviation of the translation, used as its file and folder name',
    }),
    lang: Type.String({ description: 'Language code of the translation' }),
    language: Type.String({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: Type.String({ description: 'Character encoding of the source module' }),
    book_nr: Type.Integer({ minimum: 1, description: 'Book number' }),
    book_name: Type.String({ description: 'Name of the book in the translation' }),
    chapter: Type.Integer({ minimum: 1, description: 'Chapter number' }),
    name: Type.String({ description: 'Name of the chapter, as book name and chapter' }),
    url: Type.String({ format: 'uri', description: 'Address of the chapter file' }),
    sha: Sha1Schema,
  },
  {
    ref: 'ChapterSummary',
    description: 'A chapter as listed in chapters.json (the chapter file without its verses)',
  },
)

export type ChapterSummary = Static<typeof ChapterSummarySchema>

export const ChapterIndexSchema = Type.Record(Type.String(), ChapterSummarySchema, {
  ref: 'ChapterIndex',
  propertyNames: Type.Any(),
  description: 'Every chapter of a book, keyed by chapter number',
})

export type ChapterIndex = Static<typeof ChapterIndexSchema>

export const ChecksumIndexSchema = Type.Record(Type.String(), Sha1Schema, {
  ref: 'ChecksumIndex',
  propertyNames: Type.Any(),
  description:
    'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
})

export type ChecksumIndex = Static<typeof ChecksumIndexSchema>

export const AbbreviationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('akjv'),
      Type.Literal('alb'),
      Type.Literal('aleppo'),
      Type.Literal('almeida'),
      Type.Literal('aov'),
      Type.Literal('arabicsv'),
      Type.Literal('asv'),
      Type.Literal('basicenglish'),
      Type.Literal('basque'),
      Type.Literal('bibelselskap'),
      Type.Literal('bkr'),
      Type.Literal('breton'),
      Type.Literal('burcbcm'),
      Type.Literal('calo'),
      Type.Literal('canisius'),
      Type.Literal('cep'),
      Type.Literal('chamorro'),
      Type.Literal('che1860'),
      Type.Literal('chiunl'),
      Type.Literal('cns'),
      Type.Literal('cnt'),
      Type.Literal('codex'),
      Type.Literal('coptic'),
      Type.Literal('cornilescu'),
      Type.Literal('croatia'),
      Type.Literal('csielizabeth'),
      Type.Literal('cus'),
      Type.Literal('cut'),
      Type.Literal('danish'),
      Type.Literal('danish1819'),
      Type.Literal('danish1871'),
      Type.Literal('darby'),
      Type.Literal('dari'),
      Type.Literal('douayrheims'),
      Type.Literal('easternarmenian'),
      Type.Literal('elberfelder'),
      Type.Literal('elberfelder1905'),
      Type.Literal('esperanto'),
      Type.Literal('estonian'),
      Type.Literal('finnish1776'),
      Type.Literal('gaelic'),
      Type.Literal('giovanni'),
      Type.Literal('gothic'),
      Type.Literal('japbungo'),
      Type.Literal('japdenmo'),
      Type.Literal('japkougo'),
      Type.Literal('japraguet'),
      Type.Literal('judson'),
      Type.Literal('karoli'),
      Type.Literal('kjv'),
      Type.Literal('kjva'),
      Type.Literal('klv'),
      Type.Literal('korean'),
      Type.Literal('koreankjv'),
      Type.Literal('latvian'),
      Type.Literal('lithuanian'),
      Type.Literal('livre'),
      Type.Literal('livretr'),
      Type.Literal('ls1910'),
      Type.Literal('luther1545'),
      Type.Literal('lxx'),
      Type.Literal('mal1910'),
      Type.Literal('manxgaelic'),
      Type.Literal('maori'),
      Type.Literal('martin'),
      Type.Literal('mg1865'),
      Type.Literal('moderngreek'),
      Type.Literal('modernhebrew'),
      Type.Literal('monkjv'),
      Type.Literal('ndebele'),
      Type.Literal('norsmb'),
      Type.Literal('peshitta'),
      Type.Literal('pohnold'),
      Type.Literal('pohnpeian'),
      Type.Literal('polgdanska'),
      Type.Literal('polugdanska'),
      Type.Literal('potawatomi'),
      Type.Literal('pyharaamattu1933'),
      Type.Literal('pyharaamattu1992'),
      Type.Literal('riveduta'),
      Type.Literal('rv1858'),
      Type.Literal('sahidic'),
      Type.Literal('schlachter'),
      Type.Literal('shona'),
      Type.Literal('srkdekavski'),
      Type.Literal('srkdijekav'),
      Type.Literal('sse'),
      Type.Literal('statenvertaling'),
      Type.Literal('statenvertalinga'),
      Type.Literal('swahili'),
      Type.Literal('swedish'),
      Type.Literal('swekarlxii'),
      Type.Literal('swekarlxii1873'),
      Type.Literal('synodal'),
      Type.Literal('tagalog'),
      Type.Literal('tausug'),
      Type.Literal('textusreceptus'),
      Type.Literal('thai'),
      Type.Literal('tischendorf'),
      Type.Literal('tpikjpb'),
      Type.Literal('turhadi'),
      Type.Literal('turkish'),
      Type.Literal('tyndale'),
      Type.Literal('ukranian'),
      Type.Literal('ukrogienko'),
      Type.Literal('uma'),
      Type.Literal('valera'),
      Type.Literal('vietnamese'),
      Type.Literal('vulgate'),
      Type.Literal('wb'),
      Type.Literal('web'),
      Type.Literal('westcotthort'),
      Type.Literal('westernarmenian'),
      Type.Literal('weymouth'),
      Type.Literal('wycliffe'),
      Type.Literal('ylt'),
      Type.Literal('zhuromsky'),
    ]),
  ),
)
export const BookParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 89,
        () => 'must be <= 89',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ChapterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const NotFoundResponse = {
  description: 'No such file: the translation, book or chapter is not part of this tree',
}
