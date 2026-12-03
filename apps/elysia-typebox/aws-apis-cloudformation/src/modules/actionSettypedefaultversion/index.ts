import { Elysia, t } from 'elysia'
import { ActionSettypedefaultversionModel } from './model'

export const actionSettypedefaultversion = new Elysia()
  .get('/#Action=SetTypeDefaultVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSettypedefaultversionModel.GET_SetTypeDefaultVersionQuery,
    headers: ActionSettypedefaultversionModel.GET_SetTypeDefaultVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      operationId: 'GET_SetTypeDefaultVersion',
    },
  })
  .post('/#Action=SetTypeDefaultVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSettypedefaultversionModel.POST_SetTypeDefaultVersionQuery,
    headers: ActionSettypedefaultversionModel.POST_SetTypeDefaultVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      operationId: 'POST_SetTypeDefaultVersion',
    },
  })
