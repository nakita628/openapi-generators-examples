import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AboutSchema = z
  .object({
    apiReleaseDateIso8601: z
      .string()
      .meta({ description: '**The release date of this API, ISO 8601 format.**\n' })
      .exactOptional(),
    apiVersion: z
      .object({
        majorNumber: z
          .int()
          .meta({ description: 'This API version major number.' })
          .exactOptional(),
        minorNumber: z
          .int()
          .meta({ description: 'This API version minor number.' })
          .exactOptional(),
      })
      .exactOptional(),
    availableLanguagesIso639_1: z
      .string()
      .meta({
        description:
          '**The list of available languages.**\n\nEach language is identified by its ISO 639-1, two-letter code.\n\nThe list elements are comma-separated and sorted in ascending order.\n',
      })
      .exactOptional(),
  })
  .meta({ description: '**This API version number**.\n' })

export type About = z.infer<typeof AboutSchema>

export const EcSchema = z.object({
  alphabetSequence: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        penalty: z
          .number()
          .meta({
            description:
              'The penalty applied to this character if it is part of an alphabet sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The penalty applied to each character that has been found to be part of an alphabet sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    })
    .exactOptional(),
  apiVersion: z.string().meta({ description: '**This API version number.**\n' }).exactOptional(),
  detectedKeyboard: z
    .string()
    .meta({ description: '**The detected keyboard, QWERTY or Dvorak.**\n' })
    .exactOptional(),
  efficiency: z
    .number()
    .meta({
      description:
        '**The ratio entropy / idealEntropy.**\n\nIt is a float number in the range [0, 1].\n',
    })
    .exactOptional(),
  entropy: z
    .number()
    .meta({
      description:
        '**The entropy calculated for the input password.**\n\nIt is measured in bits.\n',
    })
    .exactOptional(),
  entropyDistribution: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        percentage: z
          .number()
          .meta({
            description:
              'The amount of entropy contributed by this character, expressed as percentage of the total.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The distribution of the calculated entropy among the password characters.**\n',
    })
    .exactOptional(),
  idealEntropy: z
    .number()
    .meta({
      description:
        '**The Shannon entropy.**\n\nThe Shannon entropy is the entropy calculated if no penalizations - words, number sequence, alphabet sequence, etc - were found in the password.\n\nIt is measured in bits.\n',
    })
    .exactOptional(),
  keyboardSequence: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        penalty: z
          .number()
          .meta({
            description:
              'The penalty applied to this character if it is part of a keyboard sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The penalty applied to each character that has been found to be part of a keyboard sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    })
    .exactOptional(),
  l33tPassword: z
    .string()
    .meta({ description: 'The analyzed password after the l33t substitution.' })
    .exactOptional(),
  nonUniformEntropyDistributionPenalty: z
    .number()
    .meta({
      description:
        '**The penalty applied to the whole password because of irregular entropy distribution.**\n\nThis penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    })
    .exactOptional(),
  numberSequence: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        penalty: z
          .number()
          .meta({
            description:
              'The penalty applied to this character if it is part of a number sequence.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The penalty applied to each character that has been found to be part of a number sequence.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    })
    .exactOptional(),
  password: z.string().meta({ description: 'The analyzed password.' }).exactOptional(),
  passwordLength: z
    .int()
    .meta({ description: 'The number of characters the password has.' })
    .exactOptional(),
  penalty: z
    .number()
    .meta({
      description:
        '**The penalty applied to each character that has been found to be part of a word, number sequence, alphabet sequence, etc.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n\nIts value is equal to the value of the input parameter *penalty*.\n',
    })
    .exactOptional(),
  repeatedChars: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        penalty: z
          .number()
          .meta({
            description:
              'The penalty applied to this character if it is repeated.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The penalty applied to each character that are repeated**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.          \n',
    })
    .exactOptional(),
  requestId: z
    .string()
    .meta({ description: '**The identifier of the request that corresponds to this response.**\n' })
    .exactOptional(),
  requestTimestamp: z
    .number()
    .meta({
      description:
        '**The timestamp for this response.**\n\nMilliseconds from the epoch of 1970-01-01T00:00:00Z.\n',
    })
    .exactOptional(),
  summary: z
    .array(
      z
        .string()
        .meta({
          description:
            '**A human-readable summary of the password analysis.**\n\nThis human readable summary is not intended to be parsed.\n',
        }),
    )
    .exactOptional(),
  total: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        penalty: z
          .number()
          .meta({
            description:
              'The total penalty applied to each character.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The total penalty applied to each character.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    })
    .exactOptional(),
  words: z
    .array(
      z.object({
        char: z.string().meta({ description: 'The n-th character.' }).exactOptional(),
        l33tchar: z
          .string()
          .meta({ description: 'The n-th character after the l33t transformation.' })
          .exactOptional(),
        penalty: z
          .number()
          .meta({
            description:
              'The penalty applied to this character if it is part of a word.\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.                \n',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        '**The penalty applied to each character that has been found to be part of a word.**\n\nThe penalty is a float number in the range [0, 1]. Full penalty, 0; no penalty, 1.\n',
    })
    .exactOptional(),
})

export type Ec = z.infer<typeof EcSchema>

export const getAboutHandler = defineHandler({
  query: z.object({ outputFormat: z.string().exactOptional() }),
  response: AboutSchema,
})

export const getEcHandler = defineHandler({
  query: z.object({
    password: z.string(),
    outputFormat: z.string().exactOptional(),
    penalty: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    reqId: z.string().exactOptional(),
  }),
  response: EcSchema,
})
