import { Elysia } from 'elysia'
import {
  DisableImportFindingsForProductResponseSchema,
  EnableImportFindingsForProductResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ListEnabledProductsForImportResponseSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  ProductSubscriptionArnListSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { ProductsubscriptionsModel } from './model'

export const productsubscriptions = new Elysia()
  .model({
    DisableImportFindingsForProductResponse: DisableImportFindingsForProductResponseSchema,
    EnableImportFindingsForProductResponse: EnableImportFindingsForProductResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListEnabledProductsForImportResponse: ListEnabledProductsForImportResponseSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    ProductSubscriptionArnList: ProductSubscriptionArnListSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .delete('/productSubscriptions/:ProductSubscriptionArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProductsubscriptionsModel.DisableImportFindingsForProductParams,
    headers: ProductsubscriptionsModel.DisableImportFindingsForProductHeaders,
    response: {
      200: 'DisableImportFindingsForProductResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
      483: 'InvalidAccessException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Disables the integration of the specified product with Security Hub. After the integration is disabled, findings from that product are no longer sent to Security Hub.',
      operationId: 'DisableImportFindingsForProduct',
    },
  })
  .get('/productSubscriptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProductsubscriptionsModel.ListEnabledProductsForImportQuery,
    headers: ProductsubscriptionsModel.ListEnabledProductsForImportHeaders,
    response: {
      200: 'ListEnabledProductsForImportResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
    },
    detail: {
      tags: [],
      description:
        'Lists all findings-generating solutions (products) that you are subscribed to receive findings from in Security Hub.',
      operationId: 'ListEnabledProductsForImport',
    },
  })
  .post('/productSubscriptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProductsubscriptionsModel.EnableImportFindingsForProductHeaders,
    body: ProductsubscriptionsModel.EnableImportFindingsForProductBody,
    response: {
      200: 'EnableImportFindingsForProductResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'ResourceConflictException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Enables the integration of a partner product with Security Hub. Integrated products send findings to Security Hub.</p> <p>When you enable a product integration, a permissions policy that grants permission for the product to send findings to Security Hub is applied.</p>',
      operationId: 'EnableImportFindingsForProduct',
    },
  })
