import { Elysia, t } from 'elysia'
import { ActionModifyglobalclusterModel } from './model'

export const actionModifyglobalcluster = new Elysia()
  .get('/#Action=ModifyGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyglobalclusterModel.GET_ModifyGlobalClusterQuery,
    headers: ActionModifyglobalclusterModel.GET_ModifyGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies a setting for an Amazon Aurora global cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This operation only applies to Aurora global database clusters.</p> </note>',
      operationId: 'GET_ModifyGlobalCluster',
    },
  })
  .post('/#Action=ModifyGlobalCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyglobalclusterModel.POST_ModifyGlobalClusterQuery,
    headers: ActionModifyglobalclusterModel.POST_ModifyGlobalClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies a setting for an Amazon Aurora global cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This operation only applies to Aurora global database clusters.</p> </note>',
      operationId: 'POST_ModifyGlobalCluster',
    },
  })
