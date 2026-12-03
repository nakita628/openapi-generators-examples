import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthFailedSchema, RateLimitSchema } from '../components'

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

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description:
      'Get the current credit balance and number of free API calls.\n\nNotes:\n\n* Balance changes may be delayed by several seconds. To locally keep track of your credit balance, you should therefore only call this endpoint initially (or e.g. when the user manually triggers a refresh), then use the `X-Credits-Charged` response header returned with each image processing response to adjust the local balance.\n\n* The "*sizes*" field is always "all", is deprecated and will soon be removed.\n',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.Object({
                      attributes: Type.Optional(
                        Type.Object({
                          api: Type.Optional(
                            Type.Object({
                              free_calls: Type.Optional(Type.Integer({ examples: [50] })),
                              sizes: Type.Optional(Type.String({ examples: ['all'] })),
                            }),
                          ),
                          credits: Type.Optional(
                            Type.Object({
                              enterprise: Type.Optional(Type.Number({ examples: [0] })),
                              payg: Type.Optional(Type.Number({ examples: [50] })),
                              subscription: Type.Optional(Type.Number({ examples: [150] })),
                              total: Type.Optional(Type.Number({ examples: [200] })),
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(AuthFailedSchema)) } },
        description: 'Error: Authentication failed',
      },
      '429': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(RateLimitSchema)) } },
        description: 'Error: Rate limit exceeded',
      },
    },
    summary: 'Fetch credit balance and free API calls.',
    tags: ['Fetch account info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
