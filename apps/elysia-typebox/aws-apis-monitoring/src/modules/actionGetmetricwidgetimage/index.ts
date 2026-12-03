import { Elysia, t } from 'elysia'
import { ActionGetmetricwidgetimageModel } from './model'

export const actionGetmetricwidgetimage = new Elysia()
  .get('/#Action=GetMetricWidgetImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmetricwidgetimageModel.GET_GetMetricWidgetImageQuery,
    headers: ActionGetmetricwidgetimageModel.GET_GetMetricWidgetImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>You can use the <code>GetMetricWidgetImage</code> API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard.</p> <p>The graph you retrieve can include all CloudWatch metric graph features, including metric math and horizontal and vertical annotations.</p> <p>There is a limit of 20 transactions per second for this API. Each <code>GetMetricWidgetImage</code> action has the following limits:</p> <ul> <li> <p>As many as 100 metrics in the graph.</p> </li> <li> <p>Up to 100 KB uncompressed payload.</p> </li> </ul>',
      operationId: 'GET_GetMetricWidgetImage',
    },
  })
  .post('/#Action=GetMetricWidgetImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetmetricwidgetimageModel.POST_GetMetricWidgetImageQuery,
    headers: ActionGetmetricwidgetimageModel.POST_GetMetricWidgetImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>You can use the <code>GetMetricWidgetImage</code> API to retrieve a snapshot graph of one or more Amazon CloudWatch metrics as a bitmap image. You can then embed this image into your services and products, such as wiki pages, reports, and documents. You could also retrieve images regularly, such as every minute, and create your own custom live dashboard.</p> <p>The graph you retrieve can include all CloudWatch metric graph features, including metric math and horizontal and vertical annotations.</p> <p>There is a limit of 20 transactions per second for this API. Each <code>GetMetricWidgetImage</code> action has the following limits:</p> <ul> <li> <p>As many as 100 metrics in the graph.</p> </li> <li> <p>Up to 100 KB uncompressed payload.</p> </li> </ul>',
      operationId: 'POST_GetMetricWidgetImage',
    },
  })
