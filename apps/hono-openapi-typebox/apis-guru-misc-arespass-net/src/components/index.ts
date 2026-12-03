import { Type, type Static } from 'typebox'

export const AboutSchema = Type.Object(
  {
    apiReleaseDateIso8601: Type.Optional(
      Type.String({ description: '**The release date of this API, ISO 8601 format.**\n' }),
    ),
    apiVersion: Type.Optional(
      Type.Object({
        majorNumber: Type.Optional(Type.Integer({ description: 'This API version major number.' })),
        minorNumber: Type.Optional(Type.Integer({ description: 'This API version minor number.' })),
      }),
    ),
    availableLanguagesIso639_1: Type.Optional(
      Type.String({
        description:
          '**The list of available languages.**\n\nEach language is identified by its ISO 639-1, two-letter code.\n\nThe list elements are comma-separated and sorted in ascending order.\n',
      }),
    ),
  },
  { ref: 'about', description: '**This API version number**.\n' },
)

export type About = Static<typeof AboutSchema>

export const EcSchema = Type.Object(
  {
    alphabetSequence: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          penalty: Type.Optional(
            Type.Number({
              description:
                'The penalty applied to this character if it is part of an alphabet sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
            }),
          ),
        }),
        {
          description:
            '**The penalty applied to each character that has been found to be part of an alphabet sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
        },
      ),
    ),
    apiVersion: Type.Optional(Type.String({ description: '**This API version number.**\n' })),
    detectedKeyboard: Type.Optional(
      Type.String({ description: '**The detected keyboard, QWERTY or Dvorak.**\n' }),
    ),
    efficiency: Type.Optional(
      Type.Number({
        description:
          '**The ratio entropy / idealEntropy.**\n\nIt is a float number in the range [0, 1].\n',
      }),
    ),
    entropy: Type.Optional(
      Type.Number({
        description:
          '**The entropy calculated for the input password.**\n\nIt is measured in bits.\n',
      }),
    ),
    entropyDistribution: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          percentage: Type.Optional(
            Type.Number({
              description:
                'The amount of entropy contributed by this character, expressed as percentage of the total.',
            }),
          ),
        }),
        {
          description:
            '**The distribution of the calculated entropy among the password characters.**\n',
        },
      ),
    ),
    idealEntropy: Type.Optional(
      Type.Number({
        description:
          '**The Shannon entropy.**\n\nThe Shannon entropy is the entropy calculated if no penalizations - words, number sequence, alphabet sequence, etc - were found in the password.\n\nIt is measured in bits.\n',
      }),
    ),
    keyboardSequence: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          penalty: Type.Optional(
            Type.Number({
              description:
                'The penalty applied to this character if it is part of a keyboard sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
            }),
          ),
        }),
        {
          description:
            '**The penalty applied to each character that has been found to be part of a keyboard sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
        },
      ),
    ),
    l33tPassword: Type.Optional(
      Type.String({ description: 'The analyzed password after the l33t substitution.' }),
    ),
    nonUniformEntropyDistributionPenalty: Type.Optional(
      Type.Number({
        description:
          '**The penalty applied to the whole password because of irregular entropy distribution.**\n\nThis penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      }),
    ),
    numberSequence: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          penalty: Type.Optional(
            Type.Number({
              description:
                'The penalty applied to this character if it is part of a number sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
            }),
          ),
        }),
        {
          description:
            '**The penalty applied to each character that has been found to be part of a number sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
        },
      ),
    ),
    password: Type.Optional(Type.String({ description: 'The analyzed password.' })),
    passwordLength: Type.Optional(
      Type.Integer({ description: 'The number of characters the password has.' }),
    ),
    penalty: Type.Optional(
      Type.Number({
        description:
          '**The penalty applied to each character that has been found to be part of a word, number sequence, alphabet sequence, etc.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n\nIts value is equal to the value of the input parameter *penalty*.\n',
      }),
    ),
    repeatedChars: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          penalty: Type.Optional(
            Type.Number({
              description:
                'The penalty applied to this character if it is repeated.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
            }),
          ),
        }),
        {
          description:
            '**The penalty applied to each character that are repeated**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.          \n',
        },
      ),
    ),
    requestId: Type.Optional(
      Type.String({
        description: '**The identifier of the request that corresponds to this response.**\n',
      }),
    ),
    requestTimestamp: Type.Optional(
      Type.Number({
        description:
          '**The timestamp for this response.**\n\nMilliseconds from the epoch of 1970-01-01T00:00:00Z.\n',
      }),
    ),
    summary: Type.Optional(
      Type.Array(
        Type.String({
          description:
            '**A human-readable summary of the password analysis.**\n\nThis human readable summary is not intended to be parsed.\n',
        }),
      ),
    ),
    total: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          penalty: Type.Optional(
            Type.Number({
              description:
                'The total penalty applied to each character.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
            }),
          ),
        }),
        {
          description:
            '**The total penalty applied to each character.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
        },
      ),
    ),
    words: Type.Optional(
      Type.Array(
        Type.Object({
          char: Type.Optional(Type.String({ description: 'The n-th character.' })),
          l33tchar: Type.Optional(
            Type.String({ description: 'The n-th character after the l33t transformation.' }),
          ),
          penalty: Type.Optional(
            Type.Number({
              description:
                'The penalty applied to this character if it is part of a word.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
            }),
          ),
        }),
        {
          description:
            '**The penalty applied to each character that has been found to be part of a word.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
        },
      ),
    ),
  },
  { ref: 'ec' },
)

export type Ec = Static<typeof EcSchema>
