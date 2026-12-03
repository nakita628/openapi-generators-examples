import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AboutSchema = v.pipe(
  v.partial(
    v.object({
      apiReleaseDateIso8601: v.pipe(
        v.string(),
        v.description('**The release date of this API, ISO 8601 format.**\n'),
      ),
      apiVersion: v.partial(
        v.object({
          majorNumber: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('This API version major number.'),
          ),
          minorNumber: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('This API version minor number.'),
          ),
        }),
      ),
      availableLanguagesIso639_1: v.pipe(
        v.string(),
        v.description(
          '**The list of available languages.**\n\nEach language is identified by its ISO 639-1, two-letter code.\n\nThe list elements are comma-separated and sorted in ascending order.\n',
        ),
      ),
    }),
  ),
  v.description('**This API version number**.\n'),
)

export type About = v.InferOutput<typeof AboutSchema>

export const EcSchema = v.partial(
  v.object({
    alphabetSequence: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            penalty: v.pipe(
              v.number(),
              v.description(
                'The penalty applied to this character if it is part of an alphabet sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The penalty applied to each character that has been found to be part of an alphabet sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    ),
    apiVersion: v.pipe(v.string(), v.description('**This API version number.**\n')),
    detectedKeyboard: v.pipe(
      v.string(),
      v.description('**The detected keyboard, QWERTY or Dvorak.**\n'),
    ),
    efficiency: v.pipe(
      v.number(),
      v.description(
        '**The ratio entropy / idealEntropy.**\n\nIt is a float number in the range [0, 1].\n',
      ),
    ),
    entropy: v.pipe(
      v.number(),
      v.description(
        '**The entropy calculated for the input password.**\n\nIt is measured in bits.\n',
      ),
    ),
    entropyDistribution: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            percentage: v.pipe(
              v.number(),
              v.description(
                'The amount of entropy contributed by this character, expressed as percentage of the total.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The distribution of the calculated entropy among the password characters.**\n',
      ),
    ),
    idealEntropy: v.pipe(
      v.number(),
      v.description(
        '**The Shannon entropy.**\n\nThe Shannon entropy is the entropy calculated if no penalizations - words, number sequence, alphabet sequence, etc - were found in the password.\n\nIt is measured in bits.\n',
      ),
    ),
    keyboardSequence: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            penalty: v.pipe(
              v.number(),
              v.description(
                'The penalty applied to this character if it is part of a keyboard sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The penalty applied to each character that has been found to be part of a keyboard sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    ),
    l33tPassword: v.pipe(
      v.string(),
      v.description('The analyzed password after the l33t substitution.'),
    ),
    nonUniformEntropyDistributionPenalty: v.pipe(
      v.number(),
      v.description(
        '**The penalty applied to the whole password because of irregular entropy distribution.**\n\nThis penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    ),
    numberSequence: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            penalty: v.pipe(
              v.number(),
              v.description(
                'The penalty applied to this character if it is part of a number sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The penalty applied to each character that has been found to be part of a number sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    ),
    password: v.pipe(v.string(), v.description('The analyzed password.')),
    passwordLength: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of characters the password has.'),
    ),
    penalty: v.pipe(
      v.number(),
      v.description(
        '**The penalty applied to each character that has been found to be part of a word, number sequence, alphabet sequence, etc.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n\nIts value is equal to the value of the input parameter *penalty*.\n',
      ),
    ),
    repeatedChars: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            penalty: v.pipe(
              v.number(),
              v.description(
                'The penalty applied to this character if it is repeated.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The penalty applied to each character that are repeated**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.          \n',
      ),
    ),
    requestId: v.pipe(
      v.string(),
      v.description('**The identifier of the request that corresponds to this response.**\n'),
    ),
    requestTimestamp: v.pipe(
      v.number(),
      v.description(
        '**The timestamp for this response.**\n\nMilliseconds from the epoch of 1970-01-01T00:00:00Z.\n',
      ),
    ),
    summary: v.array(
      v.pipe(
        v.string(),
        v.description(
          '**A human-readable summary of the password analysis.**\n\nThis human readable summary is not intended to be parsed.\n',
        ),
      ),
    ),
    total: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            penalty: v.pipe(
              v.number(),
              v.description(
                'The total penalty applied to each character.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The total penalty applied to each character.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    ),
    words: v.pipe(
      v.array(
        v.partial(
          v.object({
            char: v.pipe(v.string(), v.description('The n-th character.')),
            l33tchar: v.pipe(
              v.string(),
              v.description('The n-th character after the l33t transformation.'),
            ),
            penalty: v.pipe(
              v.number(),
              v.description(
                'The penalty applied to this character if it is part of a word.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
              ),
            ),
          }),
        ),
      ),
      v.description(
        '**The penalty applied to each character that has been found to be part of a word.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
      ),
    ),
  }),
)

export type Ec = v.InferOutput<typeof EcSchema>

export const getAboutHandler = defineHandler({
  query: v.partial(v.object({ outputFormat: v.string() })),
  response: AboutSchema,
})

export const getEcHandler = defineHandler({
  query: v.object({
    password: v.string(),
    outputFormat: v.optional(v.string()),
    penalty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    reqId: v.optional(v.string()),
  }),
  response: EcSchema,
})
