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
import { RuleActionTypeaheadUrlPathPlaceholderModel } from './model'

export const ruleActionTypeaheadUrlPathPlaceholder = new Elysia()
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
  .get('/rule_action_typeahead_url_path_placeholder', ({ body }) => { throw new Error('Not implemented') }, {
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
      tags: ['Rule actions'],
      summary: 'Get rule action typeahead results',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nIn a rule action typeahead form field, this operation gets typeahead results to render as a dropdown list. Typeahead results are limited to 50 items.\n\nWhen the user types into a rule action form field, Asana will send a request containing the entered string to the application\'s `typeahead_url`. The list of [TypeaheadItem](/reference/lookups#typeaheaditem)s in the response will then be rendered in a dropdown list. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9f4a9e93ba7e91e44c4ab09eeecf440992a5d789/ac-rule-typeahead.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/9f4a9e93ba7e91e44c4ab09eeecf440992a5d789/ac-rule-typeahead.png" alt="App components rule typeahead request flow"/>\n</a>',
      operationId: 'getRuleActionTypeaheadResults',
    },
  })
