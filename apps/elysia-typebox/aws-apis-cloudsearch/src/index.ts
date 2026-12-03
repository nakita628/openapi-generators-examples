import { Elysia } from 'elysia'
import { actionBuildsuggesters } from './modules/actionBuildsuggesters'
import { actionCreatedomain } from './modules/actionCreatedomain'
import { actionDefineanalysisscheme } from './modules/actionDefineanalysisscheme'
import { actionDefineexpression } from './modules/actionDefineexpression'
import { actionDefineindexfield } from './modules/actionDefineindexfield'
import { actionDefinesuggester } from './modules/actionDefinesuggester'
import { actionDeleteanalysisscheme } from './modules/actionDeleteanalysisscheme'
import { actionDeletedomain } from './modules/actionDeletedomain'
import { actionDeleteexpression } from './modules/actionDeleteexpression'
import { actionDeleteindexfield } from './modules/actionDeleteindexfield'
import { actionDeletesuggester } from './modules/actionDeletesuggester'
import { actionDescribeanalysisschemes } from './modules/actionDescribeanalysisschemes'
import { actionDescribeavailabilityoptions } from './modules/actionDescribeavailabilityoptions'
import { actionDescribedomainendpointoptions } from './modules/actionDescribedomainendpointoptions'
import { actionDescribedomains } from './modules/actionDescribedomains'
import { actionDescribeexpressions } from './modules/actionDescribeexpressions'
import { actionDescribeindexfields } from './modules/actionDescribeindexfields'
import { actionDescribescalingparameters } from './modules/actionDescribescalingparameters'
import { actionDescribeserviceaccesspolicies } from './modules/actionDescribeserviceaccesspolicies'
import { actionDescribesuggesters } from './modules/actionDescribesuggesters'
import { actionIndexdocuments } from './modules/actionIndexdocuments'
import { actionListdomainnames } from './modules/actionListdomainnames'
import { actionUpdateavailabilityoptions } from './modules/actionUpdateavailabilityoptions'
import { actionUpdatedomainendpointoptions } from './modules/actionUpdatedomainendpointoptions'
import { actionUpdatescalingparameters } from './modules/actionUpdatescalingparameters'
import { actionUpdateserviceaccesspolicies } from './modules/actionUpdateserviceaccesspolicies'

export const app = new Elysia()
  .use(actionBuildsuggesters)
  .use(actionCreatedomain)
  .use(actionDefineanalysisscheme)
  .use(actionDefineexpression)
  .use(actionDefineindexfield)
  .use(actionDefinesuggester)
  .use(actionDeleteanalysisscheme)
  .use(actionDeletedomain)
  .use(actionDeleteexpression)
  .use(actionDeleteindexfield)
  .use(actionDeletesuggester)
  .use(actionDescribeanalysisschemes)
  .use(actionDescribeavailabilityoptions)
  .use(actionDescribedomainendpointoptions)
  .use(actionDescribedomains)
  .use(actionDescribeexpressions)
  .use(actionDescribeindexfields)
  .use(actionDescribescalingparameters)
  .use(actionDescribeserviceaccesspolicies)
  .use(actionDescribesuggesters)
  .use(actionIndexdocuments)
  .use(actionListdomainnames)
  .use(actionUpdateavailabilityoptions)
  .use(actionUpdatedomainendpointoptions)
  .use(actionUpdatescalingparameters)
  .use(actionUpdateserviceaccesspolicies)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
