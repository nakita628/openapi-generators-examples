import { initTRPC } from '@trpc/server'
import { ActionBuildSuggestersRouter } from './action-build-suggesters'
import { ActionCreateDomainRouter } from './action-create-domain'
import { ActionDefineAnalysisSchemeRouter } from './action-define-analysis-scheme'
import { ActionDefineExpressionRouter } from './action-define-expression'
import { ActionDefineIndexFieldRouter } from './action-define-index-field'
import { ActionDefineSuggesterRouter } from './action-define-suggester'
import { ActionDeleteAnalysisSchemeRouter } from './action-delete-analysis-scheme'
import { ActionDeleteDomainRouter } from './action-delete-domain'
import { ActionDeleteExpressionRouter } from './action-delete-expression'
import { ActionDeleteIndexFieldRouter } from './action-delete-index-field'
import { ActionDeleteSuggesterRouter } from './action-delete-suggester'
import { ActionDescribeAnalysisSchemesRouter } from './action-describe-analysis-schemes'
import { ActionDescribeAvailabilityOptionsRouter } from './action-describe-availability-options'
import { ActionDescribeDomainEndpointOptionsRouter } from './action-describe-domain-endpoint-options'
import { ActionDescribeDomainsRouter } from './action-describe-domains'
import { ActionDescribeExpressionsRouter } from './action-describe-expressions'
import { ActionDescribeIndexFieldsRouter } from './action-describe-index-fields'
import { ActionDescribeScalingParametersRouter } from './action-describe-scaling-parameters'
import { ActionDescribeServiceAccessPoliciesRouter } from './action-describe-service-access-policies'
import { ActionDescribeSuggestersRouter } from './action-describe-suggesters'
import { ActionIndexDocumentsRouter } from './action-index-documents'
import { ActionListDomainNamesRouter } from './action-list-domain-names'
import { ActionUpdateAvailabilityOptionsRouter } from './action-update-availability-options'
import { ActionUpdateDomainEndpointOptionsRouter } from './action-update-domain-endpoint-options'
import { ActionUpdateScalingParametersRouter } from './action-update-scaling-parameters'
import { ActionUpdateServiceAccessPoliciesRouter } from './action-update-service-access-policies'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionBuildSuggesters: ActionBuildSuggestersRouter,
  ActionCreateDomain: ActionCreateDomainRouter,
  ActionDefineAnalysisScheme: ActionDefineAnalysisSchemeRouter,
  ActionDefineExpression: ActionDefineExpressionRouter,
  ActionDefineIndexField: ActionDefineIndexFieldRouter,
  ActionDefineSuggester: ActionDefineSuggesterRouter,
  ActionDeleteAnalysisScheme: ActionDeleteAnalysisSchemeRouter,
  ActionDeleteDomain: ActionDeleteDomainRouter,
  ActionDeleteExpression: ActionDeleteExpressionRouter,
  ActionDeleteIndexField: ActionDeleteIndexFieldRouter,
  ActionDeleteSuggester: ActionDeleteSuggesterRouter,
  ActionDescribeAnalysisSchemes: ActionDescribeAnalysisSchemesRouter,
  ActionDescribeAvailabilityOptions: ActionDescribeAvailabilityOptionsRouter,
  ActionDescribeDomainEndpointOptions: ActionDescribeDomainEndpointOptionsRouter,
  ActionDescribeDomains: ActionDescribeDomainsRouter,
  ActionDescribeExpressions: ActionDescribeExpressionsRouter,
  ActionDescribeIndexFields: ActionDescribeIndexFieldsRouter,
  ActionDescribeScalingParameters: ActionDescribeScalingParametersRouter,
  ActionDescribeServiceAccessPolicies: ActionDescribeServiceAccessPoliciesRouter,
  ActionDescribeSuggesters: ActionDescribeSuggestersRouter,
  ActionIndexDocuments: ActionIndexDocumentsRouter,
  ActionListDomainNames: ActionListDomainNamesRouter,
  ActionUpdateAvailabilityOptions: ActionUpdateAvailabilityOptionsRouter,
  ActionUpdateDomainEndpointOptions: ActionUpdateDomainEndpointOptionsRouter,
  ActionUpdateScalingParameters: ActionUpdateScalingParametersRouter,
  ActionUpdateServiceAccessPolicies: ActionUpdateServiceAccessPoliciesRouter,
})
