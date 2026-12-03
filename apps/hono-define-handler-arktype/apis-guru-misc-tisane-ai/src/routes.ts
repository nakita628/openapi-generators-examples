import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getHypernymsHandler = defineHandler({
  query: { '~standard': type({ 'family?': 'string', 'maxLevel?': 'string' })['~standard'] },
  header: { '~standard': type({ 'ocp-apim-subscription-key?': 'string' })['~standard'] },
  response: { '~standard': type(type('number | string').array()).array()['~standard'] },
})

export const getHyponymsHandler = defineHandler({
  query: { '~standard': type({ 'family?': 'string', 'maxLevel?': 'string' })['~standard'] },
  header: { '~standard': type({ 'ocp-apim-subscription-key?': 'string' })['~standard'] },
})

export const getInflectionsHandler = defineHandler({
  query: {
    '~standard': type({ 'language?': 'string', 'lexeme?': 'string', 'family?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'ocp-apim-subscription-key?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'features?': type(type({ 'index?': 'number', 'value?': 'string' })).array(),
        'isLemma?': 'boolean',
        'text?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getLmFamilyHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string' })['~standard'] },
  header: { '~standard': type({ 'ocp-apim-subscription-key?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'definition?': 'string',
      'description?': 'string',
      'hypernyms?': 'number[][]',
      'permId?': 'string',
      'requestId?': 'string',
      'wikidata?': 'string',
      'wordnet30?': 'string',
    })['~standard'],
  },
})

export const getSensesHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string', 'word?': 'string' })['~standard'] },
  header: { '~standard': type({ 'ocp-apim-subscription-key?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'families?': type(
          type({ 'Key?': 'number', 'Value?': type({}), 'definition?': 'string' }),
        ).array(),
        'features?': type(
          type({ 'index?': 'number', 'type?': 'string', 'value?': 'string' }),
        ).array(),
        'frequency?': 'number',
        'isLemma?': 'boolean',
        'legacyMapId?': 'number',
        'lemma?': 'string',
        'lexemeId?': 'number',
      }),
    ).array()['~standard'],
  },
})

export const getValuesHandler = defineHandler({
  query: {
    '~standard': type({ 'language?': 'string', 'type?': 'string', 'description?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'ocp-apim-subscription-key?': 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})
