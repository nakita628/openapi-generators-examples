import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  describeRoute({
    description:
      'Fetch the alert information for an issue in [SARIF](https://lgtm.com/help/lgtm/sarif-results-file) format.\n',
    operationId: 'getIssue',
    responses: {
      '200': {
        content: {
          'application/sarif+json': {
            examples: {},
            schema: resolver(toStandardSchemaV1(Type.Object({}))),
          },
        },
        description: 'Success. Requested data returned.',
      },
    },
    security: [{ 'access-token': [] }],
    summary: 'Get detailed alert information for an issue',
    tags: ['Issues'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        'project-id': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'alert-key': Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
