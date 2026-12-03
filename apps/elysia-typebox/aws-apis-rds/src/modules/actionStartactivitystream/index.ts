import { Elysia, t } from 'elysia'
import { ActionStartactivitystreamModel } from './model'

export const actionStartactivitystream = new Elysia()
  .get('/#Action=StartActivityStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartactivitystreamModel.GET_StartActivityStreamQuery,
    headers: ActionStartactivitystreamModel.GET_StartActivityStreamHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
      operationId: 'GET_StartActivityStream',
    },
  })
  .post('/#Action=StartActivityStream', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartactivitystreamModel.POST_StartActivityStreamQuery,
    headers: ActionStartactivitystreamModel.POST_StartActivityStreamHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
      operationId: 'POST_StartActivityStream',
    },
  })
