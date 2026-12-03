import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthFailedSchema,
  ImprovementProgramJsonSchema,
  ImprovementProgramJsonResponseSchema,
  RateLimitSchema,
} from '../components'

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

export const improveHandler = new Hono().post(
  '/improve',
  describeRoute({
    description:
      'Submit an image to the remove.bg Improvement program\n* Contribute an image that remove.bg is currently not able to remove the background from properly\n* Help us make remove.bg better\n* Get better results for similiar images in the future\n\nNotes:\n  * By submitting images through the API you agree to the <a target="_blank" rel="noopener" href="/ipc">Improvement Program Conditions</a>\n  * File size: up to 12MB\n  * up to 100 files per day. <br> Higher Rate Limits are available for Enterprise customers <a href="/support/contact?subject=Improvement+Program+Rate+Limit">upon request</a>.\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n\nPlease note that submissions are used on a best-effort basis and the extent of expected improvement varies depending on many factors, including the number of provided images, their complexity and visual similarity. Improvements usually take several weeks to become effective.\n',
    responses: {
      '200': {
        content: {
          '*/*': { schema: resolver(toStandardSchemaV1(ImprovementProgramJsonResponseSchema)) },
        },
        description: 'Image submitted',
      },
      '400': {
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  errors: Type.Optional(
                    Type.Array(
                      Type.Object({
                        title: Type.Optional(
                          Type.String({
                            description: 'Error message',
                            examples: ['File too large'],
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Error: Invalid parameters or input file unprocessable',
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
    tags: ['Improvement Program'],
  }),
  validator('json', toStandardSchemaV1(ImprovementProgramJsonSchema)),
  validator('form', toStandardSchemaV1(ImprovementProgramJsonSchema)),
  (c) => { throw new Error('Not implemented') },
)
