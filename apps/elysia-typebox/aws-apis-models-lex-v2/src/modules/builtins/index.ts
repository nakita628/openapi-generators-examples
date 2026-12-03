import { Elysia } from 'elysia'
import {
  BuiltInIntentSortAttributeSchema,
  BuiltInIntentSummarySchema,
  BuiltInIntentSummaryListSchema,
  BuiltInSlotTypeSortAttributeSchema,
  BuiltInSlotTypeSummarySchema,
  BuiltInSlotTypeSummaryListSchema,
  DescriptionSchema,
  IntentSignatureSchema,
  InternalServerExceptionSchema,
  ListBuiltInIntentsResponseSchema,
  ListBuiltInSlotTypesResponseSchema,
  LocaleIdSchema,
  NextTokenSchema,
  ServiceQuotaExceededExceptionSchema,
  SlotTypeSignatureSchema,
  SortOrderSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { BuiltinsModel } from './model'

export const builtins = new Elysia()
  .model({
    BuiltInIntentSortAttribute: BuiltInIntentSortAttributeSchema,
    BuiltInIntentSummary: BuiltInIntentSummarySchema,
    BuiltInIntentSummaryList: BuiltInIntentSummaryListSchema,
    BuiltInSlotTypeSortAttribute: BuiltInSlotTypeSortAttributeSchema,
    BuiltInSlotTypeSummary: BuiltInSlotTypeSummarySchema,
    BuiltInSlotTypeSummaryList: BuiltInSlotTypeSummaryListSchema,
    Description: DescriptionSchema,
    IntentSignature: IntentSignatureSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListBuiltInIntentsResponse: ListBuiltInIntentsResponseSchema,
    ListBuiltInSlotTypesResponse: ListBuiltInSlotTypesResponseSchema,
    LocaleId: LocaleIdSchema,
    NextToken: NextTokenSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SlotTypeSignature: SlotTypeSignatureSchema,
    SortOrder: SortOrderSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/builtins/locales/:localeId/intents', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: BuiltinsModel.ListBuiltInIntentsParams,
    query: BuiltinsModel.ListBuiltInIntentsQuery,
    headers: BuiltinsModel.ListBuiltInIntentsHeaders,
    body: BuiltinsModel.ListBuiltInIntentsBody,
    response: {
      200: 'ListBuiltInIntentsResponse',
      480: 'ThrottlingException',
      481: 'ServiceQuotaExceededException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of built-in intents provided by Amazon Lex that you can use in your bot. </p> <p>To use a built-in intent as a the base for your own intent, include the built-in intent signature in the <code>parentIntentSignature</code> parameter when you call the <code>CreateIntent</code> operation. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateIntent.html">CreateIntent</a>.</p>',
      operationId: 'ListBuiltInIntents',
    },
  })
  .post('/builtins/locales/:localeId/slottypes', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: BuiltinsModel.ListBuiltInSlotTypesParams,
    query: BuiltinsModel.ListBuiltInSlotTypesQuery,
    headers: BuiltinsModel.ListBuiltInSlotTypesHeaders,
    body: BuiltinsModel.ListBuiltInSlotTypesBody,
    response: {
      200: 'ListBuiltInSlotTypesResponse',
      480: 'ThrottlingException',
      481: 'ServiceQuotaExceededException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets a list of built-in slot types that meet the specified criteria.',
      operationId: 'ListBuiltInSlotTypes',
    },
  })
