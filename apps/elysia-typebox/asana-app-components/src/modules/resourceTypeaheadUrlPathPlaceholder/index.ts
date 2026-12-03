import { Elysia } from 'elysia'
import {
  BadRequestResponseSchema,
  ForbiddenResponseSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  RootUIComponentRequestSchema,
  TypeaheadItemSchema,
  TypeaheadListRequestSchema,
  TypeaheadListResponseSchema,
  UnauthorizedResponseSchema,
} from '../../components/schemas'
import { ResourceTypeaheadUrlPathPlaceholderModel } from './model'

export const resourceTypeaheadUrlPathPlaceholder = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    RootUIComponentRequest: RootUIComponentRequestSchema,
    TypeaheadItem: TypeaheadItemSchema,
    TypeaheadListRequest: TypeaheadListRequestSchema,
    TypeaheadListResponse: TypeaheadListResponseSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
  })
  .get('/resource_typeahead_url_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TypeaheadListRequest',
    response: {
      200: 'TypeaheadListResponse',
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Lookups'],
      summary: 'Get lookup typeahead results',
      description:
        "_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGets typeahead results to render as a dropdown list in the resource lookup input field.\n\nWhen the user types into the lookup input field, Asana will send a request containing the entered string to the application's `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. When the user selects an item from the list, Asana will send a [resource attach](/reference/attachresource) request to the app server, then process the response and render the attached resource in the widget.",
      operationId: 'getTypeaheadResults',
    },
  })
