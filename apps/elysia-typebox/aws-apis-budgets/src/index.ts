import { Elysia } from 'elysia'
import { xAmzTargetAwsbudgetservicegatewayCreatebudget } from './modules/xAmzTargetAwsbudgetservicegatewayCreatebudget'
import { xAmzTargetAwsbudgetservicegatewayCreatebudgetaction } from './modules/xAmzTargetAwsbudgetservicegatewayCreatebudgetaction'
import { xAmzTargetAwsbudgetservicegatewayCreatenotification } from './modules/xAmzTargetAwsbudgetservicegatewayCreatenotification'
import { xAmzTargetAwsbudgetservicegatewayCreatesubscriber } from './modules/xAmzTargetAwsbudgetservicegatewayCreatesubscriber'
import { xAmzTargetAwsbudgetservicegatewayDeletebudget } from './modules/xAmzTargetAwsbudgetservicegatewayDeletebudget'
import { xAmzTargetAwsbudgetservicegatewayDeletebudgetaction } from './modules/xAmzTargetAwsbudgetservicegatewayDeletebudgetaction'
import { xAmzTargetAwsbudgetservicegatewayDeletenotification } from './modules/xAmzTargetAwsbudgetservicegatewayDeletenotification'
import { xAmzTargetAwsbudgetservicegatewayDeletesubscriber } from './modules/xAmzTargetAwsbudgetservicegatewayDeletesubscriber'
import { xAmzTargetAwsbudgetservicegatewayDescribebudget } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudget'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgetaction } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgetaction'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgetactionhistories } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgetactionhistories'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgetactionsforaccount } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgetactionsforaccount'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgetactionsforbudget } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgetactionsforbudget'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccount } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccount'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgetperformancehistory } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgetperformancehistory'
import { xAmzTargetAwsbudgetservicegatewayDescribebudgets } from './modules/xAmzTargetAwsbudgetservicegatewayDescribebudgets'
import { xAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudget } from './modules/xAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudget'
import { xAmzTargetAwsbudgetservicegatewayDescribesubscribersfornotification } from './modules/xAmzTargetAwsbudgetservicegatewayDescribesubscribersfornotification'
import { xAmzTargetAwsbudgetservicegatewayExecutebudgetaction } from './modules/xAmzTargetAwsbudgetservicegatewayExecutebudgetaction'
import { xAmzTargetAwsbudgetservicegatewayUpdatebudget } from './modules/xAmzTargetAwsbudgetservicegatewayUpdatebudget'
import { xAmzTargetAwsbudgetservicegatewayUpdatebudgetaction } from './modules/xAmzTargetAwsbudgetservicegatewayUpdatebudgetaction'
import { xAmzTargetAwsbudgetservicegatewayUpdatenotification } from './modules/xAmzTargetAwsbudgetservicegatewayUpdatenotification'
import { xAmzTargetAwsbudgetservicegatewayUpdatesubscriber } from './modules/xAmzTargetAwsbudgetservicegatewayUpdatesubscriber'

export const app = new Elysia()
  .use(xAmzTargetAwsbudgetservicegatewayCreatebudget)
  .use(xAmzTargetAwsbudgetservicegatewayCreatebudgetaction)
  .use(xAmzTargetAwsbudgetservicegatewayCreatenotification)
  .use(xAmzTargetAwsbudgetservicegatewayCreatesubscriber)
  .use(xAmzTargetAwsbudgetservicegatewayDeletebudget)
  .use(xAmzTargetAwsbudgetservicegatewayDeletebudgetaction)
  .use(xAmzTargetAwsbudgetservicegatewayDeletenotification)
  .use(xAmzTargetAwsbudgetservicegatewayDeletesubscriber)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudget)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgetaction)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgetactionhistories)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgetactionsforaccount)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgetactionsforbudget)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgetnotificationsforaccount)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgetperformancehistory)
  .use(xAmzTargetAwsbudgetservicegatewayDescribebudgets)
  .use(xAmzTargetAwsbudgetservicegatewayDescribenotificationsforbudget)
  .use(xAmzTargetAwsbudgetservicegatewayDescribesubscribersfornotification)
  .use(xAmzTargetAwsbudgetservicegatewayExecutebudgetaction)
  .use(xAmzTargetAwsbudgetservicegatewayUpdatebudget)
  .use(xAmzTargetAwsbudgetservicegatewayUpdatebudgetaction)
  .use(xAmzTargetAwsbudgetservicegatewayUpdatenotification)
  .use(xAmzTargetAwsbudgetservicegatewayUpdatesubscriber)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
