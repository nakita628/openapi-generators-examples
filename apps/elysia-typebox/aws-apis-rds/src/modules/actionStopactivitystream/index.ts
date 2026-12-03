import { Elysia, t } from 'elysia'
import { ActionStopactivitystreamModel } from './model'

export const actionStopactivitystream = new Elysia()
  .get('/#Action=StopActivityStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopactivitystreamModel.GET_StopActivityStreamQuery,
    headers: ActionStopactivitystreamModel.GET_StopActivityStreamHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Stops a database activity stream that was started using the Amazon Web Services console, the <code>start-activity-stream</code> CLI command, or the <code>StartActivityStream</code> action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_StopActivityStream',
    },
  })
  .post('/#Action=StopActivityStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStopactivitystreamModel.POST_StopActivityStreamQuery,
    headers: ActionStopactivitystreamModel.POST_StopActivityStreamHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Stops a database activity stream that was started using the Amazon Web Services console, the <code>start-activity-stream</code> CLI command, or the <code>StartActivityStream</code> action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_StopActivityStream',
    },
  })
