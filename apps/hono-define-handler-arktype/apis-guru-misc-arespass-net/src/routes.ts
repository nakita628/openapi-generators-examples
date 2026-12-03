import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AboutSchema = type({
  'apiReleaseDateIso8601?': type('string').describe(
    '**The release date of this API, ISO 8601 format.**\n',
  ),
  'apiVersion?': type({
    'majorNumber?': type('number.integer').describe('This API version major number.'),
    'minorNumber?': type('number.integer').describe('This API version minor number.'),
  }),
  'availableLanguagesIso639_1?': type('string').describe(
    '**The list of available languages.**\n\nEach language is identified by its ISO 639-1, two-letter code.\n\nThe list elements are comma-separated and sorted in ascending order.\n',
  ),
}).describe('**This API version number**.\n')

export type About = typeof AboutSchema.infer

export const EcSchema = type({
  'alphabetSequence?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'penalty?': type('number').describe(
        'The penalty applied to this character if it is part of an alphabet sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    }),
  )
    .array()
    .describe(
      '**The penalty applied to each character that has been found to be part of an alphabet sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    ),
  'apiVersion?': type('string').describe('**This API version number.**\n'),
  'detectedKeyboard?': type('string').describe('**The detected keyboard, QWERTY or Dvorak.**\n'),
  'efficiency?': type('number').describe(
    '**The ratio entropy / idealEntropy.**\n\nIt is a float number in the range [0, 1].\n',
  ),
  'entropy?': type('number').describe(
    '**The entropy calculated for the input password.**\n\nIt is measured in bits.\n',
  ),
  'entropyDistribution?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'percentage?': type('number').describe(
        'The amount of entropy contributed by this character, expressed as percentage of the total.',
      ),
    }),
  )
    .array()
    .describe('**The distribution of the calculated entropy among the password characters.**\n'),
  'idealEntropy?': type('number').describe(
    '**The Shannon entropy.**\n\nThe Shannon entropy is the entropy calculated if no penalizations - words, number sequence, alphabet sequence, etc - were found in the password.\n\nIt is measured in bits.\n',
  ),
  'keyboardSequence?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'penalty?': type('number').describe(
        'The penalty applied to this character if it is part of a keyboard sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    }),
  )
    .array()
    .describe(
      '**The penalty applied to each character that has been found to be part of a keyboard sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    ),
  'l33tPassword?': type('string').describe('The analyzed password after the l33t substitution.'),
  'nonUniformEntropyDistributionPenalty?': type('number').describe(
    '**The penalty applied to the whole password because of irregular entropy distribution.**\n\nThis penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
  ),
  'numberSequence?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'penalty?': type('number').describe(
        'The penalty applied to this character if it is part of a number sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    }),
  )
    .array()
    .describe(
      '**The penalty applied to each character that has been found to be part of a number sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    ),
  'password?': type('string').describe('The analyzed password.'),
  'passwordLength?': type('number.integer').describe('The number of characters the password has.'),
  'penalty?': type('number').describe(
    '**The penalty applied to each character that has been found to be part of a word, number sequence, alphabet sequence, etc.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n\nIts value is equal to the value of the input parameter *penalty*.\n',
  ),
  'repeatedChars?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'penalty?': type('number').describe(
        'The penalty applied to this character if it is repeated.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    }),
  )
    .array()
    .describe(
      '**The penalty applied to each character that are repeated**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.          \n',
    ),
  'requestId?': type('string').describe(
    '**The identifier of the request that corresponds to this response.**\n',
  ),
  'requestTimestamp?': type('number').describe(
    '**The timestamp for this response.**\n\nMilliseconds from the epoch of 1970-01-01T00:00:00Z.\n',
  ),
  'summary?': type(
    type('string').describe(
      '**A human-readable summary of the password analysis.**\n\nThis human readable summary is not intended to be parsed.\n',
    ),
  ).array(),
  'total?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'penalty?': type('number').describe(
        'The total penalty applied to each character.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
      ),
    }),
  )
    .array()
    .describe(
      '**The total penalty applied to each character.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    ),
  'words?': type(
    type({
      'char?': type('string').describe('The n-th character.'),
      'l33tchar?': type('string').describe('The n-th character after the l33t transformation.'),
      'penalty?': type('number').describe(
        'The penalty applied to this character if it is part of a word.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
      ),
    }),
  )
    .array()
    .describe(
      '**The penalty applied to each character that has been found to be part of a word.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    ),
})

export type Ec = typeof EcSchema.infer

export const getAboutHandler = defineHandler({
  query: { '~standard': type({ 'outputFormat?': 'string' })['~standard'] },
  response: { '~standard': AboutSchema['~standard'] },
})

export const getEcHandler = defineHandler({
  query: {
    '~standard': type({
      password: 'string',
      'outputFormat?': 'string',
      'penalty?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reqId?': 'string',
    })['~standard'],
  },
  response: { '~standard': EcSchema['~standard'] },
})
