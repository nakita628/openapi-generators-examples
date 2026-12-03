import { Elysia, t } from 'elysia'
import { ActionModifycustomdbengineversionModel } from './model'

export const actionModifycustomdbengineversion = new Elysia()
  .get('/#Action=ModifyCustomDBEngineVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycustomdbengineversionModel.GET_ModifyCustomDBEngineVersionQuery,
    headers: ActionModifycustomdbengineversionModel.GET_ModifyCustomDBEngineVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_ModifyCustomDBEngineVersion',
    },
  })
  .post('/#Action=ModifyCustomDBEngineVersion', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycustomdbengineversionModel.POST_ModifyCustomDBEngineVersionQuery,
    headers: ActionModifycustomdbengineversionModel.POST_ModifyCustomDBEngineVersionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_ModifyCustomDBEngineVersion',
    },
  })
