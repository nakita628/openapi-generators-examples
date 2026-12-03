import { Elysia } from 'elysia'
import { AssetsModel } from './model'

export const assets = new Elysia()
  .get('/:Version/:Flow-ID/assets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.listAssetsGetFlowJsonUrlParams,
    headers: AssetsModel.listAssetsGetFlowJsonUrlHeaders,
    body: AssetsModel.listAssetsGetFlowJsonUrlBody,
    response: { 200: AssetsModel.listAssetsGetFlowJsonUrlResponse200 },
    detail: {
      tags: ['Flows', 'Update Flow'],
      summary: 'List Assets (Get Flow JSON URL)',
      description:
        'Returns all assets attached to the flow. Currently only FLOW_JSON asset is supported',
      operationId: 'listAssetsGetFlowJsonUrl',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Flow-ID/assets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AssetsModel.updateFlowJsonParams,
    headers: AssetsModel.updateFlowJsonHeaders,
    body: AssetsModel.updateFlowJsonBody,
    response: { 200: AssetsModel.updateFlowJsonResponse200 },
    detail: {
      tags: ['Flows', 'Update Flow'],
      summary: 'Update Flow JSON',
      description:
        'Used to upload a flow JSON file with the flow content. Refer to flow JSON documentation here [https://developers.facebook.com/docs/whatsapp/flows/reference/flowjson](https://developers.facebook.com/docs/whatsapp/flows/reference/flowjson)\n\nThe file must be attached as from data. The response will include any validation errors in the JSON file',
      operationId: 'updateFlowJson',
      security: [{ bearerAuth: [] }],
    },
  })
