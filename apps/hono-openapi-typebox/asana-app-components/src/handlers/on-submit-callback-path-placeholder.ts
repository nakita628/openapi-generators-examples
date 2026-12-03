import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachedResourceResponseSchema,
  FormMetadataResponseSchema,
  OnSubmitCallbackRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const onSubmitCallbackPathPlaceholderHandler = new Hono().post(
  '/on_submit_callback_path_placeholder',
  describeRoute({
    summary: 'On submit callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a form is submitted. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/a58c2641ab72105505ea9d63cf27098d79e56c71/ac-form-on-submit.png" alt="App components form on submit request flow"/>\n</a>',
    tags: ['Modal forms'],
    operationId: 'onFormSubmit',
    responses: {
      '200': {
        description: 'Successfully attached the resource created by the form.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachedResourceResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Something was wrong with the form data.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FormMetadataResponseSchema)) },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator('json', toStandardSchemaV1(OnSubmitCallbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
