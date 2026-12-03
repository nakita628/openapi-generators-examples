import { Elysia } from 'elysia'
import {
  AgreementIdSchema,
  AgreementStatusTypeSchema,
  ArnSchema,
  DescriptionSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAgreementsRequestSchema,
  ListAgreementsResponseSchema,
  ListedAgreementSchema,
  ListedAgreementsSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ProfileIdSchema,
  ResourceNotFoundExceptionSchema,
  ServerIdSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListagreementsModel } from './model'

export const xAmzTargetTransferserviceListagreements = new Elysia()
  .model({
    AgreementId: AgreementIdSchema,
    AgreementStatusType: AgreementStatusTypeSchema,
    Arn: ArnSchema,
    Description: DescriptionSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAgreementsRequest: ListAgreementsRequestSchema,
    ListAgreementsResponse: ListAgreementsResponseSchema,
    ListedAgreement: ListedAgreementSchema,
    ListedAgreements: ListedAgreementsSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ProfileId: ProfileIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerId: ServerIdSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListAgreements', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListagreementsModel.ListAgreementsQuery,
    headers: XAmzTargetTransferserviceListagreementsModel.ListAgreementsHeaders,
    body: 'ListAgreementsRequest',
    response: {
      200: 'ListAgreementsResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "Returns a list of the agreements for the server that's identified by the <code>ServerId</code> that you supply. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing agreements from where you left off.",
      operationId: 'ListAgreements',
    },
  })
