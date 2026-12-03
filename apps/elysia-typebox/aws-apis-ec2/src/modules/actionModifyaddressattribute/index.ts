import { Elysia, t } from 'elysia'
import { ActionModifyaddressattributeModel } from './model'

export const actionModifyaddressattribute = new Elysia()
  .get('/#Action=ModifyAddressAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyaddressattributeModel.GET_ModifyAddressAttributeQuery,
    headers: ActionModifyaddressattributeModel.GET_ModifyAddressAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies an attribute of the specified Elastic IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
      operationId: 'GET_ModifyAddressAttribute',
    },
  })
  .post('/#Action=ModifyAddressAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyaddressattributeModel.POST_ModifyAddressAttributeQuery,
    headers: ActionModifyaddressattributeModel.POST_ModifyAddressAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies an attribute of the specified Elastic IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
      operationId: 'POST_ModifyAddressAttribute',
    },
  })
