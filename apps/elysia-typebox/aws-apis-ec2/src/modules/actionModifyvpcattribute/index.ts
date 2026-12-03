import { Elysia, t } from 'elysia'
import { BooleanSchema } from '../../components/schemas'
import { ActionModifyvpcattributeModel } from './model'

export const actionModifyvpcattribute = new Elysia()
  .model({ Boolean: BooleanSchema })
  .get('/#Action=ModifyVpcAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpcattributeModel.GET_ModifyVpcAttributeQuery,
    headers: ActionModifyvpcattributeModel.GET_ModifyVpcAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified attribute of the specified VPC.',
      operationId: 'GET_ModifyVpcAttribute',
    },
  })
  .post('/#Action=ModifyVpcAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyvpcattributeModel.POST_ModifyVpcAttributeQuery,
    headers: ActionModifyvpcattributeModel.POST_ModifyVpcAttributeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies the specified attribute of the specified VPC.',
      operationId: 'POST_ModifyVpcAttribute',
    },
  })
