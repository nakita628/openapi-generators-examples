import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FormMetadataResponseSchema,
  ActionFormOnChangeRequestSchema,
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

export const actionOnChangeCallbackPathPlaceholderHandler = new Hono().post(
  '/action.on_change_callback_path_placeholder',
  describeRoute({
    summary: 'On action change callback',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nThe callback request made to an app server when a watched field\'s value changes within an action form. The request is subject to a 10-second timeout if no response is received from the app server. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/e17aad6e1b091b6fa410679d417d4c48643339ea/ac-rule-on-change.png" alt="App components rule on change request flow"/>\n</a>',
    tags: ['Rule actions'],
    operationId: 'onActionFormChange',
    responses: {
      '200': {
        description: 'Successfully returned the new state of the form.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FormMetadataResponseSchema)) },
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
  validator('json', toStandardSchemaV1(ActionFormOnChangeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
