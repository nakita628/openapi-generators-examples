import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const wordJsonHandler = new Hono()
  .get(
    '/word.json/:word/audio',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/definitions',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partOfSpeech: Type.Optional(
          Type.Union([
            Type.Literal('noun'),
            Type.Literal('adjective'),
            Type.Literal('verb'),
            Type.Literal('adverb'),
            Type.Literal('interjection'),
            Type.Literal('pronoun'),
            Type.Literal('preposition'),
            Type.Literal('abbreviation'),
            Type.Literal('affix'),
            Type.Literal('article'),
            Type.Literal('auxiliary-verb'),
            Type.Literal('conjunction'),
            Type.Literal('definite-article'),
            Type.Literal('family-name'),
            Type.Literal('given-name'),
            Type.Literal('idiom'),
            Type.Literal('imperative'),
            Type.Literal('noun-plural'),
            Type.Literal('noun-posessive'),
            Type.Literal('past-participle'),
            Type.Literal('phrasal-prefix'),
            Type.Literal('proper-noun'),
            Type.Literal('proper-noun-plural'),
            Type.Literal('proper-noun-posessive'),
            Type.Literal('suffix'),
            Type.Literal('verb-intransitive'),
            Type.Literal('verb-transitive'),
          ]),
        ),
        includeRelated: Type.Optional(Type.String({ default: 'false' })),
        sourceDictionaries: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('ahd-5'),
            Type.Literal('century'),
            Type.Literal('wiktionary'),
            Type.Literal('webster'),
            Type.Literal('wordnet'),
          ]),
        ),
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        includeTags: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/etymologies',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/examples',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeDuplicates: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        skip: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/frequency',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        startYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1800' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endYear: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2012' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/hyphenation',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        sourceDictionary: Type.Optional(
          Type.Union([
            Type.Literal('ahd-5'),
            Type.Literal('century'),
            Type.Literal('wiktionary'),
            Type.Literal('webster'),
            Type.Literal('wordnet'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/phrases',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        wlmi: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/pronunciations',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        sourceDictionary: Type.Optional(
          Type.Union([
            Type.Literal('ahd-5'),
            Type.Literal('century'),
            Type.Literal('cmu'),
            Type.Literal('macmillan'),
            Type.Literal('wiktionary'),
            Type.Literal('webster'),
            Type.Literal('wordnet'),
          ]),
        ),
        typeFormat: Type.Optional(
          Type.Union([
            Type.Literal('ahd-5'),
            Type.Literal('arpabet'),
            Type.Literal('gcide-diacritical'),
            Type.Literal('IPA'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/relatedWords',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        relationshipTypes: Type.Optional(
          Type.Union([
            Type.Literal('synonym'),
            Type.Literal('antonym'),
            Type.Literal('variant'),
            Type.Literal('equivalent'),
            Type.Literal('cross-reference'),
            Type.Literal('related-word'),
            Type.Literal('rhyme'),
            Type.Literal('form'),
            Type.Literal('etymologically-related-term'),
            Type.Literal('hypernym'),
            Type.Literal('hyponym'),
            Type.Literal('inflected-form'),
            Type.Literal('primary'),
            Type.Literal('same-context'),
            Type.Literal('verb-form'),
            Type.Literal('verb-stem'),
            Type.Literal('has_topic'),
          ]),
        ),
        limitPerRelationshipType: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/scrabbleScore',
    tbValidator('param', Type.Object({ word: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/word.json/:word/topExample',
    tbValidator('param', Type.Object({ word: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        useCanonical: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
