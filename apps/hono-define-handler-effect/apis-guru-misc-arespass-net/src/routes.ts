import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AboutSchema = Schema.Struct({
  apiReleaseDateIso8601: Schema.optionalKey(
    Schema.String.annotate({ description: '**The release date of this API, ISO 8601 format.**\n' }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.Struct({
      majorNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'This API version major number.',
        }),
      ),
      minorNumber: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'This API version minor number.',
        }),
      ),
    }),
  ),
  availableLanguagesIso639_1: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**The list of available languages.**\n\nEach language is identified by its ISO 639-1, two-letter code.\n\nThe list elements are comma-separated and sorted in ascending order.\n',
    }),
  ),
}).annotate({ description: '**This API version number**.\n' })

export type About = Schema.Schema.Type<typeof AboutSchema>

export const EcSchema = Schema.Struct({
  alphabetSequence: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        penalty: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The penalty applied to this character if it is part of an alphabet sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The penalty applied to each character that has been found to be part of an alphabet sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({ description: '**This API version number.**\n' }),
  ),
  detectedKeyboard: Schema.optionalKey(
    Schema.String.annotate({ description: '**The detected keyboard, QWERTY or Dvorak.**\n' }),
  ),
  efficiency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**The ratio entropy / idealEntropy.**\n\nIt is a float number in the range [0, 1].\n',
    }),
  ),
  entropy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**The entropy calculated for the input password.**\n\nIt is measured in bits.\n',
    }),
  ),
  entropyDistribution: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        percentage: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The amount of entropy contributed by this character, expressed as percentage of the total.',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The distribution of the calculated entropy among the password characters.**\n',
    }),
  ),
  idealEntropy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**The Shannon entropy.**\n\nThe Shannon entropy is the entropy calculated if no penalizations - words, number sequence, alphabet sequence, etc - were found in the password.\n\nIt is measured in bits.\n',
    }),
  ),
  keyboardSequence: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        penalty: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The penalty applied to this character if it is part of a keyboard sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The penalty applied to each character that has been found to be part of a keyboard sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    }),
  ),
  l33tPassword: Schema.optionalKey(
    Schema.String.annotate({ description: 'The analyzed password after the l33t substitution.' }),
  ),
  nonUniformEntropyDistributionPenalty: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**The penalty applied to the whole password because of irregular entropy distribution.**\n\nThis penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    }),
  ),
  numberSequence: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        penalty: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The penalty applied to this character if it is part of a number sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The penalty applied to each character that has been found to be part of a number sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    }),
  ),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'The analyzed password.' })),
  passwordLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of characters the password has.',
    }),
  ),
  penalty: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**The penalty applied to each character that has been found to be part of a word, number sequence, alphabet sequence, etc.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n\nIts value is equal to the value of the input parameter *penalty*.\n',
    }),
  ),
  repeatedChars: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        penalty: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The penalty applied to this character if it is repeated.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The penalty applied to each character that are repeated**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.          \n',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: '**The identifier of the request that corresponds to this response.**\n',
    }),
  ),
  requestTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**The timestamp for this response.**\n\nMilliseconds from the epoch of 1970-01-01T00:00:00Z.\n',
    }),
  ),
  summary: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          '**A human-readable summary of the password analysis.**\n\nThis human readable summary is not intended to be parsed.\n',
      }),
    ),
  ),
  total: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        penalty: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The total penalty applied to each character.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The total penalty applied to each character.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    }),
  ),
  words: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        char: Schema.optionalKey(Schema.String.annotate({ description: 'The n-th character.' })),
        l33tchar: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The n-th character after the l33t transformation.',
          }),
        ),
        penalty: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The penalty applied to this character if it is part of a word.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
          }),
        ),
      }),
    ).annotate({
      description:
        '**The penalty applied to each character that has been found to be part of a word.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    }),
  ),
})

export type Ec = Schema.Schema.Type<typeof EcSchema>

export const getAboutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ outputFormat: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AboutSchema),
})

export const getEcHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.String,
      outputFormat: Schema.optionalKey(Schema.String),
      penalty: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      reqId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EcSchema),
})
