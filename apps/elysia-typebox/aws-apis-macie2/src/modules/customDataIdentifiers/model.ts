import { t, type UnwrapSchema } from 'elysia'
import { SeverityLevelSchema, StringSchema } from '../../components/schemas'

export const CustomDataIdentifiersModel = {
  BatchGetCustomDataIdentifiersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetCustomDataIdentifiersBody: t.Object({
    ids: t.Optional(
      t.Array(StringSchema, {
        description:
          'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
      }),
    ),
  }),
  CreateCustomDataIdentifierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCustomDataIdentifierBody: t.Object({
    clientToken: t.Optional(
      t.String({
        description:
          'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
      }),
    ),
    ignoreWords: t.Optional(
      t.Array(StringSchema, {
        description:
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
      }),
    ),
    keywords: t.Optional(
      t.Array(StringSchema, {
        description:
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
      }),
    ),
    maximumMatchDistance: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
      }),
    ),
    name: t.String({
      description:
        "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
    }),
    regex: t.String({
      description:
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
    }),
    severityLevels: t.Optional(
      t.Array(SeverityLevelSchema, {
        description:
          "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
      }),
    ),
  }),
  GetCustomDataIdentifierParams: t.Object({ id: t.String() }),
  GetCustomDataIdentifierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteCustomDataIdentifierParams: t.Object({ id: t.String() }),
  DeleteCustomDataIdentifierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCustomDataIdentifiersQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListCustomDataIdentifiersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCustomDataIdentifiersBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of items to include in each page of the response.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'The nextToken string that specifies which page of results to return in a paginated response.',
      }),
    ),
  }),
  TestCustomDataIdentifierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TestCustomDataIdentifierBody: t.Object({
    ignoreWords: t.Optional(
      t.Array(StringSchema, {
        description:
          'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
      }),
    ),
    keywords: t.Optional(
      t.Array(StringSchema, {
        description:
          "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
      }),
    ),
    maximumMatchDistance: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
      }),
    ),
    regex: t.String({
      description:
        'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
    }),
    sampleText: t.String({
      description:
        'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
    }),
  }),
} as const

export type CustomDataIdentifiersModel = {
  [k in keyof typeof CustomDataIdentifiersModel]: UnwrapSchema<
    (typeof CustomDataIdentifiersModel)[k]
  >
}
