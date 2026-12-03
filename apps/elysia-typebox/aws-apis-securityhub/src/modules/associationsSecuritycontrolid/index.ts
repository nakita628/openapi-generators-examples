import { Elysia } from 'elysia'
import {
  AssociationStatusSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ListStandardsControlAssociationsResponseSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  RelatedRequirementsListSchema,
  StandardsControlAssociationSummariesSchema,
  StandardsControlAssociationSummarySchema,
  TimestampSchema,
} from '../../components/schemas'
import { AssociationsSecuritycontrolidModel } from './model'

export const associationsSecuritycontrolid = new Elysia()
  .model({
    AssociationStatus: AssociationStatusSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListStandardsControlAssociationsResponse: ListStandardsControlAssociationsResponseSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    RelatedRequirementsList: RelatedRequirementsListSchema,
    StandardsControlAssociationSummaries: StandardsControlAssociationSummariesSchema,
    StandardsControlAssociationSummary: StandardsControlAssociationSummarySchema,
    Timestamp: TimestampSchema,
  })
  .get('/associations#SecurityControlId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssociationsSecuritycontrolidModel.ListStandardsControlAssociationsQuery,
    headers: AssociationsSecuritycontrolidModel.ListStandardsControlAssociationsHeaders,
    response: {
      200: 'ListStandardsControlAssociationsResponse',
      480: 'InternalException',
      481: 'LimitExceededException',
      482: 'InvalidAccessException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        ' Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. ',
      operationId: 'ListStandardsControlAssociations',
    },
  })
