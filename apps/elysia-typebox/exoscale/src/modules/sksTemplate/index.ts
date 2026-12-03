import { Elysia } from 'elysia'
import { SksTemplateModel } from './model'

export const sksTemplate = new Elysia().get(
  '/sks-template/:kube-version/:variant',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: SksTemplateModel.getActiveNodepoolTemplateParams,
    response: { 200: SksTemplateModel.getActiveNodepoolTemplateResponse200 },
    detail: {
      tags: ['nodepool-template'],
      description:
        'Get the active template for a given kube version and variant (standard | nvidia)',
      operationId: 'get-active-nodepool-template',
    },
  },
)
