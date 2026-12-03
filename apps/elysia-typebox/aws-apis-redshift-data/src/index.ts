import { Elysia } from 'elysia'
import { xAmzTargetRedshiftdataBatchexecutestatement } from './modules/xAmzTargetRedshiftdataBatchexecutestatement'
import { xAmzTargetRedshiftdataCancelstatement } from './modules/xAmzTargetRedshiftdataCancelstatement'
import { xAmzTargetRedshiftdataDescribestatement } from './modules/xAmzTargetRedshiftdataDescribestatement'
import { xAmzTargetRedshiftdataDescribetable } from './modules/xAmzTargetRedshiftdataDescribetable'
import { xAmzTargetRedshiftdataExecutestatement } from './modules/xAmzTargetRedshiftdataExecutestatement'
import { xAmzTargetRedshiftdataGetstatementresult } from './modules/xAmzTargetRedshiftdataGetstatementresult'
import { xAmzTargetRedshiftdataListdatabases } from './modules/xAmzTargetRedshiftdataListdatabases'
import { xAmzTargetRedshiftdataListschemas } from './modules/xAmzTargetRedshiftdataListschemas'
import { xAmzTargetRedshiftdataListstatements } from './modules/xAmzTargetRedshiftdataListstatements'
import { xAmzTargetRedshiftdataListtables } from './modules/xAmzTargetRedshiftdataListtables'

export const app = new Elysia()
  .use(xAmzTargetRedshiftdataBatchexecutestatement)
  .use(xAmzTargetRedshiftdataCancelstatement)
  .use(xAmzTargetRedshiftdataDescribestatement)
  .use(xAmzTargetRedshiftdataDescribetable)
  .use(xAmzTargetRedshiftdataExecutestatement)
  .use(xAmzTargetRedshiftdataGetstatementresult)
  .use(xAmzTargetRedshiftdataListdatabases)
  .use(xAmzTargetRedshiftdataListschemas)
  .use(xAmzTargetRedshiftdataListstatements)
  .use(xAmzTargetRedshiftdataListtables)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
