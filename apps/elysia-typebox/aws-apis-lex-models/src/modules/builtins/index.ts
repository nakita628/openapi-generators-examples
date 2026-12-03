import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  BuiltinIntentMetadataSchema,
  BuiltinIntentMetadataListSchema,
  BuiltinIntentSignatureSchema,
  BuiltinIntentSlotSchema,
  BuiltinIntentSlotListSchema,
  BuiltinSlotTypeMetadataSchema,
  BuiltinSlotTypeMetadataListSchema,
  BuiltinSlotTypeSignatureSchema,
  GetBuiltinIntentResponseSchema,
  GetBuiltinIntentsResponseSchema,
  GetBuiltinSlotTypesResponseSchema,
  InternalFailureExceptionSchema,
  LimitExceededExceptionSchema,
  LocaleSchema,
  LocaleListSchema,
  NextTokenSchema,
  NotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { BuiltinsModel } from './model'

export const builtins = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    BuiltinIntentMetadata: BuiltinIntentMetadataSchema,
    BuiltinIntentMetadataList: BuiltinIntentMetadataListSchema,
    BuiltinIntentSignature: BuiltinIntentSignatureSchema,
    BuiltinIntentSlot: BuiltinIntentSlotSchema,
    BuiltinIntentSlotList: BuiltinIntentSlotListSchema,
    BuiltinSlotTypeMetadata: BuiltinSlotTypeMetadataSchema,
    BuiltinSlotTypeMetadataList: BuiltinSlotTypeMetadataListSchema,
    BuiltinSlotTypeSignature: BuiltinSlotTypeSignatureSchema,
    GetBuiltinIntentResponse: GetBuiltinIntentResponseSchema,
    GetBuiltinIntentsResponse: GetBuiltinIntentsResponseSchema,
    GetBuiltinSlotTypesResponse: GetBuiltinSlotTypesResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Locale: LocaleSchema,
    LocaleList: LocaleListSchema,
    NextToken: NextTokenSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
  })
  .get('/builtins/intents/:signature', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BuiltinsModel.GetBuiltinIntentParams,
    headers: BuiltinsModel.GetBuiltinIntentHeaders,
    response: {
      200: 'GetBuiltinIntentResponse',
      480: 'NotFoundException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about a built-in intent.</p> <p>This operation requires permission for the <code>lex:GetBuiltinIntent</code> action.</p>',
      operationId: 'GetBuiltinIntent',
    },
  })
  .get('/builtins/intents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BuiltinsModel.GetBuiltinIntentsQuery,
    headers: BuiltinsModel.GetBuiltinIntentsHeaders,
    response: {
      200: 'GetBuiltinIntentsResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of built-in intents that meet the specified criteria.</p> <p>This operation requires permission for the <code>lex:GetBuiltinIntents</code> action.</p>',
      operationId: 'GetBuiltinIntents',
    },
  })
  .get('/builtins/slottypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BuiltinsModel.GetBuiltinSlotTypesQuery,
    headers: BuiltinsModel.GetBuiltinSlotTypesHeaders,
    response: {
      200: 'GetBuiltinSlotTypesResponse',
      480: 'LimitExceededException',
      481: 'InternalFailureException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of built-in slot types that meet the specified criteria.</p> <p>For a list of built-in slot types, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/slot-type-reference">Slot Type Reference</a> in the <i>Alexa Skills Kit</i>.</p> <p>This operation requires permission for the <code>lex:GetBuiltInSlotTypes</code> action.</p>',
      operationId: 'GetBuiltinSlotTypes',
    },
  })
