import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemDetailsSchema, PostureFieldListResponseSchema } from '../components'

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

export const postureFieldsHandler = new Hono().get(
  '/posture_fields',
  describeRoute({
    description:
      "Lists every field a Policy's `postures` expression can test, with its type, operators, and platforms. Filter by `provider` to keep the response small.\n\nOne node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n",
    operationId: 'PortalAPI.PostureFieldController.index',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PostureFieldListResponseSchema)),
          },
        },
        description: 'Posture Field Response',
      },
      '400': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'The request could not be processed.',
              status: 400,
              title: 'Bad Request',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'Authentication credentials were missing or invalid.',
              status: 401,
              title: 'Unauthorized',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/problem+json': {
            example: {
              detail: 'You do not have permission to perform this action.',
              status: 403,
              title: 'Forbidden',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Forbidden',
      },
      '429': {
        content: {
          'application/problem+json': {
            example: {
              detail:
                'Rate limit exceeded. Retry after the time indicated in the Retry-After header.',
              status: 429,
              title: 'Too Many Requests',
              type: 'about:blank',
            },
            schema: resolver(toStandardSchemaV1(ProblemDetailsSchema)),
          },
        },
        description: 'Too Many Requests',
      },
    },
    summary: 'List Posture Fields',
    tags: ['Policies'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        provider: Type.Optional(
          Type.Union([
            Type.Literal('firezone'),
            Type.Literal('intune'),
            Type.Literal('iru'),
            Type.Literal('defender'),
            Type.Literal('santa'),
            Type.Literal('sentinelone'),
            Type.Literal('sophos'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
