import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypeaheadListRequestSchema,
  TypeaheadListResponseSchema,
  BadRequestResponse,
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

export const resourceTypeaheadUrlPathPlaceholderHandler = new Hono().get(
  '/resource_typeahead_url_path_placeholder',
  describeRoute({
    summary: 'Get lookup typeahead results',
    description:
      "_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGets typeahead results to render as a dropdown list in the resource lookup input field.\n\nWhen the user types into the lookup input field, Asana will send a request containing the entered string to the application's `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. When the user selects an item from the list, Asana will send a [resource attach](/reference/attachresource) request to the app server, then process the response and render the attached resource in the widget.",
    tags: ['Lookups'],
    operationId: 'getTypeaheadResults',
    responses: {
      '200': {
        description: 'Successfully retrieved typeahead results.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TypeaheadListResponseSchema)) },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator('json', toStandardSchemaV1(TypeaheadListRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
