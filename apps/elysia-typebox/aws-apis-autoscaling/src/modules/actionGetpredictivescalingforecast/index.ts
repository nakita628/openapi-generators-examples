import { Elysia, t } from 'elysia'
import { ActionGetpredictivescalingforecastModel } from './model'

export const actionGetpredictivescalingforecast = new Elysia()
  .get('/#Action=GetPredictiveScalingForecast', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetpredictivescalingforecastModel.GET_GetPredictiveScalingForecastQuery,
    headers: ActionGetpredictivescalingforecastModel.GET_GetPredictiveScalingForecastHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the forecast data for a predictive scaling policy.</p> <p>Load forecasts are predictions of the hourly load values using historical load data from CloudWatch and an analysis of historical trends. Capacity forecasts are represented as predicted values for the minimum capacity that is needed on an hourly basis, based on the hourly load forecast.</p> <p>A minimum of 24 hours of data is required to create the initial forecasts. However, having a full 14 days of historical data results in more accurate forecasts.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html">Predictive scaling for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_GetPredictiveScalingForecast',
    },
  })
  .post('/#Action=GetPredictiveScalingForecast', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetpredictivescalingforecastModel.POST_GetPredictiveScalingForecastQuery,
    headers: ActionGetpredictivescalingforecastModel.POST_GetPredictiveScalingForecastHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the forecast data for a predictive scaling policy.</p> <p>Load forecasts are predictions of the hourly load values using historical load data from CloudWatch and an analysis of historical trends. Capacity forecasts are represented as predicted values for the minimum capacity that is needed on an hourly basis, based on the hourly load forecast.</p> <p>A minimum of 24 hours of data is required to create the initial forecasts. However, having a full 14 days of historical data results in more accurate forecasts.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html">Predictive scaling for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_GetPredictiveScalingForecast',
    },
  })
