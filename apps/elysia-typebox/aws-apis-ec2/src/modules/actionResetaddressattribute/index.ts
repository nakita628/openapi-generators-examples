import { Elysia, t } from 'elysia'
import { ActionResetaddressattributeModel } from './model'

export const actionResetaddressattribute = new Elysia()
  .get('/#Action=ResetAddressAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetaddressattributeModel.GET_ResetAddressAttributeQuery,
    headers: ActionResetaddressattributeModel.GET_ResetAddressAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets the attribute of the specified IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
      operationId: 'GET_ResetAddressAttribute',
    },
  })
  .post('/#Action=ResetAddressAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetaddressattributeModel.POST_ResetAddressAttributeQuery,
    headers: ActionResetaddressattributeModel.POST_ResetAddressAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets the attribute of the specified IP address. For requirements, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html#Using_Elastic_Addressing_Reverse_DNS">Using reverse DNS for email applications</a>.',
      operationId: 'POST_ResetAddressAttribute',
    },
  })
