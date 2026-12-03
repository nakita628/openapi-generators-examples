import { Elysia, t } from 'elysia'
import {
  DataRetrievalPolicySchema,
  DataRetrievalRuleSchema,
  DataRetrievalRulesListSchema,
  GetDataRetrievalPolicyOutputSchema,
  InvalidParameterValueExceptionSchema,
  MissingParameterValueExceptionSchema,
  NullableLongSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { PoliciesModel } from './model'

export const policies = new Elysia()
  .model({
    DataRetrievalPolicy: DataRetrievalPolicySchema,
    DataRetrievalRule: DataRetrievalRuleSchema,
    DataRetrievalRulesList: DataRetrievalRulesListSchema,
    GetDataRetrievalPolicyOutput: GetDataRetrievalPolicyOutputSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    NullableLong: NullableLongSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .get('/:accountId/policies/data-retrieval', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.GetDataRetrievalPolicyParams,
    headers: PoliciesModel.GetDataRetrievalPolicyHeaders,
    response: {
      200: 'GetDataRetrievalPolicyOutput',
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'This operation returns the current data retrieval policy for the account and region specified in the GET request. For more information about data retrieval policies, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/data-retrieval-policy.html">Amazon Glacier Data Retrieval Policies</a>.',
      operationId: 'GetDataRetrievalPolicy',
    },
  })
  .put('/:accountId/policies/data-retrieval', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.SetDataRetrievalPolicyParams,
    headers: PoliciesModel.SetDataRetrievalPolicyHeaders,
    body: PoliciesModel.SetDataRetrievalPolicyBody,
    response: {
      204: t.Void(),
      480: 'InvalidParameterValueException',
      481: 'MissingParameterValueException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation sets and then enacts a data retrieval policy in the region specified in the PUT request. You can set one policy per region for an AWS account. The policy is enacted within a few minutes of a successful PUT operation.</p> <p>The set policy operation does not affect retrieval jobs that were in progress before the policy was enacted. For more information about data retrieval policies, see <a href="https://docs.aws.amazon.com/amazonglacier/latest/dev/data-retrieval-policy.html">Amazon Glacier Data Retrieval Policies</a>. </p>',
      operationId: 'SetDataRetrievalPolicy',
    },
  })
