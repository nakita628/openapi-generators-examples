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
import { ModalFormTypeaheadUrlPathPlaceholderModel } from './model'

export const modalFormTypeaheadUrlPathPlaceholder = new Elysia()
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
  .get('/modal_form_typeahead_url_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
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
      tags: ['Modal forms'],
      summary: 'Get modal form typeahead results',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nIf a modal form field is of type `typehead`, this operation gets typeahead results to render as a dropdown list.\n\nWhen the user types into a modal form form field, Asana will send a request containing the entered string to the application\'s `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ddc32f45cb458d111912b8fe8353bf8f682d6b9/ac-form-typeahead.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ddc32f45cb458d111912b8fe8353bf8f682d6b9/ac-form-typeahead.png" alt="App components form typeahead request flow"/>\n</a>',
      operationId: 'getModalFormTypeaheadResults',
    },
  })
